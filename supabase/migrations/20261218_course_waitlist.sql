-- Course waitlist sign-ups for "From PRD to Prototype".
create table if not exists public.course_waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  language text not null default 'English' check (language in ('English', 'Hindi')),
  created_at timestamptz not null default now()
);

-- Only the server (service role) writes or reads this table.
alter table public.course_waitlist enable row level security;
