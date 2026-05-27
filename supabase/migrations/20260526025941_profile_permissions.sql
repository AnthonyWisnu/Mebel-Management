create or replace function private.current_user_role()
returns text
language sql
security definer
stable
set search_path = ''
as $$
  select role
  from public.profiles
  where id = (select auth.uid());
$$;

revoke all on function private.current_user_role() from public, anon;
grant execute on function private.current_user_role() to authenticated;

grant usage on schema public to authenticated;
grant select, update on public.profiles to authenticated;

create policy "Admins can read profiles"
on public.profiles
for select
to authenticated
using (private.current_user_role() = 'admin');

create policy "Admins can update profiles"
on public.profiles
for update
to authenticated
using (private.current_user_role() = 'admin')
with check (private.current_user_role() = 'admin');
