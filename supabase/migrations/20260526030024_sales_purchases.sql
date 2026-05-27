create table public.sales (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid not null references public.customers(id),
  sale_date date not null default current_date,
  order_status text not null default 'Diproses',
  notes text,
  receipt_path text,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sales_order_status_check
    check (order_status in ('Diproses', 'Selesai', 'Diambil/Dikirim', 'Batal'))
);

create table public.sales_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name text not null,
  custom_description text,
  qty numeric(12,2) not null,
  unit_price numeric(14,2) not null default 0,
  line_total numeric(14,2) generated always as (qty * unit_price) stored,
  total_order_cost numeric(14,2) not null default 0,
  cost_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sales_items_qty_check check (qty > 0),
  constraint sales_items_unit_price_check check (unit_price >= 0),
  constraint sales_items_total_order_cost_check check (total_order_cost >= 0)
);

create table public.sales_payments (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  payment_date date not null default current_date,
  amount numeric(14,2) not null,
  payment_method text not null default 'Tunai',
  proof_path text,
  notes text,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sales_payments_amount_check check (amount >= 0)
);

create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  purchase_number text not null unique,
  supplier_id uuid references public.suppliers(id),
  purchase_date date not null default current_date,
  payment_method text not null default 'Tunai',
  notes text,
  receipt_path text,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.purchase_items (
  id uuid primary key default gen_random_uuid(),
  purchase_id uuid not null references public.purchases(id) on delete cascade,
  category_id uuid not null references public.purchase_categories(id),
  item_name text not null,
  qty numeric(12,2) not null,
  unit_price numeric(14,2) not null default 0,
  total numeric(14,2) generated always as (qty * unit_price) stored,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint purchase_items_qty_check check (qty > 0),
  constraint purchase_items_unit_price_check check (unit_price >= 0)
);

create index sales_customer_id_idx on public.sales(customer_id);
create index sales_items_sale_id_idx on public.sales_items(sale_id);
create index sales_payments_sale_id_idx on public.sales_payments(sale_id);
create index purchases_supplier_id_idx on public.purchases(supplier_id);
create index purchase_items_purchase_id_idx on public.purchase_items(purchase_id);

create trigger sales_set_updated_at
before update on public.sales
for each row execute function private.set_updated_at();

create trigger sales_items_set_updated_at
before update on public.sales_items
for each row execute function private.set_updated_at();

create trigger sales_payments_set_updated_at
before update on public.sales_payments
for each row execute function private.set_updated_at();

create trigger purchases_set_updated_at
before update on public.purchases
for each row execute function private.set_updated_at();

create trigger purchase_items_set_updated_at
before update on public.purchase_items
for each row execute function private.set_updated_at();
