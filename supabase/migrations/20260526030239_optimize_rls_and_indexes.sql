drop policy if exists "Users can read their own profile" on public.profiles;
drop policy if exists "Admins can read profiles" on public.profiles;

create policy "Authenticated can read permitted profiles"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id or private.current_user_role() = 'admin');

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'products',
    'customers',
    'suppliers',
    'employees',
    'purchase_categories',
    'sales',
    'sales_items',
    'sales_payments',
    'purchases',
    'purchase_items',
    'attendance_records',
    'overtime_records',
    'weekly_payrolls',
    'weekly_payroll_items'
  ]
  loop
    execute format('drop policy if exists %I on public.%I', 'Admins can manage ' || table_name, table_name);
    execute format(
      'create policy %I on public.%I for update to authenticated using (private.current_user_role() = ''admin'') with check (private.current_user_role() = ''admin'')',
      'Admins can update ' || table_name,
      table_name
    );
    execute format(
      'create policy %I on public.%I for delete to authenticated using (private.current_user_role() = ''admin'')',
      'Admins can delete ' || table_name,
      table_name
    );
  end loop;
end $$;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'products',
    'customers',
    'suppliers',
    'employees',
    'purchase_categories',
    'sales',
    'sales_items',
    'sales_payments',
    'purchases',
    'purchase_items',
    'weekly_payrolls',
    'weekly_payroll_items'
  ]
  loop
    execute format(
      'create policy %I on public.%I for insert to authenticated with check (private.current_user_role() = ''admin'')',
      'Admins can insert ' || table_name,
      table_name
    );
  end loop;
end $$;

drop policy if exists "Staff can create attendance records" on public.attendance_records;
drop policy if exists "Staff can create overtime records" on public.overtime_records;

create policy "Permitted users can create attendance records"
on public.attendance_records
for insert
to authenticated
with check (private.current_user_role() in ('admin', 'attendance_staff'));

create policy "Permitted users can create overtime records"
on public.overtime_records
for insert
to authenticated
with check (private.current_user_role() in ('admin', 'attendance_staff'));

create policy "Admins can view weekly payrolls"
on public.weekly_payrolls
for select
to authenticated
using (private.current_user_role() = 'admin');

create policy "Admins can view weekly payroll items"
on public.weekly_payroll_items
for select
to authenticated
using (private.current_user_role() = 'admin');

create index attendance_records_created_by_idx on public.attendance_records(created_by);
create index overtime_records_created_by_idx on public.overtime_records(created_by);
create index purchase_items_category_id_idx on public.purchase_items(category_id);
create index purchases_created_by_idx on public.purchases(created_by);
create index sales_created_by_idx on public.sales(created_by);
create index sales_items_product_id_idx on public.sales_items(product_id);
create index sales_payments_created_by_idx on public.sales_payments(created_by);
create index weekly_payroll_items_employee_id_idx on public.weekly_payroll_items(employee_id);
create index weekly_payrolls_created_by_idx on public.weekly_payrolls(created_by);
