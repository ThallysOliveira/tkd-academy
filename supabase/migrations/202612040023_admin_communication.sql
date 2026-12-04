begin;
create function tkd_private.accounts_manage_list(page_offset integer, search_text text)
returns table(account_id uuid,display_name text,email text,gub integer,dan integer,confirmed boolean,role text)
language plpgsql stable security definer set search_path='' as $$
begin
 if not tkd_private.is_admin() then raise insufficient_privilege; end if;
 return query select u.id,coalesce(nullif(trim(p.display_name),''),m.display_name,'Conta sem nome'),u.email::text,
 (case when p.gub is not null or p.dan is not null then p.gub else m.gub end)::integer,
 (case when p.gub is not null or p.dan is not null then p.dan else m.dan end)::integer,
 u.email_confirmed_at is not null,coalesce(r.role,'student')
 from auth.users u left join public.student_profiles p on p.user_id=u.id
 left join public.study_members m on m.email=lower(u.email) left join public.staff_roles r on r.user_id=u.id
 where not coalesce(u.is_anonymous,false) and strpos(lower(concat_ws(' ',u.email,p.display_name,m.display_name)),lower(coalesce(search_text,'')))>0
 order by lower(u.email),u.id limit 50 offset greatest(page_offset,0);
end $$;
create function public.accounts_manage_list(page_offset integer, search_text text)
returns table(account_id uuid,display_name text,email text,gub integer,dan integer,confirmed boolean,role text)
language sql stable security invoker set search_path='' as $$select * from tkd_private.accounts_manage_list(page_offset,search_text)$$;
create function tkd_private.manage_account(target uuid, action text, expected_role text, confirmation text)
returns void language plpgsql security definer set search_path='' as $$
declare addr text; verified boolean; current_role text;
begin
 perform pg_advisory_xact_lock(42718023);
 if not tkd_private.is_admin() or target=auth.uid() then raise insufficient_privilege; end if;
 select email,email_confirmed_at is not null into strict addr,verified from auth.users where id=target and not coalesce(is_anonymous,false) for update;
 select coalesce((select role from public.staff_roles where user_id=target),'student') into current_role;
 if current_role is distinct from expected_role then raise exception 'A permissão mudou. Atualize a lista.'; end if;
 if action='delete' then
  if addr is null or lower(trim(confirmation)) is distinct from lower(addr) then raise exception 'Confirme o e-mail da conta.'; end if;
  delete from public.study_members where email=lower(addr);
  delete from auth.users where id=target;
 elsif action='student' then delete from public.staff_roles where user_id=target;
 elsif action in ('admin','instructor') and verified then
  insert into public.staff_roles(user_id,role) values(target,action) on conflict(user_id) do update set role=excluded.role;
 else raise exception 'Ação inválida ou conta ainda não confirmada.'; end if;
end $$;
create function public.manage_account(target uuid,action text,expected_role text,confirmation text)
returns void language sql security invoker set search_path='' as $$select tkd_private.manage_account(target,action,expected_role,confirmation)$$;

create table public.support_messages(
 id bigint generated always as identity primary key,
 owner_id uuid not null references auth.users on delete cascade,
 sender_id uuid default auth.uid() references auth.users on delete set null,
 from_staff boolean not null default false,
 body text not null check(length(trim(body)) between 1 and 2000),
 created_at timestamptz not null default now()
);
create index support_owner_latest on public.support_messages(owner_id,id desc);
alter table public.support_messages enable row level security;
revoke all on public.support_messages from anon,authenticated;
grant select,insert(owner_id,from_staff,body) on public.support_messages to authenticated;
create policy support_read on public.support_messages for select to authenticated using(owner_id=(select auth.uid()) or (select tkd_private.is_admin()));
create policy support_write on public.support_messages for insert to authenticated with check(sender_id=(select auth.uid()) and ((not from_staff and owner_id=(select auth.uid())) or (from_staff and (select tkd_private.is_admin()))));
create function tkd_private.support_inbox(page_offset integer) returns table(owner_id uuid,label text,body text,from_staff boolean,created_at timestamptz)
language plpgsql stable security definer set search_path='' as $$
begin
 if not tkd_private.is_admin() then raise insufficient_privilege; end if;
 return query select last.owner_id,coalesce(nullif(p.display_name,''),u.email::text,'Aluno'),last.body,last.from_staff,last.created_at
 from (select distinct on(m.owner_id) m.* from public.support_messages m order by m.owner_id,m.id desc) last
 join auth.users u on u.id=last.owner_id left join public.student_profiles p on p.user_id=u.id
 order by last.id desc limit 50 offset greatest(page_offset,0);
end $$;
create function public.support_inbox(page_offset integer) returns table(owner_id uuid,label text,body text,from_staff boolean,created_at timestamptz)
language sql stable security invoker set search_path='' as $$select * from tkd_private.support_inbox(page_offset)$$;
do $$declare f text; s text; begin
 foreach f in array array['accounts_manage_list(integer,text)','manage_account(uuid,text,text,text)','support_inbox(integer)'] loop
 foreach s in array array['public','tkd_private'] loop
 execute format('revoke all on function %I.%s from public, anon, authenticated',s,f);
 execute format('grant execute on function %I.%s to authenticated',s,f);
 end loop; end loop; end $$;

create table public.app_notices(
 id bigint generated always as identity primary key,
 kind text not null check(kind in ('Aviso','Melhoria','Feedback','Publicação')),
 title text not null check(length(trim(title)) between 1 and 160),
 body text not null check(length(trim(body)) between 1 and 2000),
 created_at timestamptz not null default now(),
 post_id uuid references public.study_posts(id) on delete cascade
);
alter table public.app_notices enable row level security;
revoke all on public.app_notices from anon,authenticated;
grant select on public.app_notices to anon,authenticated;
grant insert(kind,title,body),delete on public.app_notices to authenticated;
create policy notices_read on public.app_notices for select using(true);
create policy notices_publish on public.app_notices for insert to authenticated with check((select tkd_private.is_admin()));
create policy notices_withdraw on public.app_notices for delete to authenticated using((select tkd_private.is_admin()));
create function tkd_private.notify_study_post() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.app_notices(kind,title,body,post_id) values('Publicação',left(coalesce(nullif(trim(new.title),''),'Nova publicação'),160),'Confira a nova publicação no Centro de Estudos.',new.id);
 return new;
end $$;
revoke all on function tkd_private.notify_study_post() from public,anon,authenticated;
create trigger notify_study_post after insert on public.study_posts for each row execute function tkd_private.notify_study_post();
commit;
