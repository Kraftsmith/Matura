// Creates the tables for accounts, progress, the teacher's notes and the flashcards added for learners. Safe to run again.
// Run: npm run db:migrate
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL);

await sql`
  create table if not exists users (
    id text primary key,
    role text not null check (role in ('student', 'teacher'))
  )`;

await sql`
  create table if not exists sessions (
    token_hash text primary key,
    user_id text not null references users (id) on delete cascade,
    expires_at timestamptz not null
  )`;

await sql`
  create table if not exists teacher_notes (
    id uuid primary key default gen_random_uuid(),
    student_id text not null,
    author_id text not null references users (id),
    text text not null check (char_length(text) between 1 and 5000),
    tag text not null default 'general' check (tag in ('general', 'mistakes', 'homework', 'lesson', 'parents')),
    module_id text,
    pinned boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
await sql`create index if not exists teacher_notes_student on teacher_notes (student_id, created_at desc)`;

await sql`
  create table if not exists user_cards (
    id text primary key,
    user_id text not null,
    module_id text not null,
    front text not null check (char_length(front) between 1 and 100),
    part_of_speech text not null,
    meaning_pl text not null default '',
    meaning_ru text,
    meaning_en text,
    example text not null default '',
    example_pl text,
    example_ru text,
    category text not null,
    source text not null,
    source_ref text,
    created_at timestamptz not null default now(),
    updated_at timestamptz
  )`;
await sql`create index if not exists user_cards_user on user_cards (user_id, created_at)`;

await sql`insert into users (id, role) values ('teacher', 'teacher') on conflict (id) do nothing`;

// Accounts. Every statement is safe to repeat.
const userColumns = [
  'email text',
  `name text not null default ''`,
  'password_hash text',
  'email_verified_at timestamptz',
  'terms_accepted_at timestamptz',
  'terms_version text',
  'onboarded_at timestamptz',
  'exam_date date',
  `level text check (level in ('podstawowa', 'rozszerzona'))`,
  'goal text check (char_length(goal) <= 120)',
  `ui_lang text not null default 'pl'`,
  `translation_lang text not null default 'pl'`,
  'pending_invite text',
  'invite_code text',
  `progress_meta jsonb not null default '{}'`,
  'created_at timestamptz not null default now()',
];
for (const column of userColumns) await sql.query(`alter table users add column if not exists ${column}`);
await sql`create unique index if not exists users_email on users (email)`;
await sql`create unique index if not exists users_invite_code on users (invite_code)`;
await sql`alter table sessions add column if not exists created_at timestamptz not null default now()`;

await sql`
  create table if not exists auth_tokens (
    token_hash text primary key,
    user_id text not null references users (id) on delete cascade,
    purpose text not null check (purpose in ('verify_email', 'reset_password', 'change_email')),
    new_email text,
    expires_at timestamptz not null
  )`;

await sql`
  create table if not exists teacher_students (
    teacher_id text not null references users (id) on delete cascade,
    student_id text not null references users (id) on delete cascade,
    joined_at timestamptz not null default now(),
    primary key (teacher_id, student_id)
  )`;
await sql`create index if not exists teacher_students_student on teacher_students (student_id)`;

await sql`
  create table if not exists progress (
    user_id text not null references users (id) on delete cascade,
    module_id text not null,
    data jsonb not null,
    updated_at timestamptz not null default now(),
    primary key (user_id, module_id)
  )`;

await sql`
  create table if not exists rate_limits (
    key text not null,
    at timestamptz not null default now()
  )`;
await sql`create index if not exists rate_limits_key_at on rate_limits (key, at)`;

// The access code gave way to passwords, the IP-only counter to rate_limits.
await sql`alter table users drop column if exists access_code_hash`;
await sql`drop table if exists login_attempts`;

await sql`update users set name = 'Nauczyciel' where id = 'teacher' and name = ''`;

// Lessons and homework (Spec - Kalendarz i zadania domowe.md, §8).
await sql`
  create table if not exists lesson_series (
    id uuid primary key default gen_random_uuid(),
    teacher_id text not null references users (id) on delete cascade,
    weekday smallint not null check (weekday between 1 and 7),
    start_time time not null,
    duration_min smallint not null check (duration_min between 15 and 240),
    starts_on date not null,
    ends_on date not null,
    plan text not null default '' check (char_length(plan) <= 2000),
    created_at timestamptz not null default now()
  )`;
await sql`
  create table if not exists lesson_series_students (
    series_id uuid not null references lesson_series (id) on delete cascade,
    student_id text not null references users (id) on delete cascade,
    primary key (series_id, student_id)
  )`;
await sql`
  create table if not exists lesson_series_skips (
    series_id uuid not null references lesson_series (id) on delete cascade,
    occurrence_date date not null,
    primary key (series_id, occurrence_date)
  )`;
await sql`
  create table if not exists lessons (
    id uuid primary key default gen_random_uuid(),
    teacher_id text not null references users (id) on delete cascade,
    series_id uuid references lesson_series (id) on delete set null,
    occurrence_date date,
    starts_at timestamptz not null,
    duration_min smallint not null check (duration_min between 15 and 240),
    status text not null default 'planned' check (status in ('planned', 'held', 'cancelled', 'moved')),
    cancelled_by text check (cancelled_by in ('student', 'teacher')),
    moved_to uuid references lessons (id) on delete set null,
    plan text not null default '' check (char_length(plan) <= 2000),
    summary text not null default '' check (char_length(summary) <= 5000),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (series_id, occurrence_date)
  )`;
await sql`create index if not exists lessons_teacher_time on lessons (teacher_id, starts_at)`;
await sql`
  create table if not exists lesson_participants (
    lesson_id uuid not null references lessons (id) on delete cascade,
    student_id text not null references users (id) on delete cascade,
    attendance text check (attendance in ('present', 'absent', 'excused')),
    primary key (lesson_id, student_id)
  )`;
await sql`create index if not exists lesson_participants_student on lesson_participants (student_id)`;

await sql`
  create table if not exists homework (
    id uuid primary key default gen_random_uuid(),
    teacher_id text not null references users (id) on delete cascade,
    lesson_id uuid references lessons (id) on delete set null,
    due_at timestamptz not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
await sql`create index if not exists homework_teacher_due on homework (teacher_id, due_at)`;
await sql`
  create table if not exists homework_items (
    id uuid primary key default gen_random_uuid(),
    homework_id uuid not null references homework (id) on delete cascade,
    position smallint not null,
    kind text not null check (kind in ('link', 'text')),
    target text,
    text text not null default '' check (char_length(text) <= 500),
    created_at timestamptz not null default now(),
    check ((kind = 'link') = (target is not null))
  )`;
await sql`create index if not exists homework_items_homework on homework_items (homework_id, position)`;
await sql`
  create table if not exists homework_students (
    homework_id uuid not null references homework (id) on delete cascade,
    student_id text not null references users (id) on delete cascade,
    assigned_at timestamptz not null default now(),
    primary key (homework_id, student_id)
  )`;
await sql`create index if not exists homework_students_student on homework_students (student_id)`;
// The teacher's "Sprawdzone" on the whole homework of one learner, the comment, and which items were done at that moment:
// an item done later brings the homework back to be checked.
await sql`alter table homework_students add column if not exists checked_at timestamptz`;
await sql`alter table homework_students add column if not exists checked_items uuid[] not null default '{}'`;
await sql`alter table homework_students add column if not exists teacher_comment text not null default '' check (char_length(teacher_comment) <= 1000)`;
await sql`
  create table if not exists homework_ticks (
    item_id uuid not null references homework_items (id) on delete cascade,
    student_id text not null references users (id) on delete cascade,
    by text not null check (by in ('student', 'teacher')),
    done_at timestamptz not null default now(),
    primary key (item_id, student_id)
  )`;
// A private note can be about one lesson; the lesson's page lists them.
await sql`alter table teacher_notes add column if not exists lesson_id uuid references lessons (id) on delete set null`;
// The day a note is about, chosen by the teacher; older notes take the Warsaw day they were written on.
await sql`alter table teacher_notes add column if not exists noted_on date`;
await sql`update teacher_notes set noted_on = (created_at at time zone 'Europe/Warsaw')::date where noted_on is null`;
await sql`alter table teacher_notes alter column noted_on set not null`;
await sql`alter table teacher_notes alter column noted_on set default (now() at time zone 'Europe/Warsaw')::date`;

// Without the cascade, deleting an account would leave notes about a person who is gone.
const foreignKeys = [
  ['teacher_notes', 'teacher_notes_student_fk', 'student_id'],
  ['user_cards', 'user_cards_user_fk', 'user_id'],
];
for (const [table, name, column] of foreignKeys) {
  const [found] = await sql`select 1 from pg_constraint where conname = ${name}`;
  if (!found) await sql.query(`alter table ${table} add constraint ${name} foreign key (${column}) references users (id) on delete cascade`);
}

// Addresses left on the public site: the waiting list and the contact form (Spec - Landing §10.3).
await sql`alter table users add column if not exists signup_source text`;
await sql`
  create table if not exists leads (
    id uuid primary key default gen_random_uuid(),
    email text not null,
    kind text not null default 'subscribe' check (kind in ('subscribe', 'contact')),
    role text check (role in ('student', 'parent', 'teacher')),
    status text not null default 'pending' check (status in ('pending', 'confirmed', 'unsubscribed')),
    source text,
    utm jsonb,
    lang text not null default 'pl',
    message text check (char_length(message) <= 2000),
    token_hash text,
    token_expires_at timestamptz,
    unsubscribe_token_hash text,
    confirmed_at timestamptz,
    created_at timestamptz not null default now()
  )`;
await sql`create unique index if not exists leads_email_subscribe on leads (lower(email)) where kind = 'subscribe'`;
await sql`create index if not exists leads_token on leads (token_hash)`;
await sql`create index if not exists leads_unsubscribe_token on leads (unsubscribe_token_hash)`;

// Notifications (Spec - Powiadomienia.md, §9.1): one row per recipient and event; the text is built by the client from kind and data.
await sql`
  create table if not exists notifications (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references users (id) on delete cascade,
    kind text not null check (kind in (
      'homework_done', 'student_joined',
      'message', 'homework_assigned', 'lesson_added', 'lesson_moved', 'lesson_cancelled',
      'homework_due', 'lesson_tomorrow')),
    actor_id text references users (id) on delete set null,
    homework_id uuid references homework (id) on delete cascade,
    lesson_id uuid references lessons (id) on delete cascade,
    text text check (char_length(text) <= 500),
    data jsonb not null default '{}',
    created_at timestamptz not null default now(),
    read_at timestamptz,
    mailed_at timestamptz,
    check ((kind = 'message') = (text is not null))
  )`;
await sql`create index if not exists notifications_user_time on notifications (user_id, created_at desc)`;
await sql`create index if not exists notifications_unread on notifications (user_id) where read_at is null`;
await sql`alter table users add column if not exists notify_mail_message boolean not null default true`;
await sql`alter table users add column if not exists notify_mail_digest boolean not null default true`;
// A teacher's mail the moment a learner finishes a homework (on top of the daily digest).
await sql`alter table users add column if not exists notify_mail_done boolean not null default true`;

// Mock written exams: one row for each attempt. The paper and its key are in api/_lib/exam, the row holds the learner's work.
await sql`
  create table if not exists exam_attempts (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references users (id) on delete cascade,
    paper_id text not null,
    minutes smallint not null check (minutes between 1 and 300),
    started_at timestamptz not null default now(),
    submitted_at timestamptz,
    -- Handed in by the clock when a new attempt began, the result not opened yet: answers typed offline may still arrive.
    closed_by_clock boolean not null default false,
    aborted_at timestamptz,
    paused_seconds int not null default 0 check (paused_seconds between 0 and 604800),
    answers jsonb not null default '{}',
    body text not null default '' check (char_length(body) <= 10000),
    topic_index smallint check (topic_index in (0, 1)),
    heard int not null default 0,
    place smallint not null default 0,
    credited jsonb not null default '[]',
    self_check jsonb,
    teacher_points jsonb,
    teacher_comment text not null default '' check (char_length(teacher_comment) <= 2000),
    -- Item id to true or false: an open answer the teacher has ruled on; it stands above the learner's own count.
    teacher_credits jsonb not null default '{}',
    teacher_id text references users (id) on delete set null
  )`;
await sql`create index if not exists exam_attempts_user on exam_attempts (user_id, started_at)`;
await sql`create unique index if not exists exam_attempts_open on exam_attempts (user_id, paper_id) where submitted_at is null and aborted_at is null`;

// Marks of the AI for a text: one row for each text sent to the provider, so that it can be said what was sent and when.
// Written by the functions only: a learner's browser never brings marks of its own.
await sql`
  create table if not exists writing_ai (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references users (id) on delete cascade,
    -- The text of a mock exam; its body stays in exam_attempts.
    attempt_id uuid unique references exam_attempts (id) on delete cascade,
    -- Or a text for a writing task of a module: a row for each check, with the text as it was sent.
    task_id text,
    body text,
    status text not null default 'working' check (status in ('working', 'done', 'failed')),
    tries int not null default 1,
    started_at timestamptz not null default now(),
    finished_at timestamptz,
    model text,
    marks jsonb,
    -- 'exam' or 'module' when the text took the one free check of the account, null with full access.
    free_slot text,
    -- When the learner sent the marks to us with "Zgłoś ocenę".
    reported_at timestamptz,
    check ((attempt_id is null) <> (task_id is null)),
    check ((task_id is null) = (body is null))
  )`;
await sql`create index if not exists writing_ai_user on writing_ai (user_id, started_at)`;
// Two requests at once cannot both take the free check.
await sql`create unique index if not exists writing_ai_free on writing_ai (user_id, free_slot) where free_slot is not null and status <> 'failed'`;
// One text of the modules at a time, so the count of the day is never read twice at once.
await sql`create unique index if not exists writing_ai_busy on writing_ai (user_id) where task_id is not null and status = 'working'`;

// The teacher's points for a learner's mock oral exam. Apart from the learner's work in progress_meta, which the learner's browser writes.
await sql`
  create table if not exists oral_marks (
    student_id text not null references users (id) on delete cascade,
    -- The mock's own key: the moment it began, as the learner's browser wrote it.
    at text not null,
    points jsonb not null,
    teacher_id text references users (id) on delete set null,
    updated_at timestamptz not null default now(),
    primary key (student_id, at)
  )`;

// The short trial matura (Claude Doc "Пробный Экзамен"). A result has an account or an address; it opens only by the hash of
// the browser's secret or of a link from the mail.
await sql`
  create table if not exists trial_results (
    id uuid primary key default gen_random_uuid(),
    secret_hash text not null unique,
    user_id text references users (id) on delete cascade,
    email text,
    email_confirmed_at timestamptz,
    answers jsonb not null default '{}',
    -- The box "Chcę dostawać plan powtórek i informacje o ofercie": when it was ticked, and which words stood by it.
    consent_at timestamptz,
    consent_version text,
    lang text not null default 'pl',
    -- The mail with the link; null for a signed-in learner, who gets none.
    mail_status text check (mail_status in ('sending', 'sent', 'failed')),
    mail_at timestamptz,
    -- Which send that is: an older one that ends later must not speak for it.
    mail_try uuid,
    created_at timestamptz not null default now(),
    check ((user_id is null) <> (email is null)),
    check ((consent_at is null) = (consent_version is null))
  )`;
await sql`create index if not exists trial_results_user on trial_results (user_id)`;
await sql`create index if not exists trial_results_email on trial_results (email)`;
await sql`
  create table if not exists trial_links (
    token_hash text primary key,
    result_id uuid not null references trial_results (id) on delete cascade,
    -- Where it went: it opens the result only while that is still its address.
    email text not null,
    created_at timestamptz not null default now()
  )`;
await sql`create index if not exists trial_links_result on trial_links (result_id)`;
// How many people reached each step. No address, no IP, no answers, and nothing that joins a row to a result.
await sql`
  create table if not exists trial_steps (
    run_id uuid not null,
    step text not null check (step in ('started', 'finished', 'email', 'consent')),
    campaign text,
    day date not null default (now() at time zone 'Europe/Warsaw')::date,
    primary key (run_id, step)
  )`;
await sql`create index if not exists trial_steps_day on trial_steps (day)`;

// The days a person was here, for the admin panel (Claude Doc "Панель администратора"): one row for a person and a Warsaw day.
await sql`
  create table if not exists activity_days (
    user_id text not null references users (id) on delete cascade,
    day date not null,
    last_at timestamptz not null default now(),
    primary key (user_id, day)
  )`;
await sql`create index if not exists activity_days_day on activity_days (day)`;

// The first time a person without full access met something closed, for the admin panel: one row for a person, for ever.
await sql`
  create table if not exists paywall_hits (
    user_id text primary key references users (id) on delete cascade,
    hit_at timestamptz not null default now()
  )`;

// Every mail we sent and whether it arrived, for the admin panel (api/_lib/mailLog.ts): no text, no link. Rows go after 90 days.
await sql`
  create table if not exists mail_log (
    id uuid primary key default gen_random_uuid(),
    kind text not null,
    email text not null,
    sent_at timestamptz not null default now(),
    status text not null default 'sent' check (status in ('sent', 'delivered', 'clicked', 'failed')),
    -- Why it did not arrive: a key of REASONS.
    reason text,
    -- Only when the address does not say whose the row is: the account has moved to another one since, or has not confirmed this one yet.
    user_id text references users (id) on delete cascade
  )`;
await sql`create index if not exists mail_log_sent_at on mail_log (sent_at)`;
await sql`create index if not exists mail_log_email on mail_log (email)`;

console.log('Database is up to date.');
