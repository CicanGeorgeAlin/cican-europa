-- CICAN EUROPA public poll storage.
-- Apply in the Supabase SQL Editor. Edge Function only uses the service-role key.
create table if not exists public.cican_europa_poll_votes (
  poll_id text not null check (poll_id = 'old-vs-new-euro-banknotes'),
  voter_id uuid not null,
  choice text not null check (choice in ('old','new')),
  created_at timestamptz not null default now(),
  primary key (poll_id, voter_id)
);
alter table public.cican_europa_poll_votes enable row level security;
revoke all on table public.cican_europa_poll_votes from anon, authenticated;
-- Do not create public policies or expose a service-role key in the website.
-- Reads and writes are performed by the cican-poll Edge Function only.
