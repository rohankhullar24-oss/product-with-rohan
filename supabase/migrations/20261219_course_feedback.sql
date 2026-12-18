-- Builds sent for feedback, and testimonials, from course learners.
create table if not exists public.course_feedback (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('build', 'testimonial')),
  week int check (week between 1 and 6),
  email text not null,
  name text,
  role text,
  link text,
  message text not null,
  -- Testimonials only: the learner agreed to show their name and words on the site.
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- Only the server (service role) writes or reads this table.
alter table public.course_feedback enable row level security;
