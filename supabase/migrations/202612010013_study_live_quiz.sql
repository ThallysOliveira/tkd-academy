begin;
create table tkd_private.live_quiz_rooms (
 code text primary key default upper(left(replace(gen_random_uuid()::text,'-',''),10)),
 host uuid not null references auth.users(id) on delete cascade,
 questions jsonb not null,
 step integer not null default -1,
 phase text not null default 'lobby',
 expires_at timestamptz not null default now()+interval '3 hours'
);
create table tkd_private.live_quiz_players (
 room text references tkd_private.live_quiz_rooms(code) on delete cascade,
 token uuid not null default gen_random_uuid(),
 nickname text not null,
 primary key(room,token)
);
create table tkd_private.live_quiz_answers (
 room text not null, player uuid not null, step integer not null, choice integer not null,
 primary key(room,player,step),
 foreign key(room,player) references tkd_private.live_quiz_players(room,token) on delete cascade
);
alter table tkd_private.live_quiz_rooms enable row level security;
alter table tkd_private.live_quiz_players enable row level security;
alter table tkd_private.live_quiz_answers enable row level security;

create function public.study_live_quiz(op text, args jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 r tkd_private.live_quiz_rooms;
 participant uuid;
 q jsonb;
 is_host boolean;
begin
 if op='create' then
  if not exists(select 1 from public.staff_roles where user_id=auth.uid()) then
   raise exception 'A criação de salas é reservada à equipe.';
  end if;
  if jsonb_typeof(args->'questions') is distinct from 'array' or
     jsonb_array_length(args->'questions') not between 1 and 20 or octet_length(args::text)>100000 then
   raise exception 'Selecione entre 1 e 20 questões.';
  end if;
  delete from tkd_private.live_quiz_rooms where expires_at<now();
  insert into tkd_private.live_quiz_rooms(host,questions) values(auth.uid(),args->'questions') returning * into r;
  return jsonb_build_object('code',r.code);
 end if;

 select * into r from tkd_private.live_quiz_rooms where code=upper(args->>'code') and expires_at>now() for update;
 if not found then raise exception 'Sala indisponível ou expirada.'; end if;
 is_host := coalesce(r.host=auth.uid(),false);
 if op='join' then
  if r.phase<>'lobby' then raise exception 'O simulado já começou.'; end if;
  if char_length(trim(coalesce(args->>'nickname',''))) not between 1 and 24 then raise exception 'Informe um apelido de até 24 caracteres.'; end if;
  if (select count(*) from tkd_private.live_quiz_players where room=r.code)>=50 then raise exception 'A sala está cheia.'; end if;
  insert into tkd_private.live_quiz_players(room,nickname) values(r.code,trim(args->>'nickname')) returning token into participant;
  return jsonb_build_object('token',participant);
 end if;
 if not is_host then
  select token into participant from tkd_private.live_quiz_players where room=r.code and token::text=args->>'token';
  if not found then raise exception 'Participante não encontrado.'; end if;
 end if;

 q:=r.questions->r.step;
 if op='answer' then
  if participant is null or r.phase<>'question' or r.step is distinct from (args->>'step')::integer or
     coalesce((args->>'choice')::integer,-1) not between 0 and jsonb_array_length(q->'choices')-1 then
   raise exception 'Esta resposta não pode ser registrada.';
  end if;
  insert into tkd_private.live_quiz_answers(room,player,step,choice)
  values(r.code,participant,r.step,(args->>'choice')::integer) on conflict do nothing;
 elsif op='advance' and is_host then
  if r.phase is distinct from args->>'phase' or r.step is distinct from (args->>'step')::integer then
   raise exception 'A etapa da sala mudou.';
  end if;
  update tkd_private.live_quiz_rooms set
   phase=case when phase='question' then 'reveal'
              when step+1>=jsonb_array_length(questions) then 'finished' else 'question' end,
   step=step+case when phase in ('lobby','reveal') and step+1<jsonb_array_length(questions) then 1 else 0 end
  where code=r.code and phase<>'finished' returning * into r;
  if not found then raise exception 'O simulado já terminou.'; end if;
 elsif op<>'state' then raise exception 'Operação indisponível.';
 end if;
 q:=case when r.step>=0 then r.questions->r.step end;
 return jsonb_build_object(
  'phase',r.phase,'step',r.step,'total',jsonb_array_length(r.questions),
  'question',case when r.phase='question' then q-'correct'-'explanation'-'page' when r.phase='reveal' then q end,
  'players',(select count(*) from tkd_private.live_quiz_players where room=r.code),
  'answered',(select count(*) from tkd_private.live_quiz_answers where room=r.code and step=r.step),
  'choice',(select choice from tkd_private.live_quiz_answers where room=r.code and step=r.step and live_quiz_answers.player=participant),
  'ranking',case when r.phase in ('reveal','finished') then (
   select jsonb_agg(to_jsonb(scores) order by score desc,nickname) from (
    select p.nickname, count(a.choice) filter(where a.choice=(r.questions->a.step->>'correct')::integer) score
    from tkd_private.live_quiz_players p left join tkd_private.live_quiz_answers a on a.room=p.room and a.player=p.token
    where p.room=r.code group by p.token,p.nickname
   ) scores
  ) end
 );
end;
$$;
revoke all on function public.study_live_quiz(text,jsonb) from public,anon,authenticated;
grant execute on function public.study_live_quiz(text,jsonb) to anon,authenticated;
commit;