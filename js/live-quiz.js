function liveRosterOverview(state) {
  if(state.phase==='lobby') return '<p>'+state.roster.length+' na sala</p>';
  const paused=state.roster.filter(row=>row.review_pending).length;
  const canceled=state.roster.filter(row=>row.invalidated).length;
  const done=state.roster.filter(row=>!row.invalidated&&!row.review_pending&&
    (state.self_paced?row.progress>=state.total:row.submitted)).length;
  const waiting=state.roster.length-paused-canceled-done;
  return '<dl class="live-roster-overview">'+[
    [state.self_paced?'Concluíram':'Responderam',done],
    [state.self_paced?'Ainda respondendo':'Aguardando resposta',waiting],
    ['Em pausa',paused]
  ].map(([label,count])=>'<div><dt>'+label+'</dt><dd>'+count+'</dd></div>').join('')+'</dl>';
}

function individualResultRows(questions) {
  return questions.map((question,index)=>{
    const result=question.correct===true?'Correta':question.correct===false?'Incorreta':'Sem resposta';
    return '<section class="tile"><h3>Questão '+(index+1)+' · '+result+'</h3>'+
      '<p>'+esc(question.title)+'</p><p><strong>Sua resposta</strong> '+esc(question.response??'Não enviada')+'</p>'+
      '<p><strong>Resposta esperada</strong> '+esc(question.expected??'')+'</p></section>';
  }).join('');
}

function liveQuizFinalResult(state,host) {
  if(host) {
    const reports=state.host_reports||[];
    return '<h3>Resultado final</h3>'+(reports.length?'<button type="button" class="primary" data-host-report>Salvar relatório geral em PDF</button>'+reports.map(report=>{
      const score=report.questions.filter(question=>question.correct===true).length;
      if(report.invalidated) return '<p><strong>'+esc(report.nickname)+'</strong> · Tentativa cancelada</p>';
      return '<details class="tile"><summary>'+esc(report.nickname)+' · '+score+' de '+report.questions.length+' acertos</summary>'+
        individualResultRows(report.questions)+'</details>';
    }).join(''):'<p>Nenhum relatório disponível nesta sala.</p>');
  }
  const result=state.report;
  if(!result) return '<h3>Resultado final</h3><p>Resultado individual indisponível para esta sessão.</p>';
  const score=result.questions.filter(question=>question.correct===true).length;
  return '<h3>Resultado final</h3><p><strong>'+esc(result.nickname)+'</strong> · '+score+' de '+result.questions.length+' acertos</p>'+
    '<button type="button" class="primary" data-export-report>Salvar meu relatório em PDF</button>'+
    individualResultRows(result.questions);
}

