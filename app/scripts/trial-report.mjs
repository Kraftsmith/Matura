// How many people reached each step of the short trial matura, by day of the step, split by ad campaign.
// Run: npm run trial:report -- --from 2027-01-01 --to 2027-01-31 (both days included; without them: the last 30 days)
import { pathToFileURL } from 'node:url';

const STEPS = ['started', 'finished', 'email', 'consent'];
const HEAD = ['Kampania', 'Rozpoczęli', 'Zakończyli', 'Podali e-mail', 'Zgoda na oferty'];
const NO_CAMPAIGN = '(bez kampanii)';
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' });
const daysBefore = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10);
const isDay = (v) => DAY.test(v) && new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v;

/** `--from` and `--to` as days; throws with words for the owner. */
export const readDays = (args, now = today()) => {
  const given = {};
  for (let i = 0; i < args.length; i += 2) {
    const name = /^--(from|to)$/.exec(args[i])?.[1];
    let good = false;
    try {
      good = Boolean(name && args[i + 1] && isDay(args[i + 1]));
    } catch {
      /* not a day of any calendar */
    }
    if (!good) throw new Error('Use: npm run trial:report -- --from 2027-01-01 --to 2027-01-31');
    given[name] = args[i + 1];
  }
  const to = given.to ?? now;
  const from = given.from ?? daysBefore(to, 29);
  if (from > to) throw new Error(`--from ${from} is later than --to ${to}`);
  return { from, to };
};

/** Rows of the table: every campaign, most people first, and the sum of them all at the end. */
export const trialReport = async (sql, { from, to }) => {
  const found = await sql`
    select campaign, step, count(*)::int as n from trial_steps
    where day between ${from}::date and ${to}::date group by campaign, step`;
  const byCampaign = new Map();
  const total = [0, 0, 0, 0];
  for (const { campaign, step, n } of found) {
    const i = STEPS.indexOf(step);
    const row = byCampaign.get(campaign) ?? [0, 0, 0, 0];
    row[i] += n;
    total[i] += n;
    byCampaign.set(campaign, row);
  }
  const rows = [...byCampaign].sort((a, b) => b[1][0] - a[1][0]).map(([campaign, counts]) => [campaign ?? NO_CAMPAIGN, ...counts]);
  return [...rows, ['Razem', ...total]];
};

/** A campaign's name comes from the address of a visit: no control characters reach the terminal. */
const clean = (v) => String(v).replace(/\p{C}/gu, '?');
export const asTable = (rows) => {
  const all = [HEAD, ...rows].map((row) => row.map(clean));
  const widths = HEAD.map((_, i) => Math.max(...all.map((row) => row[i].length)));
  return all.map((row) => row.map((v, i) => (i ? v.padStart(widths[i]) : v.padEnd(widths[i]))).join('  ')).join('\n');
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const days = readDays(process.argv.slice(2));
    const { neon } = await import('@neondatabase/serverless');
    const rows = await trialReport(neon(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL), days);
    console.log(`Próbna matura, ${days.from} – ${days.to}\n\n${asTable(rows)}`);
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  }
}
