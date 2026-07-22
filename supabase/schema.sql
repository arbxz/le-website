-- Voting system schema — run this in the Supabase SQL Editor.
-- One question has exactly two either/or choices (option_a / option_b).

-- 1. Poll: the question and its two choices.
create table if not exists polls (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  option_a   text not null,
  option_b   text not null,
  created_at timestamptz not null default now()
);

-- 2. Vote: one row per vote cast, pointing at 'a' or 'b'.
create table if not exists votes (
  id         uuid primary key default gen_random_uuid(),
  poll_id    uuid not null references polls (id) on delete cascade,
  choice     text not null check (choice in ('a', 'b')),
  created_at timestamptz not null default now()
);

create index if not exists votes_poll_id_idx on votes (poll_id);

-- 3. Row Level Security: lock the tables, then open only what visitors need.
alter table polls enable row level security;
alter table votes enable row level security;

-- Anyone can read the polls and read the votes (needed to show tallies).
create policy "polls are public" on polls
  for select using (true);

create policy "votes are public" on votes
  for select using (true);

-- Anyone can cast a vote (insert only — no updating/deleting others' votes).
create policy "anyone can vote" on votes
  for insert with check (true);

-- Only logged-in admins can create or delete polls. The anon key (used in the
-- browser) is NOT authenticated, so visitors can never reach these — the guard
-- lives on the database, not just in the UI.
create policy "authenticated can create polls" on polls
  for insert to authenticated with check (true);

create policy "authenticated can delete polls" on polls
  for delete to authenticated using (true);
