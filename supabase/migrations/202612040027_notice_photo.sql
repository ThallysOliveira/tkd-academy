begin;
alter table public.app_notices
 add column photo_jpeg text,
 add column has_photo boolean generated always as (photo_jpeg is not null) stored,
 add constraint app_notice_photo_jpeg check (
  photo_jpeg is null or case when length(photo_jpeg) between 8 and 819200 then
   substring(decode(photo_jpeg,'base64') from 1 for 3)=decode('ffd8ff','hex')
   and substring(decode(photo_jpeg,'base64') from octet_length(decode(photo_jpeg,'base64'))-1 for 2)=decode('ffd9','hex')
  else false end
 );
grant insert(photo_jpeg) on public.app_notices to authenticated;
commit;
