begin;
create table tkd_private.study_access_daily (
  day date primary key,
  signed_in bigint not null default 0,
  guest bigint not null default 0
);
create table tkd_private.study_access_seen (
  day date not null,
  session_id uuid not null,
  primary key (day,session_id)
);
create table tkd_private.study_access_settings (
  started_at timestamptz not null
);
insert into tkd_private.study_access_settings values (now());
revoke all on tkd_private.study_access_daily,tkd_private.study_access_seen,tkd_private.study_access_settings from public,anon,authenticated;

create function tkd_private.record_study_access(session_key uuid)
returns void language plpgsql security definer set search_path='' as $$
declare
  local_day date := (now() at time zone 'America/Sao_Paulo')::date;
  registered boolean := auth.uid() is not null;
begin
  insert into tkd_private.study_access_seen(day,session_id) values(local_day,session_key)
  on conflict do nothing;
  if found then
    insert into tkd_private.study_access_daily as totals(day,signed_in,guest)
    values(local_day,registered::int,(not registered)::int)
    on conflict(day) do update set signed_in=totals.signed_in+excluded.signed_in,guest=totals.guest+excluded.guest;
  end if;
end $$;
create function public.record_study_access(session_key uuid)
returns void language sql security invoker set search_path='' as $$select tkd_private.record_study_access(session_key)$$;
revoke all on function public.record_study_access(uuid),tkd_private.record_study_access(uuid) from public,anon,authenticated;
grant usage on schema tkd_private to anon;
grant execute on function public.record_study_access(uuid),tkd_private.record_study_access(uuid) to anon,authenticated;

create function tkd_private.study_access_report()
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare
  today date := (now() at time zone 'America/Sao_Paulo')::date;
  started timestamptz;
begin
  if not coalesce(tkd_private.is_admin(),false) then raise insufficient_privilege; end if;
  select started_at into strict started from tkd_private.study_access_settings;
  return jsonb_build_object('started_at',started,'days',(
    select jsonb_agg(jsonb_build_object(
      'day', d.day, 'signed_in',coalesce(a.signed_in,0),'guest',coalesce(a.guest,0)
    ) order by d.day desc)
    from (select today-i as day from generate_series(0,29) g(i)
      where today-i >= (started at time zone 'America/Sao_Paulo')::date) d
    left join tkd_private.study_access_daily a using(day)
  ));
end $$;
create function public.study_access_report()
returns jsonb language sql stable security invoker set search_path='' as $$select tkd_private.study_access_report()$$;
revoke all on function public.study_access_report(),tkd_private.study_access_report() from public,anon,authenticated;
grant execute on function public.study_access_report(),tkd_private.study_access_report() to authenticated;
select cron.schedule('study-access-cleanup','17 5 * * *',$job$
  delete from tkd_private.study_access_seen where day < (now() at time zone 'America/Sao_Paulo')::date;
$job$);
commit;
