-- Database setup for the intentions page.
-- Run this once in your Supabase project: SQL Editor → New query → paste → Run.
-- It is safe to run again, and it doesn't touch the Spanish app's "progress" table.

-- One row each time a statement is written. The page groups rows with the same wording
-- (ignoring capitals, punctuation and extra spaces) and counts them.
create table if not exists public.intentions (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  text       text not null check (char_length(text) between 1 and 500),
  created_at timestamptz not null default now()
);

create index if not exists intentions_user_idx on public.intentions (user_id, created_at);

-- Row level security: each signed-in person can see, add and remove only their own intentions,
-- and people who are not signed in can do nothing at all.
alter table public.intentions enable row level security;

drop policy if exists "Read own intentions" on public.intentions;
create policy "Read own intentions" on public.intentions
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Add own intentions" on public.intentions;
create policy "Add own intentions" on public.intentions
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Remove own intentions" on public.intentions;
create policy "Remove own intentions" on public.intentions
  for delete to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, delete on public.intentions to authenticated;
revoke all on public.intentions from anon;
