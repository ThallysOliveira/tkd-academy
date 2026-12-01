begin;
create table public.study_motions (
 id uuid primary key default gen_random_uuid(),
 title text not null check(char_length(trim(title)) between 1 and 160),
 description text not null default '' check(char_length(description)<=1000),
 kind text not null check(kind in ('pose2d','skeleton','markers')),
 association text check(char_length(association)<=120),
 source_url text not null check(source_url ~ '^https://' and char_length(source_url)<=2048),
 attribution text not null check(char_length(trim(attribution)) between 5 and 1500),
 license text not null check(char_length(trim(license)) between 2 and 100),
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=500000),
 published boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.study_motions enable row level security;
revoke all on public.study_motions from anon,authenticated;
grant select on public.study_motions to anon,authenticated;
grant insert(title,description,kind,association,source_url,attribution,license,payload,published),update(title,description,association,source_url,attribution,license,published),delete on public.study_motions to authenticated;
create policy motions_public_read on public.study_motions for select to anon,authenticated using(published);
create policy motions_admin_read on public.study_motions for select to authenticated using((select tkd_private.is_admin()));
create policy motions_admin_insert on public.study_motions for insert to authenticated with check((select tkd_private.is_admin()));
create policy motions_admin_update on public.study_motions for update to authenticated using((select tkd_private.is_admin())) with check((select tkd_private.is_admin()));
create policy motions_admin_delete on public.study_motions for delete to authenticated using((select tkd_private.is_admin()));
commit;