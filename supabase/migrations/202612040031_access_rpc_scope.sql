begin;
alter function public.record_study_access(uuid) security definer;
revoke execute on function tkd_private.record_study_access(uuid) from anon,authenticated;
revoke usage on schema tkd_private from anon;
commit;
