create or replace function tkd_private.manage_account(target uuid, action text, expected_role text, confirmation text)
returns void language plpgsql security definer set search_path='' as $$
declare addr text; verified boolean; target_role text;
begin
 perform pg_advisory_xact_lock(42718023);
 if not tkd_private.is_admin() or target=auth.uid() then raise insufficient_privilege; end if;
 select email,email_confirmed_at is not null into strict addr,verified from auth.users where id=target and not coalesce(is_anonymous,false) for update;
 select coalesce((select role from public.staff_roles where user_id=target),'student') into target_role;
 if target_role is distinct from expected_role then raise exception 'A permissão mudou. Atualize a lista.'; end if;
 if action='delete' then
  if addr is null or lower(trim(confirmation)) is distinct from lower(addr) then raise exception 'Confirme o e-mail da conta.'; end if;
  delete from public.study_members where email=lower(addr);
  delete from auth.users where id=target;
 elsif action='student' then delete from public.staff_roles where user_id=target;
 elsif action in ('admin','instructor') and verified then
  insert into public.staff_roles(user_id,role) values(target,action) on conflict(user_id) do update set role=excluded.role;
 else raise exception 'Ação inválida ou conta ainda não confirmada.'; end if;
end $$;
