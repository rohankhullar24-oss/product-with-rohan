-- Automatic rubric feedback on course builds, stored with the submission.
alter table public.course_feedback add column if not exists ai_review jsonb;
