-- toi-invitation: Supabase schema. Run once in the Supabase SQL editor.
-- All guest reads/writes go through the Next.js server (service-role key).
-- RLS is ON with NO policies for anon/authenticated: the public anon key can read nothing,
-- so guests can never list RSVPs directly.

create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,40}$'),
  host_token  text not null check (length(host_token) >= 24),
  data        jsonb not null,           -- validated event JSON (see event.schema.json)
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  event_id    uuid not null references public.events(id) on delete cascade,
  name        text not null check (char_length(name) between 2 and 80),
  status      text not null check (status in ('yes','yes_spouse','no')),
  guests      int not null default 1 check (guests between 0 and 10),
  from_city   boolean not null default false,
  comment     text check (comment is null or char_length(comment) <= 300),
  ip_hash     text not null,
  created_at  timestamptz not null default now()
);

create table if not exists public.wishes (
  id          uuid primary key default gen_random_uuid(),
  event_id    uuid not null references public.events(id) on delete cascade,
  name        text not null check (char_length(name) between 2 and 80),
  message     text not null check (char_length(message) between 2 and 500),
  ip_hash     text not null,
  created_at  timestamptz not null default now()
);

create index if not exists rsvps_event_idx  on public.rsvps  (event_id, created_at desc);
create index if not exists wishes_event_idx on public.wishes (event_id, created_at desc);
create index if not exists rsvps_rate_idx   on public.rsvps  (event_id, ip_hash, created_at);
create index if not exists wishes_rate_idx  on public.wishes (event_id, ip_hash, created_at);

alter table public.events enable row level security;
alter table public.rsvps  enable row level security;
alter table public.wishes enable row level security;
-- No policies on purpose. Revoke direct access as a second lock.
revoke all on public.events, public.rsvps, public.wishes from anon, authenticated;

-- Public media bucket for cover photos and music (files are public by URL only; listing is blocked by RLS).
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;
