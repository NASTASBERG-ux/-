-- Миграция 001: профили с ролью, квартиры, отметки «ознакомился с договором».
-- Применяется один раз: Supabase -> SQL Editor -> вставить -> Run.
-- Уже применённую миграцию не правим: изменения делаем новым файлом.

-- 1. Таблицы ---------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null check (role in ('tenant', 'landlord')),
  created_at timestamptz not null default now()
);

create table public.flats (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  address text not null default '',
  price_rub integer not null check (price_rub >= 0),
  description text not null default '',
  created_at timestamptz not null default now()
);
create index flats_owner_id_idx on public.flats (owner_id);

create table public.flat_acks (
  user_id uuid not null references public.profiles (id) on delete cascade,
  flat_id uuid not null references public.flats (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, flat_id)
);

-- 2. Профиль создаётся автоматически при регистрации, роль берётся из формы ---

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case when new.raw_user_meta_data ->> 'role' = 'landlord'
         then 'landlord' else 'tenant' end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Права на уровне таблиц -----------------------------------------------

revoke all on public.profiles, public.flats, public.flat_acks from anon;
-- Роль менять нельзя: разрешаем обновлять только имя.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

-- 4. RLS: включаем и описываем правила --------------------------------------

alter table public.profiles enable row level security;
alter table public.flats enable row level security;
alter table public.flat_acks enable row level security;

-- profiles: каждый видит и меняет только свой профиль
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = (select auth.uid()));

create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- flats: смотреть могут все вошедшие, менять только владелец-арендодатель
create policy flats_select_all on public.flats
  for select to authenticated
  using (true);

create policy flats_insert_landlord on public.flats
  for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'landlord'
    )
  );

create policy flats_update_owner on public.flats
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy flats_delete_owner on public.flats
  for delete to authenticated
  using (owner_id = (select auth.uid()));

-- flat_acks: только свои отметки
create policy flat_acks_own on public.flat_acks
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
