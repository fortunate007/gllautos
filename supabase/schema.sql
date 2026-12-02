create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  make text, model text,
  year int, price bigint, mileage int, engine_cc int, seats int,
  fuel text, transmission text, color text, location text,
  type text not null default 'in_stock',
  description text,
  status text not null default 'available' check (status in ('available','sold','hidden')),
  featured boolean not null default false,
  images text[] not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists cars_status_idx on public.cars (status, created_at desc);
create index if not exists cars_make_idx on public.cars (make);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'inquiry',
  name text not null, phone text not null, email text, message text,
  car_id uuid references public.cars(id) on delete set null,
  extra jsonb not null default '{}',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (id int primary key, data jsonb not null default '{}');
insert into public.site_settings (id, data) values (1, '{}') on conflict (id) do nothing;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title text not null, excerpt text, body text, cover text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.cars enable row level security;
alter table public.leads enable row level security;
alter table public.site_settings enable row level security;
alter table public.posts enable row level security;

create policy "cars public read" on public.cars for select using (status in ('available','sold'));
create policy "cars admin all" on public.cars for all to authenticated using (true) with check (true);
create policy "leads public insert" on public.leads for insert to anon, authenticated with check (true);
create policy "leads admin all" on public.leads for all to authenticated using (true) with check (true);
create policy "settings public read" on public.site_settings for select using (true);
create policy "settings admin all" on public.site_settings for all to authenticated using (true) with check (true);
create policy "posts public read" on public.posts for select using (published = true);
create policy "posts admin all" on public.posts for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('cars', 'cars', true) on conflict (id) do nothing;
create policy "cars files read" on storage.objects for select using (bucket_id = 'cars');
create policy "cars files insert" on storage.objects for insert to authenticated with check (bucket_id = 'cars');
create policy "cars files update" on storage.objects for update to authenticated using (bucket_id = 'cars');
create policy "cars files delete" on storage.objects for delete to authenticated using (bucket_id = 'cars');
