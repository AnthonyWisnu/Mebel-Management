create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  default_unit_price numeric(14,2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_default_unit_price_check check (default_unit_price >= 0)
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  address text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  address text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.employees (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  address text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.purchase_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.purchase_categories (name)
values
  ('Bahan Baku'),
  ('Bahan Finishing'),
  ('Bahan Penunjang'),
  ('Alat Kerja'),
  ('Perlengkapan Kerja'),
  ('Operasional'),
  ('Servis/Perbaikan'),
  ('Lain-lain')
on conflict (name) do nothing;

create trigger products_set_updated_at
before update on public.products
for each row execute function private.set_updated_at();

create trigger customers_set_updated_at
before update on public.customers
for each row execute function private.set_updated_at();

create trigger suppliers_set_updated_at
before update on public.suppliers
for each row execute function private.set_updated_at();

create trigger employees_set_updated_at
before update on public.employees
for each row execute function private.set_updated_at();

create trigger purchase_categories_set_updated_at
before update on public.purchase_categories
for each row execute function private.set_updated_at();
