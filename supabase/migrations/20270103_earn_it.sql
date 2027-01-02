-- The public "earn it back" page. Only the server reads and writes these.

-- One row for each thing tried. Shows on the page only when shown is true.
create table if not exists public.earn_log (
  id bigint generated always as identity primary key,
  day text not null,
  title text not null,
  result text not null,
  learned text,
  verdict text not null check (verdict in ('worked', 'failed', 'early', 'mistake')),
  shown boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.earn_log enable row level security;

-- Sales the site can't see by itself, such as Topmate, added by hand after fees.
create table if not exists public.earn_extra (
  id bigint generated always as identity primary key,
  source text not null,
  orders integer not null check (orders >= 0),
  net_paise integer not null,
  created_at timestamptz not null default now()
);
alter table public.earn_extra enable row level security;

-- One tap on "What should I try next?". No personal data.
create table if not exists public.earn_votes (
  id bigint generated always as identity primary key,
  poll text not null,
  choice smallint not null check (choice between 0 and 5),
  created_at timestamptz not null default now()
);
create index if not exists earn_votes_poll on public.earn_votes (poll);
alter table public.earn_votes enable row level security;
