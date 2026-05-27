create table public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id),
  attendance_date date not null default current_date,
  status text not null default 'Hadir',
  notes text,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint attendance_records_status_check
    check (status in ('Hadir', 'Izin', 'Tidak Hadir')),
  constraint attendance_records_employee_date_key
    unique (employee_id, attendance_date)
);

create table public.overtime_records (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id),
  overtime_date date not null default current_date,
  duration_hours numeric(8,2) not null default 0,
  amount numeric(14,2) not null default 0,
  notes text,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint overtime_records_duration_hours_check check (duration_hours >= 0),
  constraint overtime_records_amount_check check (amount >= 0)
);

create table public.weekly_payrolls (
  id uuid primary key default gen_random_uuid(),
  period_start date not null,
  period_end date not null,
  status text not null default 'Draft',
  notes text,
  paid_at timestamptz,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weekly_payrolls_period_check check (period_end >= period_start),
  constraint weekly_payrolls_status_check check (status in ('Draft', 'Dibayar', 'Batal')),
  constraint weekly_payrolls_period_key unique (period_start, period_end)
);

create table public.weekly_payroll_items (
  id uuid primary key default gen_random_uuid(),
  payroll_id uuid not null references public.weekly_payrolls(id) on delete cascade,
  employee_id uuid not null references public.employees(id),
  attendance_count integer not null default 0,
  overtime_days integer not null default 0,
  base_salary numeric(14,2) not null default 0,
  overtime_amount numeric(14,2) not null default 0,
  bonus numeric(14,2) not null default 0,
  deduction numeric(14,2) not null default 0,
  total_salary numeric(14,2) generated always as
    (base_salary + overtime_amount + bonus - deduction) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weekly_payroll_items_attendance_count_check check (attendance_count >= 0),
  constraint weekly_payroll_items_overtime_days_check check (overtime_days >= 0),
  constraint weekly_payroll_items_base_salary_check check (base_salary >= 0),
  constraint weekly_payroll_items_overtime_amount_check check (overtime_amount >= 0),
  constraint weekly_payroll_items_bonus_check check (bonus >= 0),
  constraint weekly_payroll_items_deduction_check check (deduction >= 0),
  constraint weekly_payroll_items_total_salary_check check (total_salary >= 0),
  constraint weekly_payroll_items_employee_key unique (payroll_id, employee_id)
);

create index attendance_records_employee_id_idx on public.attendance_records(employee_id);
create index overtime_records_employee_id_idx on public.overtime_records(employee_id);
create index weekly_payroll_items_payroll_id_idx on public.weekly_payroll_items(payroll_id);

create trigger attendance_records_set_updated_at
before update on public.attendance_records
for each row execute function private.set_updated_at();

create trigger overtime_records_set_updated_at
before update on public.overtime_records
for each row execute function private.set_updated_at();

create trigger weekly_payrolls_set_updated_at
before update on public.weekly_payrolls
for each row execute function private.set_updated_at();

create trigger weekly_payroll_items_set_updated_at
before update on public.weekly_payroll_items
for each row execute function private.set_updated_at();
