-- Run this ONCE in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name_hi text not null default '',
  name_en text not null default '',
  category text not null default 'other',
  price numeric,                 -- empty = price not set yet
  discount_price numeric,        -- optional offer price (must be lower than price)
  unit text not null default '', -- e.g. 1 kg, 500 g, 1 litre
  image_url text,
  available boolean not null default true,
  popular boolean not null default false,
  offer boolean not null default false,
  offer_text text,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Everyone (customers) can read products.
create policy "Anyone can read products"
  on public.products for select
  using (true);

-- Only a logged-in admin can add / change / delete products.
create policy "Admin can write products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

-- Storage bucket for product photos (public so customers can see them).
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Anyone can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Admin can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "Admin can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images');

create policy "Admin can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');
