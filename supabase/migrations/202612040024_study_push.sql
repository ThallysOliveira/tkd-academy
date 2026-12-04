begin;
create extension if not exists pg_net with schema extensions;
create table tkd_private.push_config (
 singleton boolean primary key default true check(singleton),
 hook text not null default gen_random_uuid()::text,
 vapid jsonb
);
revoke all on tkd_private.push_config from public,anon,authenticated;
insert into tkd_private.push_config(singleton) values(true);
create function public.study_push_config(candidate jsonb, hook_value text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare cfg tkd_private.push_config;
begin
 update tkd_private.push_config set vapid=candidate where singleton and vapid is null;
 select * into strict cfg from tkd_private.push_config where singleton;
 if hook_value is null then return jsonb_build_object('publicKey',cfg.vapid->>'publicKey'); end if;
 if cfg.hook<>hook_value then raise insufficient_privilege; end if;
 return cfg.vapid;
end $$;
revoke all on function public.study_push_config(jsonb,text) from public,anon,authenticated;
grant execute on function public.study_push_config(jsonb,text) to service_role;
create table public.study_push_devices (
 id bigint generated always as identity primary key,
 owner_id uuid not null default auth.uid() references auth.users on delete cascade,
 endpoint text not null unique check(length(endpoint) between 20 and 2048),
 keys jsonb not null check(jsonb_typeof(keys)='object' and length(keys->>'p256dh')=87 and length(keys->>'auth')=22 and keys ?& array['p256dh','auth'])
);
alter table public.study_push_devices enable row level security;
revoke all on public.study_push_devices from public,anon,authenticated;
grant select,insert(endpoint,keys),delete on public.study_push_devices to authenticated;
grant select,delete on public.study_push_devices to service_role;
create policy push_own on public.study_push_devices to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create function tkd_private.send_notice_push() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if exists(select 1 from public.study_push_devices) then
 perform net.http_post(url:='https://nnxiwaahixxrqidfkwpx.supabase.co/functions/v1/study-push',
 headers:=jsonb_build_object('Content-Type','application/json','x-study-hook',(select hook from tkd_private.push_config where singleton)),
 body:=jsonb_build_object('notice_id',new.id),timeout_milliseconds:=60000);
 end if;
 return new;
end $$;
revoke all on function tkd_private.send_notice_push() from public,anon,authenticated;
create trigger send_notice_push after insert on public.app_notices for each row execute function tkd_private.send_notice_push();
commit;
