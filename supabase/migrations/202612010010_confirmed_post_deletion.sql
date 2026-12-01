begin;
create function public.delete_study_post(post_id uuid) returns boolean language plpgsql security invoker set search_path='' as $$
declare removed uuid;
begin
if auth.uid() is null then raise exception 'Entre na sua conta.' using errcode='42501'; end if;
delete from public.study_posts where id=post_id returning id into removed;
if removed is null then raise exception 'Publicação inexistente ou sem permissão de exclusão.' using errcode='42501'; end if;
return true;
end;$$;
revoke all on function public.delete_study_post(uuid) from public,anon;
grant execute on function public.delete_study_post(uuid) to authenticated;
commit;