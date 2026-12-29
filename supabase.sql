create table if not exists saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table saves add column if not exists rev int not null default 1;
alter table saves enable row level security;
drop policy if exists "own save" on saves;
create policy "own save" on saves for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on saves to authenticated;
