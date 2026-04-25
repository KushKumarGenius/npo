-- Tech Access — run in Supabase SQL Editor (or via migrations)

create extension if not exists "pgcrypto";

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  type text not null,
  description text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists requests_created_at_idx on public.requests (created_at desc);
create index if not exists requests_status_idx on public.requests (status);
create index if not exists requests_type_idx on public.requests (type);

alter table public.requests enable row level security;

-- Authenticated staff can read and update rows (used by admin UI + API routes with user session).
create policy "requests_select_authenticated"
  on public.requests for select
  to authenticated
  using (true);

create policy "requests_update_authenticated"
  on public.requests for update
  to authenticated
  using (true)
  with check (true);

-- Optional: allow anonymous inserts for client-side demos.
-- Production setup uses the service role from Next.js API routes instead.
-- Uncomment if you want direct browser inserts without the API route:
-- create policy "requests_insert_anon"
--   on public.requests for insert
--   to anon
--   with check (true);
