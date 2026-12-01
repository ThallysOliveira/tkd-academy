-- Initial schema; apply to a dedicated TKD Academy study project, not the SaaS.
begin;
create table public.student_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  display_name text not null check (char_length(display_name) between 1 and 100),
  gub smallint check (gub between 1 and 10),
  created_at timestamptz not null default now()
);
create table public.study_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  completed_at timestamptz not null default now(),
  gub smallint check (gub between 1 and 10),
  subject text check (char_length(subject) <= 120),
  mode text not null check (mode in ('mix','open','obj','oral')),
  total integer not null check (total between 1 and 10000),
  score integer not null check (score between 0 and total),
  verification text not null default 'self_reported' check (verification in ('self_reported','server_verified','instructor_verified'))
);
create index study_attempts_user_date on public.study_attempts(user_id,completed_at desc);
create table public.study_notes (
  user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  body text not null default '' check (char_length(body)<=50000),
  updated_at timestamptz not null default now()
);
alter table public.student_profiles enable row level security;
alter table public.study_attempts enable row level security;
alter table public.study_notes enable row level security;
revoke all on public.student_profiles,public.study_attempts,public.study_notes from anon,authenticated;
grant select on public.student_profiles,public.study_attempts,public.study_notes to authenticated;
grant insert (display_name,gub) on public.student_profiles to authenticated;
grant update (display_name,gub) on public.student_profiles to authenticated;
grant insert (id,gub,subject,mode,total,score) on public.study_attempts to authenticated;
grant insert (body) on public.study_notes to authenticated;
grant update (body) on public.study_notes to authenticated;
create policy own_profile_read on public.student_profiles for select to authenticated using (auth.uid()=user_id);
create policy own_profile_insert on public.student_profiles for insert to authenticated with check (auth.uid()=user_id);
create policy own_profile_update on public.student_profiles for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy own_attempt_read on public.study_attempts for select to authenticated using (auth.uid()=user_id);
create policy own_attempt_insert on public.study_attempts for insert to authenticated with check (auth.uid()=user_id and verification='self_reported');
create policy own_notes_read on public.study_notes for select to authenticated using (auth.uid()=user_id);
create policy own_notes_insert on public.study_notes for insert to authenticated with check (auth.uid()=user_id);
create policy own_notes_update on public.study_notes for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
commit;
