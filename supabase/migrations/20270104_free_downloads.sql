-- One row each time someone taps Save on a free file. No personal data.
create table if not exists public.free_downloads (
  id bigint generated always as identity primary key,
  file text not null,
  created_at timestamptz not null default now()
);
alter table public.free_downloads enable row level security;
