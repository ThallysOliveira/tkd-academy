begin;
create table public.study_members(email text primary key check(email=lower(trim(email)) and char_length(email) between 3 and 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),display_name text not null check(char_length(trim(display_name)) between 1 and 100),created_at timestamptz not null default now());
alter table public.study_members enable row level security;
revoke all on public.study_members from anon,authenticated;
grant select,delete on public.study_members to authenticated;
grant insert(email,display_name),update(display_name) on public.study_members to authenticated;
create policy admin_members_read on public.study_members for select to authenticated using((select tkd_private.is_admin()));
create policy admin_members_insert on public.study_members for insert to authenticated with check((select tkd_private.is_admin()));
create policy admin_members_update on public.study_members for update to authenticated using((select tkd_private.is_admin())) with check((select tkd_private.is_admin()));
create policy admin_members_delete on public.study_members for delete to authenticated using((select tkd_private.is_admin()));
create function tkd_private.member_accounts() returns table(email text, user_id uuid, role text) language plpgsql stable security definer set search_path='' as $$
begin
if not tkd_private.is_admin() then raise exception 'Acesso restrito' using errcode='42501'; end if;
return query select m.email,u.id,coalesce(r.role,case when u.id is not null then 'student' else 'pending' end) from public.study_members m left join auth.users u on lower(u.email)=m.email and u.email_confirmed_at is not null left join public.staff_roles r on r.user_id=u.id;
end;$$;
revoke all on function tkd_private.member_accounts() from public;
grant execute on function tkd_private.member_accounts() to authenticated;
create function public.study_member_accounts() returns table(email text,user_id uuid,role text) language sql stable security invoker set search_path='' as $$select * from tkd_private.member_accounts()$$;
revoke all on function public.study_member_accounts() from public,anon;
grant execute on function public.study_member_accounts() to authenticated;
commit;