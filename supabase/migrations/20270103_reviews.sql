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

-- One row per person who was asked for a review, so nobody is asked twice.
create table if not exists public.review_requests (
  email text primary key,
  product text not null,
  order_id text not null,
  sent_at timestamptz not null default now()
);
alter table public.review_requests enable row level security;

-- One row per free copy. The primary key is the place, so two people can't take the same one.
-- person is the address without +tags or Gmail dots; network is a scrambled internet address.
create table if not exists public.free_copies (
  product text not null,
  place smallint not null check (place between 1 and 5),
  email text not null,
  person text not null unique,
  network text not null,
  created_at timestamptz not null default now(),
  primary key (product, place)
);
alter table public.free_copies enable row level security;

-- Gives the next place, one claim at a time.
-- Returns 1 to 5 (the place), 0 (none left), -1 (this person has a copy), -2 (two copies went to this network).
create or replace function public.claim_free_copy(p_product text, p_email text, p_person text, p_network text)
returns integer
language plpgsql
set search_path = ''
as $$
declare
  mine public.free_copies%rowtype;
  n integer;
begin
  perform pg_advisory_xact_lock(hashtext('free_copies'));
  select * into mine from public.free_copies where person = p_person;
  if found then
    if mine.product = p_product and mine.email = p_email then return mine.place; end if;
    return -1;
  end if;
  if (select count(*) from public.free_copies where network = p_network) >= 2 then return -2; end if;
  select min(g) into n from generate_series(1, 5) g
    where not exists (select 1 from public.free_copies f where f.product = p_product and f.place = g);
  if n is null then return 0; end if;
  insert into public.free_copies (product, place, email, person, network)
    values (p_product, n, p_email, p_person, p_network);
  return n;
end;
$$;
revoke all on function public.claim_free_copy(text, text, text, text) from public, anon, authenticated;
grant execute on function public.claim_free_copy(text, text, text, text) to service_role;

-- One-tap ratings on the free tools. No personal data.
create table if not exists public.tool_ratings (
  id bigint generated always as identity primary key,
  tool text not null,
  rating smallint not null check (rating between 1 and 3),
  created_at timestamptz not null default now()
);
alter table public.tool_ratings enable row level security;
