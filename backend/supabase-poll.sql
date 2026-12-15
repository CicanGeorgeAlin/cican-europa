-- CICAN EUROPA independent public poll
-- Run once in the Supabase SQL Editor. This is an informal, self-selected poll.
create table if not exists public.cican_europa_poll_votes (
  poll_id text not null,
  voter_id uuid not null,
  choice text not null check (choice in ('old','new')),
  created_at timestamptz not null default now(),
  primary key (poll_id, voter_id)
);
alter table public.cican_europa_poll_votes enable row level security;
revoke all on public.cican_europa_poll_votes from anon, authenticated;

create or replace function public.cican_poll_results(p_poll_id text)
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'old_votes', count(*) filter (where choice = 'old'),
    'new_votes', count(*) filter (where choice = 'new')
  )
  from public.cican_europa_poll_votes
  where poll_id = p_poll_id;
$$;

create or replace function public.cican_cast_poll_vote(
  p_poll_id text,
  p_voter_id uuid,
  p_choice text
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  inserted_count integer;
  old_count bigint;
  new_count bigint;
begin
  if p_poll_id <> 'old-vs-new-euro-banknotes' then
    raise exception 'Unknown poll';
  end if;
  if p_choice not in ('old','new') then
    raise exception 'Invalid choice';
  end if;
  if p_voter_id is null then
    raise exception 'A voter identifier is required';
  end if;

  insert into public.cican_europa_poll_votes(poll_id,voter_id,choice)
  values (p_poll_id,p_voter_id,p_choice)
  on conflict (poll_id,voter_id) do nothing;
  get diagnostics inserted_count = row_count;

  select count(*) filter (where choice='old'),
         count(*) filter (where choice='new')
    into old_count,new_count
    from public.cican_europa_poll_votes
   where poll_id=p_poll_id;

  return json_build_object(
    'old_votes',old_count,
    'new_votes',new_count,
    'already_voted',inserted_count=0
  );
end;
$$;

revoke all on function public.cican_poll_results(text) from public;
revoke all on function public.cican_cast_poll_vote(text,uuid,text) from public;
grant execute on function public.cican_poll_results(text) to anon;
grant execute on function public.cican_cast_poll_vote(text,uuid,text) to anon;
