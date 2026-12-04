begin;
create function tkd_private.push_support_reply() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if exists(select 1 from public.study_push_devices where owner_id=new.owner_id) then
   perform net.http_post(
     url:='https://nnxiwaahixxrqidfkwpx.supabase.co/functions/v1/study-push',
     headers:=jsonb_build_object('Content-Type','application/json','x-study-hook',(select hook from tkd_private.push_config where singleton)),
     body:=jsonb_build_object('reply_id',new.id), timeout_milliseconds:=60000);
 end if;
 return new;
end $$;
revoke all on function tkd_private.push_support_reply() from public,anon,authenticated;
create trigger push_support_reply after insert on public.support_messages
for each row when(new.from_staff) execute function tkd_private.push_support_reply();
create index if not exists study_push_devices_by_owner on public.study_push_devices(owner_id,id);
commit;
