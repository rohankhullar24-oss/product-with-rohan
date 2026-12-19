-- Product Shots readers who chose to get an email when a new Shot is posted.
create table if not exists public.shots_email_optins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.shots_email_optins enable row level security;
create policy shots_optins_select_own on public.shots_email_optins for select using ((select auth.uid()) = user_id);
create policy shots_optins_insert_own on public.shots_email_optins for insert with check ((select auth.uid()) = user_id);
create policy shots_optins_delete_own on public.shots_email_optins for delete using ((select auth.uid()) = user_id);
-- When the new-Shot email went out for a Shot. Shots posted before this were marked as sent.
alter table public.shots_questions add column if not exists notified_at timestamptz;
update public.shots_questions set notified_at = now() where notified_at is null;
