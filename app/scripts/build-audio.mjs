// Makes the MP3 files of the listening sets with ElevenLabs (Spec - Egzamin i luki §9.4).
//
//   npm run audio:build -- --dry-run            what would be made, no key needed
//   npm run audio:build -- --module czlowiek    one topic only (the owner listens to Człowiek first)
//   npm run audio:build                          every topic
//
// One file per line of a recording: app/public/audio/<topic>/<recording id>-<line>.mp3, listed in
// app/src/data/audioManifest.json with a hash of the voice, model and text. A line is made again only when its hash
// changes; files of lines that no longer exist are deleted. The player reads the manifest: a line without a file is
// read by the browser's voice.
//
// Needs ELEVENLABS_API_KEY in app/.env.local (never committed) and an ElevenLabs voice id for every voice name used
// in the data ('gb-f-1', 'us-m-1'…) in scripts/audio-voices.json. Optional: ELEVENLABS_MODEL.
// Node 24 runs the TypeScript data file directly.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listeningSetsByModule } from '../src/data/listening.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = join(root, 'src/data/audioManifest.json');
const voicesPath = join(root, 'scripts/audio-voices.json');
const publicDir = join(root, 'public');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyModule = args.includes('--module') ? args[args.indexOf('--module') + 1] : undefined;

const MODEL = process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';
// Mono MP3, 64 kbit/s: about 0.5 MB a minute (§9.4).
const OUTPUT_FORMAT = 'mp3_44100_64';

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const voices = existsSync(voicesPath) ? JSON.parse(readFileSync(voicesPath, 'utf8')) : {};

/** Every line of every recording, with where its file goes. */
const lines = Object.entries(listeningSetsByModule)
  .filter(([moduleId]) => !onlyModule || moduleId === onlyModule)
  .flatMap(([moduleId, sets]) =>
    sets.flatMap((set) =>
      set.recordings.flatMap((rec) =>
        rec.lines.map((line, i) => ({
          key: `${rec.id}/${i}`,
          file: `audio/${moduleId}/${rec.id}-${i}.mp3`,
          voiceName: line.voice,
          text: line.text,
        })),
      ),
    ),
  );

const missingVoices = [...new Set(lines.map((l) => l.voiceName))].filter((v) => !voices[v]);
const hashOf = (l) => createHash('sha256').update(`${voices[l.voiceName] ?? l.voiceName}\n${MODEL}\n${l.text}`).digest('hex').slice(0, 16);
const todo = lines.filter((l) => manifest[l.key]?.hash !== hashOf(l) || !existsSync(join(publicDir, manifest[l.key].file)));

// Lines that are gone from the data; with --module, only that topic's.
const known = new Set(Object.values(listeningSetsByModule).flatMap((sets) => sets.flatMap((s) => s.recordings.flatMap((r) => r.lines.map((_, i) => `${r.id}/${i}`)))));
const stale = Object.keys(manifest).filter((k) => !known.has(k) && (!onlyModule || manifest[k].file.startsWith(`audio/${onlyModule}/`)));

console.log(`${lines.length} lines, ${todo.length} to make, ${stale.length} to delete.`);
if (missingVoices.length) console.log(`No ElevenLabs voice id in scripts/audio-voices.json for: ${missingVoices.join(', ')}`);

if (dryRun) {
  for (const l of todo) console.log(`  make ${l.file} (${l.voiceName}): ${l.text.slice(0, 60)}…`);
  for (const key of stale) console.log(`  delete ${manifest[key].file}`);
  process.exit(0);
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) {
  console.error('ELEVENLABS_API_KEY is not set: put it in app/.env.local.');
  process.exit(1);
}
if (missingVoices.length) {
  console.error('Add the missing voice ids first.');
  process.exit(1);
}

const save = () => writeFileSync(manifestPath, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 2)}\n`);

for (const k of stale) {
  const path = join(publicDir, manifest[k].file);
  if (existsSync(path)) unlinkSync(path);
  delete manifest[k];
}
save();

let made = 0;
for (const l of todo) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voices[l.voiceName]}?output_format=${OUTPUT_FORMAT}`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text: l.text, model_id: MODEL }),
  });
  if (!res.ok) {
    console.error(`${l.file}: ElevenLabs answered ${res.status} ${await res.text()}`);
    process.exit(1);
  }
  const path = join(publicDir, l.file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  manifest[l.key] = { file: l.file, hash: hashOf(l) };
  // Saved after every line, so a run that stops keeps what it made.
  save();
  made += 1;
  console.log(`  ${made}/${todo.length} ${l.file}`);
}
console.log('Done.');
