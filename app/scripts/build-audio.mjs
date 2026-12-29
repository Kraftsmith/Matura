// Makes the MP3 files of the listening sets with ElevenLabs (Spec - Egzamin i luki §9.4).
//
//   npm run audio:build -- --dry-run            what would be made, no key needed
//   npm run audio:build -- --module czlowiek    one topic only (the owner listens to Człowiek first)
//   npm run audio:build -- --module egzamin     the mock exam papers and the short trial only
//   npm run audio:build                          every topic and every paper
//
// One file per line of a recording: app/public/audio/<topic>/<recording id>-<line>.mp3, listed in
// app/src/data/audioManifest.json with a hash of the voice, model and text. A line is made again only when its hash
// changes; files of lines that no longer exist are deleted. The player reads the manifest: a line without a file is
// read by the browser's voice.
//
// Needs ELEVENLABS_API_KEY in app/.env.local (never committed) and an ElevenLabs voice id for every voice name used
// in the data ('gb-f-1', 'us-m-1'…) in scripts/audio-voices.json: { "id", "model", "stability" }, chosen by listening:
// with eleven_v3 a stability of 1 keeps the reading calm, without sighs and acting.
// ffmpeg on PATH brings every voice to the same loudness (-16 LUFS) and writes the final file.
// Node 24 runs the TypeScript data file directly; the papers belong to the server code, so Vite loads them.

import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { listeningSetsByModule } from '../src/data/listening.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = join(root, 'src/data/audioManifest.json');
const voicesPath = join(root, 'scripts/audio-voices.json');
const publicDir = join(root, 'public');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const EXAM = 'egzamin';
const onlyModule = args.includes('--module') ? args[args.indexOf('--module') + 1] : undefined;

const OUTPUT_FORMAT = 'mp3_44100_128';
const VOICE_SETTINGS = { similarity_boost: 0.75, style: 0, use_speaker_boost: true };
const ATTEMPTS = 5;
/** Lines made at the same time; the ElevenLabs plan allows five. */
const PARALLEL = 4;

/** Words the voices mispronounce, respelled for the voice only; the transcript keeps the real spelling. */
const SPOKEN = { worrier: 'wurrier', 'I’d be terrible': "I'd be terrible" };
const spokenText = (text) => Object.entries(SPOKEN).reduce((s, [word, say]) => s.replace(new RegExp(`\\b${word}\\b`, 'g'), say), text);

/** Words a minute. Some voices read much faster than people speak; a faster line is slowed down to this, same pitch. */
const MAX_WPM = 180;

const tempoOf = (mp3, text) => {
  const words = text.split(/\s+/).length;
  if (words < 12) return 1;
  // OUTPUT_FORMAT has a constant 128 kbit/s, so the size gives the length.
  const minutes = (mp3.length * 8) / 128_000 / 60;
  return Math.max(0.75, Math.min(1, MAX_WPM / (words / minutes)));
};

/** Mono MP3, 64 kbit/s: about 0.5 MB a minute (§9.4), at one loudness for all voices. */
const writeLevelled = (mp3, text, path) =>
  new Promise((done, fail) => {
    const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'pipe:0', '-af', `atempo=${tempoOf(mp3, text).toFixed(3)},loudnorm=I=-16:TP=-1.5:LRA=11`, '-ac', '1', '-ar', '44100', '-b:a', '64k', path], {
      stdio: ['pipe', 'ignore', 'inherit'],
    });
    ff.on('error', fail);
    ff.on('close', (code) => (code === 0 ? done() : fail(new Error(`ffmpeg ended with ${code} on ${path}`))));
    ff.stdin.end(mp3);
  });

const speak = async (l) => {
  for (let attempt = 1; ; attempt += 1) {
    let problem;
    let retry = true;
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voices[l.voiceName].id}?output_format=${OUTPUT_FORMAT}`, {
        method: 'POST',
        headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({ text: spokenText(l.text), model_id: voices[l.voiceName].model, voice_settings: { ...VOICE_SETTINGS, stability: voices[l.voiceName].stability } }),
      });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      problem = `ElevenLabs answered ${res.status} ${await res.text()}`;
      retry = res.status === 429 || res.status >= 500;
    } catch (e) {
      problem = `no connection: ${e.cause?.message ?? e.message}`;
    }
    if (!retry || attempt === ATTEMPTS) {
      console.error(`${l.file}: ${problem}`);
      process.exit(1);
    }
    await new Promise((done) => setTimeout(done, 2000 * attempt));
  }
};

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const voices = existsSync(voicesPath) ? JSON.parse(readFileSync(voicesPath, 'utf8')) : {};

/** Every line of the mock exam papers and of the short trial, under the names the exam asks for. */
const examLines = async () => {
  const load = async (path) => (await runnerImport(join(root, path), { root, configFile: false, logLevel: 'error' })).module;
  const { papers } = await load('api/_lib/exam/papers.ts');
  const { clipKey } = await load('api/_lib/exam/paper.ts');
  const { trial, TRIAL_ID } = await load('api/_lib/trial/content.ts');
  return [...papers, { id: TRIAL_ID, recordings: trial.recordings }].flatMap((p) =>
    p.recordings.flatMap(({ task, texts }) =>
      texts.flatMap(({ lines: own }, t) =>
        own.map((line, i) => {
          const name = clipKey(p.id, task, t, i);
          return { moduleId: EXAM, key: name, file: `audio/${EXAM}/${name.replace('/', '-')}.mp3`, voiceName: line.voice, text: line.text };
        }),
      ),
    ),
  );
};

/** Every line of every recording, with where its file goes. */
const everyLine = Object.entries(listeningSetsByModule)
  .flatMap(([moduleId, sets]) =>
    sets.flatMap((set) =>
      set.recordings.flatMap((rec) =>
        rec.lines.map((line, i) => ({
          moduleId,
          key: `${rec.id}/${i}`,
          file: `audio/${moduleId}/${rec.id}-${i}.mp3`,
          voiceName: line.voice,
          text: line.text,
        })),
      ),
    ),
  )
  .concat(await examLines());
const lines = everyLine.filter((l) => !onlyModule || l.moduleId === onlyModule);

const missingVoices = [...new Set(lines.map((l) => l.voiceName))].filter((v) => !voices[v]?.id);
const hashOf = (l) => createHash('sha256').update(`${voices[l.voiceName]?.id ?? l.voiceName}\n${voices[l.voiceName]?.model} ${voices[l.voiceName]?.stability}\n${spokenText(l.text)}`).digest('hex').slice(0, 16);
const todo = lines.filter((l) => manifest[l.key]?.hash !== hashOf(l) || !existsSync(join(publicDir, manifest[l.key].file)));

// Lines that are gone from the data; with --module, only that topic's.
const known = new Set(everyLine.map((l) => l.key));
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
const queue = [...todo];
const worker = async () => {
  for (let l = queue.shift(); l; l = queue.shift()) {
    const path = join(publicDir, l.file);
    mkdirSync(dirname(path), { recursive: true });
    await writeLevelled(await speak(l), l.text, path);
    manifest[l.key] = { file: l.file, hash: hashOf(l) };
    // Saved after every line, so a run that stops keeps what it made.
    save();
    made += 1;
    console.log(`  ${made}/${todo.length} ${l.file}`);
  }
};
await Promise.all(Array.from({ length: PARALLEL }, worker));
console.log('Done.');
