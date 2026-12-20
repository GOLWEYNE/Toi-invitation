-- Run once in the Supabase SQL editor ONLY if your database was created
-- before RSVPs had party size / "from another city" / comment.
-- (New databases created from schema.sql already have these columns.)
alter table public.rsvps alter column guests drop expression;
alter table public.rsvps alter column guests set default 1;
alter table public.rsvps add constraint rsvps_guests_range check (guests between 0 and 10);
alter table public.rsvps add column if not exists from_city boolean not null default false;
alter table public.rsvps add column if not exists comment text check (comment is null or char_length(comment) <= 300);
