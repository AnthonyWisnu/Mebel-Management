insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'transaction-files',
  'transaction-files',
  false,
  5242880,
  array['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Authenticated can view transaction files" on storage.objects;
drop policy if exists "Admins can upload transaction files" on storage.objects;
drop policy if exists "Admins can update transaction files" on storage.objects;
drop policy if exists "Admins can delete transaction files" on storage.objects;

create policy "Authenticated can view transaction files"
on storage.objects
for select
to authenticated
using (bucket_id = 'transaction-files');

create policy "Admins can upload transaction files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'transaction-files'
  and private.current_user_role() = 'admin'
);

create policy "Admins can update transaction files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'transaction-files'
  and private.current_user_role() = 'admin'
)
with check (
  bucket_id = 'transaction-files'
  and private.current_user_role() = 'admin'
);

create policy "Admins can delete transaction files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'transaction-files'
  and private.current_user_role() = 'admin'
);
