begin;
alter table public.student_profiles add column dan smallint check(dan between 1 and 10), add constraint student_profiles_rank_exclusive check(gub is null or dan is null);
grant select(dan),insert(dan),update(dan) on public.student_profiles to authenticated;
alter table public.study_members add column gub smallint check(gub between 1 and 10), add column dan smallint check(dan between 1 and 10), add constraint study_members_rank_exclusive check(gub is null or dan is null);
grant select(gub,dan),insert(gub,dan),update(gub,dan) on public.study_members to authenticated;
commit;