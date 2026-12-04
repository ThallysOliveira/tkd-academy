begin;
create table public.support_closures(
 owner_id uuid primary key references auth.users on delete cascade,
 closed_at timestamptz not null default now()
);
alter table public.support_closures enable row level security;
revoke all on public.support_closures from public,anon,authenticated;
grant select on public.support_closures to authenticated;
create policy read_support_closure on public.support_closures for select to authenticated
using(owner_id=(select auth.uid()) or (select tkd_private.is_admin()));
create function tkd_private.set_support_closed(target uuid,closed boolean) returns void
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or (auth.uid()<>target and not tkd_private.is_admin()) then raise insufficient_privilege;end if;
 perform pg_advisory_xact_lock(hashtextextended(target::text,24028));
 if closed then
  if not exists(select from public.support_messages where owner_id=target) then raise exception 'Envie uma mensagem antes de encerrar.';end if;
  insert into public.support_closures(owner_id) values(target) on conflict do nothing;
 else delete from public.support_closures where owner_id=target;end if;
end $$;
create function public.set_support_closed(target uuid,closed boolean) returns void
language sql security invoker set search_path='' as $$select tkd_private.set_support_closed(target,closed)$$;
create function tkd_private.check_support_open() returns trigger language plpgsql set search_path='' as $$
begin
 perform pg_advisory_xact_lock(hashtextextended(new.owner_id::text,24028));
 if exists(select from public.support_closures where owner_id=new.owner_id) then raise exception 'Este atendimento foi encerrado. Reabra a conversa para enviar mensagens.';end if;
 return new;
end $$;
create trigger require_open_support before insert on public.support_messages for each row execute function tkd_private.check_support_open();
create function tkd_private.support_folder(closed boolean,page_offset integer)
returns table(owner_id uuid,label text,body text,from_staff boolean,created_at timestamptz)
language plpgsql stable security definer set search_path='' as $$
begin
 if not tkd_private.is_admin() then raise insufficient_privilege;end if;
 return query select last.owner_id,coalesce(nullif(p.display_name,''),u.email::text,'Aluno'),last.body,last.from_staff,last.created_at
 from (select distinct on(m.owner_id) m.* from public.support_messages m order by m.owner_id,m.id desc) last
 join auth.users u on u.id=last.owner_id left join public.student_profiles p on p.user_id=u.id
 left join public.support_closures c on c.owner_id=last.owner_id
 where (c.owner_id is not null)=closed order by coalesce(c.closed_at,last.created_at) desc,last.id desc limit 50 offset greatest(page_offset,0);
end $$;
create function public.support_folder(closed boolean,page_offset integer)
returns table(owner_id uuid,label text,body text,from_staff boolean,created_at timestamptz)
language sql stable security invoker set search_path='' as $$select * from tkd_private.support_folder(closed,page_offset)$$;
do $$declare s text; f text;begin
 foreach s in array array['public','tkd_private'] loop
 foreach f in array array['set_support_closed(uuid,boolean)','support_folder(boolean,integer)'] loop
 execute format('revoke all on function %I.%s from public,anon,authenticated',s,f);
 execute format('grant execute on function %I.%s to authenticated',s,f);
 end loop;end loop;end $$;
commit;
