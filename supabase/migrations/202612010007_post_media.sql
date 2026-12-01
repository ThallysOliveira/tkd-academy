begin;
alter table public.study_posts add column image_url text check(image_url is null or (char_length(image_url)<=2048 and image_url ~ '^https://[^[:space:]]+$')),add column youtube_id text check(youtube_id is null or youtube_id ~ '^[A-Za-z0-9_-]{11}$'),add column resource_url text check(resource_url is null or (char_length(resource_url)<=2048 and resource_url ~ '^https://[^[:space:]]+$'));
grant select(image_url,youtube_id,resource_url) on public.study_posts to anon,authenticated;
grant insert(image_url,youtube_id,resource_url),update(image_url,youtube_id,resource_url) on public.study_posts to authenticated;
commit;