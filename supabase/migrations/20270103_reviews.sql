-- Reviews from buyers and from people who got a free copy. Nothing shows on the
-- site until status is set to 'shown', and only with show_ok.
create table if not exists public.product_reviews (
  id bigint generated always as identity primary key,
  product text not null,
  rating smallint not null check (rating between 1 and 5),
  message text not null,
  name text,
  role text,
  show_ok boolean not null default false,
  free_copy boolean not null default false,
  -- The order the review link was made for. Null when someone wrote without a link.
  order_id text,
  email text,
  status text not null default 'new' check (status in ('new', 'shown', 'held')),
  created_at timestamptz not null default now(),
  unique (product, order_id)
);
alter table public.product_reviews enable row level security;

-- One row per order that was asked for a review, so nobody is asked twice.
create table if not exists public.review_requests (
  product text not null,
  order_id text not null,
  sent_at timestamptz not null default now(),
  primary key (product, order_id)
);
alter table public.review_requests enable row level security;

-- One row per free copy. The primary key is the place, so two people can't take the same one.
create table if not exists public.free_copies (
  product text not null,
  place smallint not null check (place between 1 and 5),
  email text not null,
  created_at timestamptz not null default now(),
  primary key (product, place),
  unique (email)
);
alter table public.free_copies enable row level security;

-- One-tap ratings on the free tools. No personal data.
create table if not exists public.tool_ratings (
  id bigint generated always as identity primary key,
  tool text not null,
  rating smallint not null check (rating between 1 and 3),
  created_at timestamptz not null default now()
);
alter table public.tool_ratings enable row level security;
