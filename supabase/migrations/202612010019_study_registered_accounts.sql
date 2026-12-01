begin;
create function tkd_private.registered_study_accounts(page_offset integer default 0)
returns table(display_name text,email text,gub integer,dan integer,confirmed boolean)
language plpgsql stable security definer set search_path='' as $$
begin
 if not coalesce(tkd_private.is_admin(),false) then
  raise exception 'Acesso restrito.' using errcode='42501';
 end if;
 return query
 select coalesce(nullif(btrim(p.display_name),''),m.display_name,'Conta sem nome')::text,
        u.email::text,
        (case when p.gub is not null or p.dan is not null then p.gub else m.gub end)::integer,
        (case when p.gub is not null or p.dan is not null then p.dan else m.dan end)::integer,
        u.email_confirmed_at is not null
 from auth.users u
 left join public.student_profiles p on p.user_id=u.id
 left join public.study_members m on m.email=lower(u.email)
 where not coalesce(u.is_anonymous,false)
 order by lower(u.email) nulls last,u.id
 limit 50 offset greatest(page_offset,0);
end;
$$;
revoke all on function tkd_private.registered_study_accounts(integer) from public,anon,authenticated;
grant execute on function tkd_private.registered_study_accounts(integer) to authenticated;
create function public.study_registered_accounts(page_offset integer default 0)
returns table(display_name text,email text,gub integer,dan integer,confirmed boolean)
language sql stable security invoker set search_path='' as $$
 select * from tkd_private.registered_study_accounts(page_offset)
$$;
revoke all on function public.study_registered_accounts(integer) from public,anon,authenticated;
grant execute on function public.study_registered_accounts(integer) to authenticated;
commit;