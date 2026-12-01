begin;
create table tkd_private.study_presence (
 session_id uuid primary key,
 user_id uuid references auth.users(id) on delete cascade,
 seen_at timestamptz not null default now()
);
alter table tkd_private.study_presence enable row level security;
revoke all on tkd_private.study_presence from public,anon,authenticated;
create index study_presence_seen on tkd_private.study_presence(seen_at);

create function public.study_presence_ping(session_key uuid) returns void
language plpgsql security definer set search_path='' as $$
begin
 insert into tkd_private.study_presence(session_id,user_id)
 values(session_key,auth.uid())
 on conflict(session_id) do update set user_id=excluded.user_id,seen_at=now();
 if random()<0.02 then
  delete from tkd_private.study_presence where seen_at<now()-interval '2 minutes';
 end if;
end;
$$;
revoke all on function public.study_presence_ping(uuid) from public,anon,authenticated;
grant execute on function public.study_presence_ping(uuid) to anon,authenticated;

create function public.study_presence_online() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if not coalesce(tkd_private.is_admin(),false) then
  raise exception 'Acesso restrito.' using errcode='42501';
 end if;
 return (
  with active as (
   select user_id,max(seen_at) as last_seen
   from tkd_private.study_presence where seen_at>now()-interval '2 minutes' and user_id is not null
   group by user_id
  )
  select jsonb_build_object(
   'visitors',(select count(*) from tkd_private.study_presence
               where user_id is null and seen_at>now()-interval '2 minutes'),
   'accounts',coalesce((select jsonb_agg(jsonb_build_object(
    'name',coalesce(nullif(btrim(p.display_name),''),m.display_name,'Conta sem nome'),
    'last_seen',a.last_seen
   ) order by a.last_seen desc) from active a
   join auth.users u on u.id=a.user_id
   left join public.student_profiles p on p.user_id=a.user_id
   left join public.study_members m on m.email=lower(u.email)),'[]'::jsonb)
  )
 );
end;
$$;
revoke all on function public.study_presence_online() from public,anon,authenticated;
grant execute on function public.study_presence_online() to authenticated;
commit;