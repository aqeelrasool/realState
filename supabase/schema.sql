-- Run this SQL in your free Supabase SQL Editor (https://supabase.com/dashboard)
-- Creates the two tables needed for Inventory and Projects.

create extension if not exists "pgcrypto";

create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  listing_type text not null check (listing_type in ('sale', 'rent')),
  price numeric not null default 0,
  area text not null,
  location text not null default '',
  description text not null default '',
  image_url text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  status text not null default 'Selling Now' check (status in ('Selling Now', 'Upcoming', 'Sold Out')),
  location text not null,
  price_range text not null,
  area_range text not null,
  description text not null default '',
  highlights text[] not null default '{}',
  image_url text not null default '',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.inventory enable row level security;
alter table public.projects enable row level security;

-- Public read access
create policy "Public can read inventory"
  on public.inventory for select
  using (true);

create policy "Public can read projects"
  on public.projects for select
  using (true);

-- Note: Server API routes use SUPABASE_SERVICE_ROLE_KEY (recommended) which bypasses RLS.
-- If you only configure NEXT_PUBLIC_SUPABASE_ANON_KEY, uncomment the write policies below
-- (your /admin dashboard is still protected by ADMIN_PASSCODE on the Next.js server).
-- create policy "Allow anon write inventory" on public.inventory for all using (true) with check (true);
-- create policy "Allow anon write projects" on public.projects for all using (true) with check (true);

-- Optional starter project: Atrium Hill
insert into public.projects (name, slug, status, location, price_range, area_range, description, highlights)
values (
  'Atrium Hill',
  'atrium-hill',
  'Selling Now',
  'Hillside Boulevard, Sector C',
  '1.8 Cr – 4.5 Cr',
  '1,100 – 2,800 sq ft',
  'Atrium Hill is our flagship mixed-use residential development offering sunlit terraced apartments, sky gardens, and a 3-year flexible payment plan.',
  array['3-Year Easy Installment Plan', 'Rooftop Sky Lounge & Gym', '24/7 Gated Security & CCTV', 'Approved Project']
)
on conflict (slug) do nothing;
