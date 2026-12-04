begin;
create extension if not exists pg_cron;
create table tkd_private.published_releases(
 release_id text primary key,
 published_at timestamptz not null default now()
);
create table tkd_private.release_feed_state(
 singleton boolean primary key check(singleton),
 request_id bigint
);
insert into tkd_private.release_feed_state values(true,null);
revoke all on tkd_private.published_releases,tkd_private.release_feed_state from public,anon,authenticated;
create function tkd_private.import_study_releases(feed jsonb) returns integer
language plpgsql set search_path='' as $$
declare entry jsonb; message text; added integer:=0;
begin
 for entry in select value from jsonb_array_elements(feed) order by value->>'date',value->>'id' loop
  if exists(select from tkd_private.published_releases where release_id=entry->>'id') then continue;end if;
  if coalesce(entry->>'id','') !~ '^[A-Za-z0-9._-]{1,80}$' or coalesce(length(trim(entry->>'title')),0) not between 1 and 160
     or coalesce(jsonb_typeof(entry->'items'),'')<>'array' then raise exception 'Entrada inválida no histórico de novidades';end if;
  select string_agg('• '||item,E'\n' order by ord) into message from jsonb_array_elements_text(entry->'items') with ordinality as items(item,ord);
  if message is null or length(message)>2000 then raise exception 'Lista de novidades vazia ou extensa';end if;
  insert into tkd_private.published_releases(release_id) values(entry->>'id') on conflict do nothing;
  if found then
   insert into public.app_notices(kind,title,body) values('Melhoria',entry->>'title',message);
   added:=added+1;
  end if;
 end loop;
 return added;
end $$;
create function tkd_private.sync_study_releases() returns void language plpgsql set search_path='' as $$
declare previous bigint; response net._http_response; next_id bigint;
begin
 select request_id into previous from tkd_private.release_feed_state where singleton for update;
 select * into response from net._http_response where id=previous;
 if response.status_code=200 then
  begin
   perform tkd_private.import_study_releases(response.content::jsonb);
  exception when data_exception or raise_exception then
   raise warning 'Formato inválido no arquivo de novidades: %',sqlerrm;
  end;
 end if;
 select net.http_get('https://tkdacademyv2.vercel.app/novidades.json',timeout_milliseconds:=15000) into next_id;
 update tkd_private.release_feed_state set request_id=next_id where singleton;
end $$;
revoke all on function tkd_private.sync_study_releases(),tkd_private.import_study_releases(jsonb) from public,anon,authenticated;
select cron.schedule('study-release-notices','*/10 * * * *','select tkd_private.sync_study_releases()');
commit;
