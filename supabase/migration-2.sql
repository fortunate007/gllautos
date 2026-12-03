-- Roles: only people listed in "admins" can manage cars. Everyone else who signs up is a customer.
create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- every account that exists today was created by you, so they become admins
insert into public.admins (user_id) select id from auth.users on conflict do nothing;

drop policy if exists "cars admin all" on public.cars;
create policy "cars admin all" on public.cars for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "leads admin all" on public.leads;
create policy "leads admin all" on public.leads for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "settings admin all" on public.site_settings;
create policy "settings admin all" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "posts admin all" on public.posts;
create policy "posts admin all" on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "cars files insert" on storage.objects;
create policy "cars files insert" on storage.objects for insert to authenticated with check (bucket_id = 'cars' and public.is_admin());
drop policy if exists "cars files update" on storage.objects;
create policy "cars files update" on storage.objects for update to authenticated using (bucket_id = 'cars' and public.is_admin());
drop policy if exists "cars files delete" on storage.objects;
create policy "cars files delete" on storage.objects for delete to authenticated using (bucket_id = 'cars' and public.is_admin());

-- Saved cars for customers
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  car_id uuid not null references public.cars(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, car_id)
);
alter table public.favorites enable row level security;
drop policy if exists "fav own select" on public.favorites;
create policy "fav own select" on public.favorites for select to authenticated using (user_id = auth.uid());
drop policy if exists "fav own insert" on public.favorites;
create policy "fav own insert" on public.favorites for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "fav own delete" on public.favorites;
create policy "fav own delete" on public.favorites for delete to authenticated using (user_id = auth.uid());
