-- Ivoire Motors — schéma Supabase
-- Exécuter dans l'éditeur SQL du projet.

create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  brand text not null,
  model text not null,
  year integer not null,
  price integer not null,
  mileage integer not null,
  fuel text not null,
  transmission text not null,
  color text not null,
  body_type text not null,
  doors integer not null default 5,
  seats integer not null default 5,
  condition text not null,
  status text not null default 'available' check (status in ('available', 'sold')),
  featured boolean not null default false,
  description text not null default '',
  equipment text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_images (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  url text not null,
  alt text not null default '',
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  vehicle_label text,
  message text not null,
  status text not null default 'nouveau' check (status in ('nouveau', 'en_cours', 'contacte', 'cloture')),
  created_at timestamptz not null default now()
);

create index if not exists vehicles_status_idx on public.vehicles (status);
create index if not exists vehicles_featured_idx on public.vehicles (featured);
create index if not exists vehicle_images_vehicle_id_idx on public.vehicle_images (vehicle_id);
create index if not exists contact_requests_status_idx on public.contact_requests (status);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

alter table public.admin_users enable row level security;
alter table public.vehicles enable row level security;
alter table public.vehicle_images enable row level security;
alter table public.contact_requests enable row level security;

drop policy if exists "Public can read vehicles" on public.vehicles;
create policy "Public can read vehicles"
  on public.vehicles for select
  using (true);

drop policy if exists "Admins manage vehicles" on public.vehicles;
create policy "Admins manage vehicles"
  on public.vehicles for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read vehicle images" on public.vehicle_images;
create policy "Public can read vehicle images"
  on public.vehicle_images for select
  using (true);

drop policy if exists "Admins manage vehicle images" on public.vehicle_images;
create policy "Admins manage vehicle images"
  on public.vehicle_images for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can create contact requests" on public.contact_requests;
create policy "Public can create contact requests"
  on public.contact_requests for insert
  with check (true);

drop policy if exists "Admins read contact requests" on public.contact_requests;
create policy "Admins read contact requests"
  on public.contact_requests for select
  using (public.is_admin());

drop policy if exists "Admins update contact requests" on public.contact_requests;
create policy "Admins update contact requests"
  on public.contact_requests for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins read admin users" on public.admin_users;
create policy "Admins read admin users"
  on public.admin_users for select
  using (public.is_admin() or user_id = auth.uid());

insert into storage.buckets (id, name, public)
values ('vehicle-images', 'vehicle-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read vehicle images" on storage.objects;
create policy "Public read vehicle images"
  on storage.objects for select
  using (bucket_id = 'vehicle-images');

drop policy if exists "Admins upload vehicle images" on storage.objects;
create policy "Admins upload vehicle images"
  on storage.objects for insert
  with check (bucket_id = 'vehicle-images' and public.is_admin());

drop policy if exists "Admins update vehicle images" on storage.objects;
create policy "Admins update vehicle images"
  on storage.objects for update
  using (bucket_id = 'vehicle-images' and public.is_admin());

drop policy if exists "Admins delete vehicle images" on storage.objects;
create policy "Admins delete vehicle images"
  on storage.objects for delete
  using (bucket_id = 'vehicle-images' and public.is_admin());
