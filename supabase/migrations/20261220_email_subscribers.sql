-- Readers who left their email (no account needed) to get new Product Shots
-- and a 3-email welcome series. Only the server (service role) reads or writes.
create table if not exists public.email_subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  source text not null default 'site',
  -- How many welcome emails have gone out (0 to 3).
  welcome_step smallint not null default 0 check (welcome_step between 0 and 3),
  -- When the next welcome email is due; null once the series is done.
  next_send_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists email_subscribers_due_idx on public.email_subscribers (next_send_at) where next_send_at is not null;
alter table public.email_subscribers enable row level security;
