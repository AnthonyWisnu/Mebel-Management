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
    execute format('alter table public.%I enable row level security', table_name);
    execute format('grant select, insert, update, delete on public.%I to authenticated', table_name);
    execute format(
      'create policy %I on public.%I for all to authenticated using (private.current_user_role() = ''admin'') with check (private.current_user_role() = ''admin'')',
      'Admins can manage ' || table_name,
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
    'attendance_records',
    'overtime_records'
  ]
  loop
    execute format(
      'create policy %I on public.%I for select to authenticated using (true)',
      'Authenticated can view ' || table_name,
      table_name
    );
  end loop;
end $$;

create policy "Staff can create attendance records"
on public.attendance_records
for insert
to authenticated
with check (private.current_user_role() in ('admin', 'attendance_staff'));

create policy "Staff can create overtime records"
on public.overtime_records
for insert
to authenticated
with check (private.current_user_role() in ('admin', 'attendance_staff'));
