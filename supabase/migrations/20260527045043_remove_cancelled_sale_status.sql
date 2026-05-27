update public.sales
set order_status = 'Diproses'
where order_status = 'Batal';

alter table public.sales
drop constraint if exists sales_order_status_check;

alter table public.sales
add constraint sales_order_status_check
check (order_status in ('Diproses', 'Diambil/Dikirim', 'Selesai'));
