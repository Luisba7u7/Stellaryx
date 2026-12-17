
alter table public.favorites
  add column if not exists saved_as text not null default 'favorite';

alter table public.favorites
  alter column title drop not null;

alter table public.favorites
  drop constraint if exists favorites_user_id_item_type_item_id_key;

alter table public.favorites
  drop constraint if exists favorites_saved_as_check;

alter table public.favorites
  add constraint favorites_saved_as_check
    check (saved_as in ('favorite', 'follow'));

alter table public.favorites
  drop constraint if exists favorites_user_saved_item_unique;

alter table public.favorites
  add constraint favorites_user_saved_item_unique
    unique (user_id, saved_as, item_type, item_id);

alter table public.favorites enable row level security;

insert into public.favorites (
  user_id,
  saved_as,
  item_type,
  item_id,
  title,
  created_at
)
select
  user_id,
  'follow',
  item_type,
  item_id,
  item_id,
  created_at
from public.followed_items
on conflict (user_id, saved_as, item_type, item_id) do nothing;

drop table if exists public.followed_items;

drop policy if exists "Users manage own favorites" on public.favorites;
create policy "Users manage own favorites"
  on public.favorites
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update, delete on public.favorites to authenticated;
