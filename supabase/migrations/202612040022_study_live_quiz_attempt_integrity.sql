begin;
alter table tkd_private.live_quiz_players add column invalidated boolean not null default false, add column device_key uuid, add column review_pending boolean not null default false, add column review_id uuid not null default gen_random_uuid();
create or replace function public.study_live_quiz(op text, args jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 r tkd_private.live_quiz_rooms;
 participant uuid;
 attempt_invalid boolean;
 attempt_pending boolean;
 q jsonb;
 is_host boolean;
 grading_step integer;
 final_reports jsonb;
begin
 if op='create' then
  if jsonb_typeof(args->'questions') is distinct from 'array' or
     jsonb_array_length(args->'questions') not between 1 and 20 or octet_length(args::text)>100000 then
   raise exception 'Selecione entre 1 e 20 questões.';
  end if;
  delete from tkd_private.live_quiz_rooms where expires_at<now();
  insert into tkd_private.live_quiz_rooms(host,host_token,questions,self_paced) values(auth.uid(),gen_random_uuid(),args->'questions',coalesce(args->>'mode'='self',false)) returning * into r;
  return jsonb_build_object('code',r.code,'host_token',r.host_token);
 end if;

 select * into r from tkd_private.live_quiz_rooms where code=upper(args->>'code') and expires_at>now() for update;
 if not found then raise exception 'Sala indisponível ou expirada.'; end if;
 is_host := coalesce(r.host_token::text=args->>'host_token',false) or (r.host_token is null and coalesce(r.host=auth.uid(),false));
 if op='join' then
  if r.phase<>'lobby' and not (r.self_paced and r.phase='question') then raise exception 'Esta sala não está aceitando novos participantes.'; end if;
  if char_length(trim(coalesce(args->>'nickname',''))) not between 1 and 24 then raise exception 'Informe um apelido de até 24 caracteres.'; end if;
  if (select count(*) from tkd_private.live_quiz_players where room=r.code)>=50 then raise exception 'A sala está cheia.'; end if;
  if exists(select 1 from tkd_private.live_quiz_players where room=r.code and
    (lower(nickname)=lower(trim(args->>'nickname')) or device_key::text=args->>'device_key')) then
   raise exception 'Já existe uma tentativa nesta sala com este apelido ou navegador.';
  end if;
  insert into tkd_private.live_quiz_players(room,nickname,device_key) values(r.code,trim(args->>'nickname'),(args->>'device_key')::uuid) returning token into participant;
  return jsonb_build_object('token',participant);
 end if;
 if not is_host then
  select token,invalidated,review_pending into participant,attempt_invalid,attempt_pending from tkd_private.live_quiz_players where room=r.code and token::text=args->>'token';
  if not found then raise exception 'Participante não encontrado.'; end if;
 end if;

 if r.self_paced and r.phase='question' and participant is not null then
  select count(*) into r.step from tkd_private.live_quiz_answers where room=r.code and player=participant;
 end if;
 q:=r.questions->r.step;
 if op='invalidate' and participant is not null then
  if not attempt_invalid and r.phase in ('question','reveal') and not (r.self_paced and r.step>=jsonb_array_length(r.questions)) then
   update tkd_private.live_quiz_players set review_pending=true where room=r.code and token=participant;
   attempt_pending:=true;
  end if;
 elsif op='review_exit' and is_host then
  if r.phase not in ('question','reveal') or jsonb_typeof(args->'accept') is distinct from 'boolean' then
   raise exception 'Não é possível revisar esta tentativa.';
  end if;
  update tkd_private.live_quiz_players
   set review_pending=false, invalidated=not (args->>'accept')::boolean
   where room=r.code and review_id::text=args->>'review_id' and review_pending;
  if not found then raise exception 'Esta solicitação já foi resolvida.'; end if;
 elsif op='answer' then
  if participant is null or attempt_invalid or attempt_pending or r.phase<>'question' or q is null or r.step is distinct from (args->>'step')::integer then
   raise exception 'Esta resposta não pode ser registrada.';
  end if;
  if q->>'format'='open' then
   if char_length(trim(coalesce(args->>'written',''))) not between 1 and 1000 then raise exception 'Escreva até 1000 caracteres.'; end if;
   insert into tkd_private.live_quiz_answers(room,player,step,written) values(r.code,participant,r.step,trim(args->>'written')) on conflict do nothing;
  else
   if coalesce((args->>'choice')::integer,-1) not between 0 and jsonb_array_length(q->'choices')-1 then raise exception 'Alternativa inválida.'; end if;
   insert into tkd_private.live_quiz_answers(room,player,step,choice) values(r.code,participant,r.step,(args->>'choice')::integer) on conflict do nothing;
  end if;
  if r.self_paced then r.step:=r.step+1; end if;
 elsif op='grade' and is_host then
  grading_step:=(args->>'step')::integer;
  if r.phase<>'question' or (not r.self_paced and r.step is distinct from grading_step) or jsonb_typeof(args->'correct') is distinct from 'boolean' then raise exception 'Avaliação indisponível.'; end if;
  update tkd_private.live_quiz_answers set graded=(args->>'correct')::boolean where room=r.code and step=grading_step and player::text=args->>'player' and written is not null;
  if not found then raise exception 'Resposta não encontrada.'; end if;
 elsif op='advance' and is_host then
  if r.phase is distinct from args->>'phase' or r.step is distinct from (args->>'step')::integer then
   raise exception 'A etapa da sala mudou.';
  end if;
  if ((r.self_paced and r.phase='question') or (r.phase='reveal' and r.step+1>=jsonb_array_length(r.questions)))
     and exists(select 1 from tkd_private.live_quiz_players where room=r.code and review_pending) then
   raise exception 'Decida sobre as tentativas em pausa antes de encerrar.';
  end if;
  if r.phase='question' and exists(select 1 from tkd_private.live_quiz_answers where room=r.code and (r.self_paced or step=r.step) and written is not null and graded is null and exists(select 1 from tkd_private.live_quiz_players p where p.room=r.code and p.token=player and not p.invalidated)) then raise exception 'Avalie todas as respostas recebidas antes de avançar.'; end if;
  update tkd_private.live_quiz_rooms set
   phase=case when self_paced and phase='question' then 'finished'
              when phase='question' then 'reveal'
              when step+1>=jsonb_array_length(questions) then 'finished' else 'question' end,
   step=step+case when phase in ('lobby','reveal') and step+1<jsonb_array_length(questions) then 1 else 0 end
  where code=r.code and phase<>'finished' returning * into r;
  if not found then raise exception 'O simulado já terminou.'; end if;
 elsif op<>'state' then raise exception 'Operação indisponível.';
 end if;
 q:=case when r.step>=0 then r.questions->r.step end;
 if r.phase='finished' then
  select coalesce(jsonb_agg(jsonb_build_object('nickname',p.nickname,'invalidated',p.invalidated,'questions',(
     select jsonb_agg(jsonb_build_object(
      'title',item.question->>'title',
      'response',coalesce(a.written,item.question->'choices'->>a.choice),
      'expected',coalesce(item.question->>'sample',item.question->'choices'->>((item.question->>'correct')::integer)),
      'correct',case when a.player is null then null
                     when a.written is not null then a.graded
                     else a.choice=(item.question->>'correct')::integer end
     ) order by item.ordinal)
     from jsonb_array_elements(r.questions) with ordinality as item(question,ordinal)
     left join tkd_private.live_quiz_answers a
       on a.room=r.code and a.player=p.token and a.step=item.ordinal-1
   )) order by p.nickname,p.token),'[]'::jsonb)
   into final_reports from tkd_private.live_quiz_players p where p.room=r.code and (is_host or (p.token=participant and not p.invalidated));
 end if;
 return jsonb_build_object(
  'phase',r.phase,'invalidated',coalesce(attempt_invalid,false),'review_pending',coalesce(attempt_pending,false),'self_paced',r.self_paced,'step',r.step,'total',jsonb_array_length(r.questions),
  'question',case when r.phase='question' then q-'correct'-'sample'-'explanation'-'page' when r.phase='reveal' then q end,
  'players',(select count(*) from tkd_private.live_quiz_players where room=r.code),
  'answered',(select count(*) from tkd_private.live_quiz_answers where room=r.code and step=r.step),
  'choice',(select choice from tkd_private.live_quiz_answers where room=r.code and step=r.step and live_quiz_answers.player=participant),
  'submitted',exists(select 1 from tkd_private.live_quiz_answers where room=r.code and step=r.step and player=participant),
  'roster',case when is_host and r.phase in ('lobby','question','reveal') then (
   select case when r.self_paced then (
    select coalesce(jsonb_agg(jsonb_build_object('nickname',p.nickname,'invalidated',p.invalidated,'review_pending',p.review_pending,'review_id',p.review_id,'progress',
      (select count(*) from tkd_private.live_quiz_answers a where a.room=p.room and a.player=p.token)
    ) order by p.nickname,p.token),'[]'::jsonb)
    from tkd_private.live_quiz_players p where p.room=r.code
   ) else (
   select coalesce(jsonb_agg(jsonb_build_object(
    'nickname',p.nickname,'invalidated',p.invalidated,'review_pending',p.review_pending,'review_id',p.review_id,'submitted',a.player is not null,'choice',a.choice,'written',a.written
   ) order by a.player is null,p.nickname,p.token),'[]'::jsonb)
   from tkd_private.live_quiz_players p
   left join tkd_private.live_quiz_answers a on a.room=p.room and a.player=p.token and a.step=r.step
   where p.room=r.code
   ) end
  ) end,
  'responses',case when is_host and r.phase='question' and (r.self_paced or q->>'format'='open') then (
    select jsonb_agg(jsonb_build_object('player',a.player,'nickname',p.nickname,'written',a.written,'graded',a.graded,'step',a.step,'title',r.questions->a.step->>'title','expected',r.questions->a.step->>'sample') order by a.step,p.nickname,a.player)
    from tkd_private.live_quiz_answers a join tkd_private.live_quiz_players p on p.room=a.room and p.token=a.player
    where a.room=r.code and not p.invalidated and a.written is not null and (r.self_paced or a.step=r.step)
  ) end,
  'report',case when not is_host then final_reports->0 end,
  'host_reports',case when is_host then final_reports end
 );
end;
$$;
revoke all on function public.study_live_quiz(text,jsonb) from public,anon,authenticated;
grant execute on function public.study_live_quiz(text,jsonb) to anon,authenticated;
commit;