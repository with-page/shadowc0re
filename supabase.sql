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

create table if not exists ranks (
  user_id uuid primary key references auth.users on delete cascade,
  nickname text not null check (char_length(nickname) <= 30),
  stars_earned bigint not null default 0,
  stars_spent bigint not null default 0,
  gold bigint not null default 0,
  gold_spent bigint not null default 0
);
alter table ranks enable row level security;
drop policy if exists "read ranks" on ranks;
create policy "read ranks" on ranks for select to authenticated using (true);
drop policy if exists "add own rank" on ranks;
create policy "add own rank" on ranks for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "edit own rank" on ranks;
create policy "edit own rank" on ranks for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on ranks to authenticated;