function liveQuiz(focusCode=false) {
  const root=document.createElement('section');
  root.className='live-quiz';
  app.replaceChildren(root);
  root.innerHTML=`<div class="quiz-banner"><h2>Simulado em turma</h2></div>
    <div class="quiz-room-setup"><section class="quiz-panel"><h3>Entrar em uma sala</h3><form data-join>
      <label>Código da sala<input name="code" required maxlength="10" pattern="[A-Fa-f0-9]{10}" autocomplete="off"></label>
      <label>Apelido<input name="nickname" required maxlength="24" autocomplete="off"></label>
      <p>Durante a prova, trocar de aba, sair do app ou recarregar a página pausa sua tentativa até o instrutor decidir.</p><button class="primary">Entrar na sala</button>
    </form></section>
    <section class="quiz-panel" data-host></section></div><div data-room></div><p role="status"></p>`;
  const status=root.querySelector('[role=status]');
  const rpc=(op,args,keepalive=false)=>{
    const options={method:'POST',keepalive,body:JSON.stringify({op,args})};
    return tkdCloud.publicRest('rpc/study_live_quiz',options);
  };
  const hostPanel=root.querySelector('[data-host]');
  {
    hostPanel.innerHTML=`<h3>Criar uma sala</h3><form><label>Ritmo da atividade<select name="pace"><option value="guided">Questão por questão</option><option value="self">Cada aluno no seu ritmo</option></select></label><small>No ritmo individual, novos alunos podem entrar até o encerramento.</small><label>Montagem<select name="assembly"><option value="auto">Sortear perguntas</option><option value="manual">Escolher ou criar perguntas</option></select></label><label>Dificuldade<select name="level">${quizLevelOptions()}</select></label>
      ${quizThemePicker()}
      <label>Graduação<select name="gub"><option value="0">Todas</option>${belts.map((b,i)=>'<option value="'+(10-i)+'">'+(10-i)+'º Gub — '+esc(b)+'</option>').join('')}</select></label>
      <label>Formato<select name="format"><option value="obj">Só alternativas</option><option value="mix">Misto</option><option value="open">Só abertas</option></select></label><label data-auto-count>Quantidade<input name="count" type="number" min="1" max="20" value="10" required></label>
      <small>A graduação inclui a teoria geral.</small><p data-available role="status"></p><div data-builder hidden class="live-question-builder">
        <label>Buscar no banco<input type="search" data-bank-search placeholder="Digite parte da pergunta"></label>
        <div data-bank-list></div>
        <details><summary>Criar uma pergunta</summary>
          <label>Tipo<select data-custom-format><option value="open">Aberta</option><option value="obj">Alternativas</option></select></label>
          <label>Pergunta<textarea data-custom-title maxlength="500"></textarea></label>
          <label data-sample-label>Resposta esperada<textarea data-custom-sample maxlength="500"></textarea></label>
          <div data-custom-options hidden>
            ${['A','B','C','D'].map(letter=>'<label>Alternativa '+letter+'<input data-custom-choice maxlength="200"></label>').join('')}
            <label>Alternativa correta<select data-custom-correct>${['A','B','C','D'].map((letter,i)=>'<option value="'+i+'">'+letter+'</option>').join('')}</select></label>
          </div>
          <button type="button" data-add-custom>Adicionar pergunta</button>
        </details>
        <h4>Perguntas da sala</h4><ol data-selected></ol><p data-builder-message role="status"></p>
      </div><button type="submit" class="primary">Criar sala</button>
    </form>`;
    const form=hostPanel.querySelector('form');
    const button=form.querySelector('[type=submit]');
    let creating=false;
    const selected=[];
    const builder=form.querySelector('[data-builder]');
    const message=builder.querySelector('[data-builder-message]');
    const manual=()=>form.elements.assembly.value==='manual';
    const customFormat=builder.querySelector('[data-custom-format]');
    function packQuestion(x,format,index) {
      const open=format==='open'||(format==='mix'&&(index%2===0||!x.opts?.includes(x.a)));
      const base={title:x.q,explanation:x.e,page:x.p,level:quizLevels[quizDifficulty(x)].split(' — ')[0]};
      if(open) return {...base,format:'open',sample:x.a};
      const choices=shuffle(x.opts);
      return {...base,choices,correct:choices.indexOf(x.a)};
    }
    function renderSelected() {
      const list=builder.querySelector('[data-selected]');
      list.innerHTML=selected.map(({question},i)=>'<li>'+esc(question.title)+' <button type="button" data-remove="'+i+'">Remover</button></li>').join('');
      for(const control of list.querySelectorAll('[data-remove]')) control.onclick=()=>{
        selected.splice(Number(control.dataset.remove),1);
        updateAvailability();
      };
    }
    function addQuestion(question,key) {
      if(selected.length>=20) { message.textContent='A sala pode ter até 20 perguntas.'; return false; }
      if(selected.some(item=>item.key===key)) { message.textContent='Essa pergunta já foi adicionada.'; return false; }
      selected.push({question,key});
      message.textContent='Pergunta adicionada.';
      updateAvailability();
      return true;
    }
    customFormat.onchange=()=>{
      const open=customFormat.value==='open';
      builder.querySelector('[data-sample-label]').style.display=open?'':'none';
      builder.querySelector('[data-custom-options]').hidden=open;
    };
    builder.querySelector('[data-add-custom]').onclick=()=>{
      const title=builder.querySelector('[data-custom-title]'), sample=builder.querySelector('[data-custom-sample]');
      const inputs=[...builder.querySelectorAll('[data-custom-choice]')];
      const choices=inputs.map(input=>input.value.trim());
      const open=customFormat.value==='open';
      if(!title.value.trim() || (open?!sample.value.trim():choices.some(choice=>!choice)||new Set(choices).size!==4)) {
        message.textContent=open?'Informe a pergunta e a resposta esperada.':'Informe a pergunta e quatro alternativas diferentes.';
        return;
      }
      const base={title:title.value.trim()};
      const question=open?{...base,format:'open',sample:sample.value.trim()}:
        {...base,choices,correct:Number(builder.querySelector('[data-custom-correct]').value)};
      if(addQuestion(question,base.title.trim().toLowerCase())) {
        title.value=''; sample.value=''; inputs.forEach(input=>input.value='');
      }
    };
    builder.querySelector('[data-bank-search]').oninput=updateAvailability;
    function availableQuestions() {
      const values=new FormData(form);
      return quizPool({g:Number(values.get('gub')),subjects:selectedQuizThemes(form),
        topic:'grade-and-theory',mode:values.get('format'),level:values.get('level')})
        .filter(x=>values.get('format')!=='obj'||(Array.isArray(x.opts)&&x.opts.includes(x.a)));
    }
    function updateAvailability() {
      const available=availableQuestions();
      const isManual=manual();
      builder.hidden=!isManual;
      form.querySelector('[data-auto-count]').style.display=isManual?'none':'';
      form.elements.count.disabled=isManual;
      if(isManual) {
        const search=normalizeStudy(builder.querySelector('[data-bank-search]').value.trim());
        const results=available.filter(x=>normalizeStudy(x.q).includes(search)&&!selected.some(item=>item.key===x.q.trim().toLowerCase()));
        const visible=results.slice(0,12);
        const list=builder.querySelector('[data-bank-list]');
        list.innerHTML='<p>'+results.length+' encontradas'+(results.length>12?' · refine a busca para ver outras':'')+'</p>'+
          visible.map((x,i)=>'<p>'+esc(x.q)+' <button type="button" data-add-bank="'+i+'">Adicionar</button></p>').join('');
        for(const control of list.querySelectorAll('[data-add-bank]')) control.onclick=()=>{
          const x=visible[Number(control.dataset.addBank)];
          addQuestion(packQuestion(x,form.elements.format.value,selected.length),x.q.trim().toLowerCase());
        };
        renderSelected();
        button.disabled=creating||!selected.length;
        form.querySelector('[data-available]').textContent=selected.length+' de 20 perguntas adicionadas.';
        return;
      }
      const count=available.length;
      button.disabled=creating||!count;
      form.querySelector('[data-available]').textContent=count
        ? count+' questões disponíveis.'
        : 'Sem questões neste formato e nesta combinação. Selecione Todos os níveis ou Todas as graduações.';
    }
    form.addEventListener('change',updateAvailability);
    updateAvailability();
    form.onsubmit=async event=>{
      event.preventDefault();
      if(creating) return;
      creating=true;
      updateAvailability();
      try {
        const questions=manual()?selected.map(item=>item.question):
          shuffle(availableQuestions()).slice(0,Number(form.elements.count.value))
            .map((x,i)=>packQuestion(x,form.elements.format.value,i));
        if(!questions.length) throw Error('Nenhuma questão para esta seleção.');
        const result=await rpc('create',{questions,mode:form.elements.pace.value});
        connect(result.code,result.host_token,true);
      } catch(error) { status.textContent=error.message; }
      finally { creating=false; updateAvailability(); }
    };
  }
  const join=root.querySelector('[data-join]');
  if(focusCode) join.elements.code.focus({preventScroll:false});
  const lastRoomKey='tkda-live-last-room';
  let joining=false;

  async function resumeAttempt(code) {
    const resumeToken=sessionStorage.getItem('tkda-live-participant:'+code);
    if(!resumeToken) return false;
    const pendingKey='tkda-live-exit:'+code;
    if(sessionStorage.getItem(pendingKey)===resumeToken) {
      await rpc('invalidate',{code,token:resumeToken});
      sessionStorage.removeItem(pendingKey);
    }
    const state=await rpc('state',{code,token:resumeToken});
    if(root.isConnected) connect(code,resumeToken,false,state);
    return true;
  }

  const savedRoom=sessionStorage.getItem(lastRoomKey);
  if(savedRoom && sessionStorage.getItem('tkda-live-participant:'+savedRoom)) {
    const resume=document.createElement('button');
    resume.type='button';
    resume.textContent='Voltar à minha tentativa';
    resume.onclick=async()=>{
      if(joining) return;
      joining=true;
      resume.disabled=true;
      try { await resumeAttempt(savedRoom); }
      catch(error) { status.textContent=error.message; }
      finally { joining=false; resume.disabled=false; }
    };
    join.before(resume);
  }

  join.onsubmit=async event=>{
    event.preventDefault();
    if(joining) return;
    joining=true;
    const values=new FormData(join),code=values.get('code').toUpperCase(),button=join.querySelector('button');
    button.disabled=true;
    try {
      if(await resumeAttempt(code)) return;
      let deviceKey=localStorage.getItem('tkda-live-device');
      if(!deviceKey) {
        deviceKey=crypto.randomUUID();
        localStorage.setItem('tkda-live-device',deviceKey);
      }
      const result=await rpc('join',{code,nickname:values.get('nickname'),device_key:deviceKey});
      sessionStorage.setItem('tkda-live-participant:'+code,result.token);
      sessionStorage.setItem(lastRoomKey,code);
      if(root.isConnected) connect(code,result.token,false);
    } catch(error) { status.textContent=error.message; }
    finally { joining=false; button.disabled=false; }
  };

  function connect(code,token,host,initialState) {
    root.dataset.roomRole=host?'host':'student';
    join.hidden=true;
    hostPanel.closest('.quiz-room-setup').hidden=true;
    const room=root.querySelector('[data-room]');
    room.innerHTML=`<p class="quiz-room-code">Código da sala <strong>${esc(code)}</strong></p><div data-state></div>`;
    const view=room.querySelector('[data-state]');
    function exportReport(reports,group=false) {
      const report=window.open('','_blank');
      if(!report) {
        status.textContent='Permita a abertura de uma nova janela para salvar o PDF.';
        return;
      }
      report.opener=null;
      const results=reports.map(({nickname,questions,invalidated})=>{
        const score=questions.filter(question=>question.correct===true).length;
        return {nickname,questions,invalidated,score,percent:Math.round(100*score/questions.length)};
      });
      const title=group?'Relatório geral da turma':'Relatório individual do simulado';
      const total=results[0]?.questions.length||0;
      const valid=results.filter(result=>!result.invalidated);
      const average=Math.round(100*valid.reduce((sum,result)=>sum+result.score,0)/(valid.length*total)||0);
      const summary=group?`<section class="overview"><h2>Resumo da turma</h2>
        <p><strong>${results.length}</strong> participantes <span>·</span> <strong>${average}%</strong> de aproveitamento médio</p>
        <table><thead><tr><th>Participante</th><th>Acertos</th><th>Aproveitamento</th></tr></thead>
        <tbody>${results.map(result=>'<tr><th scope="row">'+esc(result.nickname)+'</th>'+(result.invalidated?'<td colspan="2">Tentativa cancelada</td>':'<td>'+result.score+' / '+total+'</td><td>'+result.percent+'%</td>')+'</tr>').join('')}</tbody></table></section>`:'';
      const detail=valid.map(result=>`<section class="participant">
        <header><h2>${esc(result.nickname)}</h2><p>${result.score} de ${result.questions.length} acertos · ${result.percent}%</p></header>
        ${individualResultRows(result.questions)}
      </section>`).join('');
      report.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Sala ${esc(code)}</title>
        <style>
          @page { size:A4; margin:15mm; }
          * { box-sizing:border-box; }
          body { max-width:800px; margin:24px auto; padding:0 16px; font:14px/1.5 system-ui,sans-serif; color:#14243b; overflow-wrap:anywhere; }
          .banner { border-top:6px solid #087653; border-bottom:1px solid #cbd5e1; padding:14px 0; }
          .brand { font-size:12px; font-weight:800; letter-spacing:.12em; color:#086249; }
          h1 { font-size:28px; line-height:1.15; margin:6px 0; }
          h2 { font-size:20px; margin:0 0 4px; }
          h3 { font-size:14px; margin:0 0 6px; }
          p { margin:4px 0; }
          .overview,.participant { margin-top:24px; }
          .participant header { border-bottom:2px solid #087653; padding-bottom:8px; break-after:avoid; }
          .tile { border:1px solid #d7e0e7; border-radius:8px; margin-top:10px; padding:10px 12px; break-inside:avoid; }
          table { width:100%; border-collapse:collapse; margin-top:10px; }
          th,td { border-bottom:1px solid #d7e0e7; padding:8px 5px; text-align:left; }
          tr { break-inside:avoid; }
          button { margin:16px 0; padding:10px 14px; font:inherit; }
          @media print { body { margin:0; padding:0; } button { display:none; } .overview + .participant { break-before:page; } }
        </style></head><body>
        <header class="banner"><div class="brand">TKD ACADEMY</div><h1>${title}</h1><p>Sala ${esc(code)} · ${total} questões</p></header>
        <button type="button" id="save-report">Imprimir ou salvar como PDF</button>
        ${summary}${detail}</body></html>`);
      report.document.close();
      report.document.getElementById('save-report').onclick=()=>report.print();
      report.focus();
      report.print();
    }
    let busy=false,last='', audioStep='';
    let activeAttempt=false,exitDetected=false,sendingExit=false;
    const pendingKey='tkda-live-exit:'+code;
    async function sendExit() {
      if(sendingExit||!exitDetected) return;
      sendingExit=true;
      try {
        await rpc('invalidate',{code,token},true);
        try { sessionStorage.removeItem(pendingKey); } catch {}
        exitDetected=false;
        if(!root.isConnected) stopWatching();
      } catch { /* Retry on the next poll or when connectivity returns. */ }
      finally { sendingExit=false; }
    }
    function leaveAttempt() {
      if(!activeAttempt||exitDetected) return;
      exitDetected=true;
      activeAttempt=false;
      last='';
      try { sessionStorage.setItem(pendingKey,token); } catch {}
      view.innerHTML='<h3>Tentativa em pausa</h3><p class="live-answer-status" role="status">Aguarde a decisão do instrutor.</p>';
      sendExit();
    }
    function visibilityChanged() {
      if(document.hidden) leaveAttempt();
      else sendExit();
    }
    const observer=new MutationObserver(()=>{
      if(!root.isConnected) {
        leaveAttempt();
        if(!exitDetected) stopWatching();
      }
    });
    function stopWatching() {
      activeAttempt=false;
      observer.disconnect();
      document.removeEventListener('visibilitychange',visibilityChanged);
      window.removeEventListener('pagehide',leaveAttempt);
      window.removeEventListener('online',sendExit);
    }
    if(!host) {
      observer.observe(app,{childList:true});
      document.addEventListener('visibilitychange',visibilityChanged);
      window.addEventListener('pagehide',leaveAttempt);
      window.addEventListener('online',sendExit);
    }
    function draw(state) {
      root.dataset.phase=state.phase;
      if(exitDetected) return;
      if(!host) {
        activeAttempt=['question','reveal'].includes(state.phase)&&!(state.self_paced&&state.step>=state.total);
        if(state.invalidated) {
          view.innerHTML='<h3>Tentativa cancelada</h3><p>A saída da tela foi registrada durante a prova.</p>';
          stopWatching();
          return;
        }
        if(state.review_pending) {
          activeAttempt=false;
          if(last!=='paused') view.innerHTML='<h3>Tentativa em pausa</h3><p>Aguarde a decisão do instrutor.</p>';
          last='paused';
          return;
        }
        if(state.phase==='finished') stopWatching();
        if(activeAttempt&&document.hidden) { leaveAttempt(); return; }
      }
      const fingerprint=JSON.stringify(state);
      if(fingerprint===last) return;
      last=fingerprint;
      const question=state.question;
      const labels={lobby:'Iniciar simulado',question:state.self_paced?'Encerrar atividade':'Mostrar gabarito',reveal:state.step+1===state.total?'Encerrar simulado':'Próxima questão'};
      const stage=state.step+':'+state.phase;
      const sameQuestion=audioStep===stage;
      const previousAudio=sameQuestion?view.querySelector('.quiz-audio'):null;
      const draft=sameQuestion?view.querySelector('textarea')?.value:'';
      audioStep=stage;
      const pending=state.responses?.some(response=>response.graded===null);
      view.innerHTML=`<p>${state.players} participantes${state.phase==='question'&&!state.self_paced?' · '+state.answered+' respostas':''}</p>
        ${state.phase==='lobby'?'<p>Aguardando o início.</p>':''}
        ${state.self_paced&&state.phase==='question'&&!question?`<p>${host?'A turma pode responder no próprio ritmo.':'Você respondeu a todas as perguntas. Aguarde o encerramento para ver seu resultado.'}</p>`:''}
        ${state.phase==='finished'?liveQuizFinalResult(state,host):''}
        ${question?`<p class="tag">Questão ${state.step+1} de ${state.total}${question.level ? " · "+esc(question.level) : ""}</p><progress class="live-progress" aria-label="Progresso da atividade" max="${state.total}" value="${state.step+1}"></progress><h3 data-live-question>${esc(question.title)}</h3>
          ${state.phase==='question'&&!host&&!(state.submitted ?? state.choice!==null)&&question.format!=='open'?question.choices.map((choice,i)=>'<button class="option" data-answer="'+i+'">'+'<span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(choice)+'</span></button>').join(''):''}
          ${state.phase==='question'&&!host&&(state.submitted ?? state.choice!==null)?'<p class="live-answer-status" role="status">Resposta salva. Aguarde o gabarito.</p>':''}
          ${state.phase==='question'&&!host&&!state.submitted&&question.format==='open'?'<form data-written><label>Sua resposta<textarea name="written" required maxlength="1000" aria-label="Sua resposta"></textarea></label><button class="primary">Enviar resposta</button></form>':''}
          ${state.phase==='reveal'?'<p><strong>Resposta correta</strong> '+esc((question.sample||question.choices?.[question.correct]))+'</p><p>'+esc(question.explanation||'')+'</p>'+(question.page?'<small>Apostila, página '+esc(question.page)+'</small>':''):''}`:''}
        ${host&&state.roster?`<section class="tile live-roster"><h3>Acompanhamento da turma</h3>
          ${liveRosterOverview(state)}
          ${state.roster.length?'<ul class="live-roster-list">'+[...state.roster].sort((a,b)=>Number(!!b.review_pending)-Number(!!a.review_pending)).map(row=>{
            const label=row.invalidated?'Tentativa cancelada':row.review_pending?'Aguardando decisão':state.phase==='lobby'?'Na sala':state.self_paced?row.progress+' de '+state.total+' respondidas':row.submitted?'Já respondeu':'Aguardando resposta';
            const answer=row.choice==null?null:question?.choices?.[row.choice];
            return '<li><strong class="live-name">'+esc(row.nickname)+'</strong> · '+label+
              (answer!=null?'<div>Alternativa '+String.fromCharCode(65+row.choice)+' — '+esc(answer)+'</div>':'')+
              (row.written&&state.phase==='reveal'?'<div>'+esc(row.written)+'</div>':'')+review+'</li>';
          }).join('')+'</ul>':'<p>Aguardando participantes.</p>'}
        </section>`:''}
        ${state.responses?.length?'<h3>Avaliar respostas</h3>'+state.responses.map((row,i)=>'<section class="tile"><strong class="live-name">'+esc(row.nickname)+'</strong>'+(state.self_paced?'<p>Questão '+(row.step+1)+' · '+esc(row.title)+'</p><p>Resposta esperada · '+esc(row.expected||'')+'</p>':'')+'<p>'+esc(row.written)+'</p><p>'+(row.graded===null?'Aguardando avaliação':row.graded?'Correta':'Incorreta')+'</p><div class="actions"><button data-grade="'+i+'" data-correct="true">Marcar correta</button><button data-grade="'+i+'" data-correct="false">Marcar incorreta</button></div></section>').join(''):''}
        ${host&&labels[state.phase]?'<button class="primary" data-advance'+(pending?' disabled':'')+'>'+labels[state.phase]+'</button>':''}`;
      const title=view.querySelector('[data-live-question]');
      if(title) {
        if(!sameQuestion) setQuizAudioQuestion(title);
        else activeQuizQuestion=title;
        title.after(previousAudio||(
          state.phase==='reveal'
            ? quizAudio(question.title+'. Resposta correta: '+(question.sample||question.choices?.[question.correct])+'. '+(question.explanation||''))
            : quizAudio(question.title,question.choices||[])
        ));
      }
      for(const button of view.querySelectorAll('[data-answer]')) {
        button.onclick=()=>refresh('answer',{step:state.step,choice:Number(button.dataset.answer)});
      }
      const written=view.querySelector('[data-written]');
      if(written) {
        written.elements.written.value=draft||'';
        written.onsubmit=event=>{
          event.preventDefault();
          refresh('answer',{step:state.step,written:written.elements.written.value});
        };
      }
      for(const button of view.querySelectorAll('[data-grade]')) {
        button.onclick=()=>refresh('grade',{step:state.responses[+button.dataset.grade].step??state.step,player:state.responses[+button.dataset.grade].player,correct:button.dataset.correct==='true'});
      }
      for(const button of view.querySelectorAll('[data-review-attempt]')) {
        button.onclick=()=>{
          const accept=button.dataset.accept==='true';
          if(!accept&&!confirm('Recusar a retomada e encerrar esta tentativa?')) return;
          refresh('review_exit',{review_id:button.dataset.reviewAttempt,accept});
        };
      }
      const report=view.querySelector('[data-export-report]');
      if(report) report.onclick=()=>exportReport([state.report]);
      const groupReport=view.querySelector('[data-host-report]');
      if(groupReport) groupReport.onclick=()=>exportReport(state.host_reports,true);
      const advance=view.querySelector('[data-advance]');
      if(advance) advance.onclick=()=>{
        if(state.self_paced&&state.phase==='question'&&!confirm('Encerrar a atividade agora? As questões não respondidas ficarão em branco.')) return;
        refresh('advance',{step:state.step,phase:state.phase});
      };
    }
    async function refresh(op='state',extra={}) {
      if(busy||exitDetected||!root.isConnected) return;
      busy=true;
      try {
        draw(await rpc(op,{code,...(host?{host_token:token}:{token}),...extra}));
        status.textContent='';
      } catch(error) { status.textContent=error.message; }
      finally { busy=false; }
    }
    async function poll() {
      if(!root.isConnected) return;
      if(exitDetected) await sendExit();
      else await refresh();
      setTimeout(poll,2000);
    }
    if(initialState) { draw(initialState); setTimeout(poll,2000); }
    else poll();
  }
}
