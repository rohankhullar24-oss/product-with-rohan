-- Small paid downloads (AI Prompt Pack, AI PRD and Eval Kit).
-- The repo is public, so the paid files live here, not in the code.
create table if not exists public.kit_files (
  path text primary key,
  filename text not null,
  content_type text not null,
  data_b64 text not null,
  updated_at timestamptz not null default now()
);

-- One row per paid order. Written after Razorpay confirms the payment,
-- by the checkout's verify step or the webhook, whichever comes first.
create table if not exists public.kit_purchases (
  order_id text primary key,
  product text not null,
  email text not null,
  payment_id text not null,
  amount_paise int not null,
  created_at timestamptz not null default now()
);
create index if not exists kit_purchases_email_idx on public.kit_purchases (lower(email));

-- Only the server (service role) reads or writes these tables.
alter table public.kit_files enable row level security;
alter table public.kit_purchases enable row level security;
