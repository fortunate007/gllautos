-- CIF value per car (used for the duty breakdown)
alter table public.cars add column if not exists cif bigint;

-- Offers
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  badge text,
  image text,
  link text,
  active boolean not null default true,
  starts_on date,
  ends_on date,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.offers enable row level security;
drop policy if exists "offers public read" on public.offers;
create policy "offers public read" on public.offers for select
  using (active and (starts_on is null or starts_on <= current_date) and (ends_on is null or ends_on >= current_date));
drop policy if exists "offers admin all" on public.offers;
create policy "offers admin all" on public.offers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Blog posts: make sure only admins can write
drop policy if exists "posts admin all" on public.posts;
create policy "posts admin all" on public.posts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Manage admins from the admin area (no service key needed)
create or replace function public.list_admins()
returns table (admin_id uuid, admin_email text)
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return query
    select a.user_id, u.email::text
    from public.admins a join auth.users u on u.id = a.user_id
    order by u.email;
end $$;

create or replace function public.add_admin(p_email text)
returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'No account with that email. Ask them to sign up on the site first.'; end if;
  insert into public.admins (user_id) values (uid) on conflict do nothing;
end $$;

create or replace function public.remove_admin(p_user uuid)
returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if p_user = auth.uid() then raise exception 'You cannot remove yourself.'; end if;
  delete from public.admins where user_id = p_user;
end $$;

revoke all on function public.list_admins() from public, anon;
revoke all on function public.add_admin(text) from public, anon;
revoke all on function public.remove_admin(uuid) from public, anon;
grant execute on function public.list_admins() to authenticated;
grant execute on function public.add_admin(text) to authenticated;
grant execute on function public.remove_admin(uuid) to authenticated;
