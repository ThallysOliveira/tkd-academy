function details(x){return `<p>${esc(x.e)}</p><small>${x.p?"Apostila, página "+x.p:"Conteúdo complementar externo"}</small>${(x.refs||[]).length?`<p><strong>Para aprofundar</strong><br>${x.refs.map(r=>`<a href="${sources[r]}" target="_blank" rel="noopener noreferrer">${esc(r)}</a>`).join(" · ")}</p>`:""}` }
const app=document.querySelector('#app');let deck=[],i=0,score=0,selected=null,locked=false,answered=false,finished=false,quizOwner=null,review=[],settings={};const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const belts=["Branca", "Cinza", "Amarela", "Laranja", "Verde", "Verde escuro", "Azul", "Azul escuro", "Vermelha", "Vermelha/preta"];const studyThemes={"História":["História"],"Comandos e saudações":["Comandos"],"Direções e alturas":["Bang Hyang"],"Contagem":["Contagem","Contagem sino-coreana"],"Bases e posições":["Sogui"],"Chutes":["Tchagui"],"Defesas":["Maki"],"Ataques e socos":["Jirugui","Tchigui"],"Partes do corpo":["Son","Jumok","Pal","Dari","Bal"],"Técnicas fundamentais":["Kibon Donjak"],"Kyorugui":["Kyorugui","Regras e curiosidades"],"Filosofia e juramento":["Filosofia","Juramento"],"Faixas e graduações":["Graduações","Faixa Pretas"],"Poomsae":[],"Programa de graduação":[]};function subjectMatch(x,t){if(!t)return true;if(t==="Poomsae")return !!x.g&&/teguk|poomsae/i.test(x.q);if(t==="Programa de graduação")return !!x.g;return (studyThemes[t]||[t]).includes(x.t)}function scopeMatch(x,g,scope){if(!g)return true;return scope==="grade-and-theory"?(!x.g||x.g===g):scope==="specific"?x.g===g:scope==="general"?!x.g:scope==="previous"?x.g>g:!x.g||x.g>=g}

const quizLevels={easy:'Fácil — fundamentos',medium:'Médio — revisão',hard:'Difícil — avançado'};
function quizDifficulty(x) {
  if (/poomsae|t[ae]e?g[eu][eu]?k|palgu[ae]/i.test([x.q,x.t,x.a].join(' '))) return 'hard';
  if (x.g && x.g<=3) return 'hard';
  return !x.g && /^(História|Comandos|Contagem.*|Filosofia|Juramento|Graduações)$/.test(x.t) ? 'easy' : 'medium';
}
function quizLevelOptions() {
  return '<option value="">Todos os níveis</option>'+Object.entries(quizLevels).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('');
}

function quizAudio(text, choices=[]) {
  const controls=document.createElement('div');
  controls.className='quiz-audio';
  controls.innerHTML='<button type="button" data-listen>🔊 Ouvir</button><button type="button" data-stop>Parar áudio</button><small role="status"></small>';
  const status=controls.querySelector('small');
  controls.querySelector('[data-listen]').onclick=()=>{
    if(!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      status.textContent='A leitura em voz alta não está disponível neste navegador.';
      return;
    }
    const speech=new SpeechSynthesisUtterance([text,...choices.map((answer,index)=>'Alternativa '+String.fromCharCode(65+index)+': '+answer)].join('. '));
    speech.lang='pt-BR';
    speech.rate=0.9;
    const voices=speechSynthesis.getVoices();
    speech.voice=voices.find(v=>/^pt[-_]br$/i.test(v.lang)) || voices.find(v=>/^pt\b/i.test(v.lang)) || null;
    speech.onerror=event=>{
      if(!['interrupted','canceled'].includes(event.error)) status.textContent='Não foi possível reproduzir o áudio em português neste dispositivo.';
    };
    status.textContent='';
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  };
  controls.querySelector('[data-stop]').onclick=()=>window.speechSynthesis?.cancel();
  return controls;
}

let activeQuizQuestion=null;
function setQuizAudioQuestion(element) {
  if(activeQuizQuestion!==element) window.speechSynthesis?.cancel();
  activeQuizQuestion=element;
}
new MutationObserver(()=>{
  if(activeQuizQuestion&&!activeQuizQuestion.isConnected) setQuizAudioQuestion(null);
}).observe(app,{childList:true,subtree:true});

function quizThemePicker() {
  return '<details class="theme-picker"><summary>Temas <span data-theme-count>· Todos</span></summary><fieldset><legend>Marque um ou mais temas</legend><p>Sem seleção, entram todos os temas.</p>'+Object.keys(studyThemes).map(theme=>'<label><input type="checkbox" name="quiz-theme" value="'+esc(theme)+'"> '+esc(theme)+'</label>').join('')+'</fieldset></details>';
}
function selectedQuizThemes(root) {
  const themes=Array.from(root.querySelectorAll('[name="quiz-theme"]:checked'),input=>input.value);
  root.querySelector('[data-theme-count]').textContent=themes.length?'· '+themes.length+' selecionados':'· Todos';
  return themes;
}
function quizDraftKey(owner=window.tkdCloud?.userId()||null) {
  return 'tkda-quiz-draft-v1:'+(owner ?? 'visitor');
}
function quizDraft() {
  try {
    const draft=JSON.parse(localStorage.getItem(quizDraftKey()));
    return draft && Array.isArray(draft.deck) && Number.isInteger(draft.i) && draft.deck[draft.i] ? draft : null;
  } catch { return null; }
}
let restoringQuiz=false;
function saveQuizDraft() {
  if(restoringQuiz || finished || !deck[i] || quizOwner!==(window.tkdCloud?.userId()||null)) return;
  const written=document.querySelector('#written')?.value||'';
  try {
    localStorage.setItem(quizDraftKey(quizOwner),JSON.stringify({deck,i,score,review,settings,selected,locked,answered,written}));
  } catch {
    const status=document.querySelector('#quiz-storage-status');
    if(status) status.textContent='O navegador não conseguiu salvar este simulado.';
  }
}
function resumeQuiz() {
  const draft=quizDraft();
  if(!draft) return home();
  ({deck,i,score,review,settings}=draft);
  quizOwner=window.tkdCloud?.userId()||null;
  finished=false;
  restoringQuiz=true;
  try {
    show();
    if(draft.selected!==null) choose(draft.selected);
    const input=document.querySelector('#written');
    if(input) input.value=draft.written;
    if(draft.locked) validate();
    if(draft.answered) {
      answered=true;
      showContinue();
    }
  } finally { restoringQuiz=false; }
}
function home(byTheme=true){const draft=quizDraft();app.innerHTML=`<div class="quiz-banner"><h2>Simulado individual</h2></div><button type="button" onclick="liveQuiz(true)">Entrar em uma sala</button> <button type="button" onclick="liveQuiz()">Criar sala em turma</button><p>${bank.length} questões no banco de estudos.</p>${draft?`<div class="tile"><p>Simulado em andamento · Questão ${draft.i+1} de ${draft.deck.length}</p><button class="primary btn btn-primary" onclick="resumeQuiz()">Retomar simulado</button></div>`:""}<h3>Escolha o que estudar</h3><div class="quiz-fields"><label>Dificuldade<select class="form-select" id="quiz-level" onchange="topics()">${quizLevelOptions()}</select></label>${quizThemePicker()}<label>Graduação<select class="form-select" id="gub" onchange="topics()"><option value="0" ${byTheme?"selected":""}>Todas as graduações</option>${belts.map((n,j)=>`<option value="${10-j}" ${!byTheme&&10-j===(typeof currentGub==='function'&&currentGub()||7)?"selected":""}>${10-j}º Gub — ${n}</option>`).join("")}</select></label><label>Escopo<select class="form-select" id="topic" onchange="topics()"><option value="">Completo: faixa + teoria + revisão</option><option value="specific">Somente faixa selecionada</option><option value="general">Somente teoria geral</option><option value="previous">Revisão das faixas anteriores</option></select></label><label>Formato<select class="form-select" id="mode" onchange="topics()"><option value="mix">Misto</option><option value="open">Somente abertas</option><option value="obj">Somente objetivas</option></select></label><label>Quantidade<select class="form-select" id="count"><option>5</option><option>10</option><option selected>15</option><option>20</option><option>30</option><option>60</option><option value="9999">Todas</option></select></label></div><p id="available" role="status"></p><div class="actions"><button onclick="studyReview()">Revisar erros</button><button id="beginQuiz" class="primary btn btn-primary" onclick="start()">Iniciar simulado</button></div>`;app.querySelector(".theme-picker").addEventListener("change",topics);topics()}function topics(){const g=+document.querySelector("#gub").value,scope=document.querySelector("#topic"),t=selectedQuizThemes(app),m=document.querySelector("#mode").value;scope.disabled=!g;const n=quizPool({g,topic:scope.value,subjects:t,mode:m,level:document.querySelector("#quiz-level").value}).length;document.querySelector("#available").textContent=n+" questões distintas disponíveis para esta seleção.";document.querySelector("#beginQuiz").disabled=!n} function library(){app.innerHTML=`<h2>Biblioteca de referências</h2><p>Apostila AETVV 2023: fonte do exame local. Links externos são complementares; fóruns representam experiências, não normas.</p>${Object.entries(sources).map(([k,v])=>`<p><a href="${v}" target="_blank" rel="noopener noreferrer">${esc(k)}</a></p>`).join("")}<button onclick="home()">Voltar</button>`}function start(retry=false){if(quizDraft()&&!confirm('Iniciar outro simulado e substituir o progresso salvo?'))return;if(!retry)settings={g:+document.querySelector("#gub").value,topic:document.querySelector('#topic').value,subjects:selectedQuizThemes(app),mode:document.querySelector('#mode').value,level:document.querySelector('#quiz-level').value,count:+document.querySelector('#count').value};const eligible=quizPool(settings);deck=shuffle(eligible).slice(0,settings.count).map(x=>({...x,choices:x.opts&&settings.mode!=='open'&&(settings.mode==='obj'||Math.random()<.5)?shuffle(x.opts):null}));i=score=0;review=[];finished=false;quizOwner=window.tkdCloud?.userId()||null;if(!deck.length){home();alert('Não há questões para esta combinação. Escolha outros filtros.');return}show()}function quizPool(s){const filtered=bank.filter(x=>(!s.level||quizDifficulty(x)===s.level)&&(!s.reviewKeys||s.reviewKeys.includes(studyKey(x)))&&scopeMatch(x,s.g,s.topic)&&(s.subjects?.length?s.subjects.some(theme=>subjectMatch(x,theme)):subjectMatch(x,s.subject))&&(s.mode!=='obj'||x.opts));const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();const unique=new Map();for(const x of filtered){const k=norm(x.q),prev=unique.get(k);if(!prev||(s.g&&x.g===s.g&&prev.g!==s.g))unique.set(k,x)}return [...unique.values()]}function quizSessionOK(){if(quizOwner===(window.tkdCloud?.userId()||null))return true;alert('A conta mudou. Inicie um novo simulado para manter seu progresso pessoal separado.');home();return false}function show(){selected=null;locked=false;answered=false;let x=deck[i];app.innerHTML=`<div class="tag">${quizLevels[quizDifficulty(x)].split(" — ")[0]} · ${esc(x.t)} · ${x.choices?'Objetiva':'Discursiva'}</div><p>Questão ${i+1} de ${deck.length} · ${score} acertos</p><progress max="${deck.length}" value="${i}"></progress><section class="quiz-question-card"><h2 id="quiz-question-title">${esc(x.q)}</h2><div id="answers">${x.choices?x.choices.map((a,j)=>`<button class="option" onclick="choose(${j})"><span class="letter">${'ABCD'[j]}</span>${esc(a)}</button>`).join(''):'<textarea aria-label="Sua resposta" id="written" oninput="saveQuizDraft()" placeholder="Escreva sua resposta sem consultar o gabarito"></textarea>'}</div></section><p id="quiz-storage-status" role="status"></p><div id="feedback" aria-live="polite"></div><div class="actions" id="actions"><button onclick="home()">Menu</button><button class="primary btn btn-primary" onclick="validate()">Responder</button></div>`;const title=document.querySelector("#quiz-question-title");setQuizAudioQuestion(title);title.after(quizAudio(x.q,x.choices||[]));saveQuizDraft()}function choose(j){if(locked)return;selected=j;document.querySelectorAll('.option').forEach((b,k)=>b.classList.toggle('selected',j===k));saveQuizDraft()}function validate(){if(locked||finished||!quizSessionOK())return;let x=deck[i],w=document.querySelector('#written');if(x.choices?selected===null:!w.value.trim()){alert('Responda primeiro.');return}locked=true;document.querySelector('progress').value=i+1;let f=document.querySelector('#feedback'),a=document.querySelector('#actions');f.innerHTML=`<div class="explanation"><strong>Gabarito e explicação</strong><p>${esc(x.a)}</p>${details(x)}</div>`;f.querySelector(".explanation").append(quizAudio("Resposta correta: "+x.a+". "+(x.e||"")));if(x.choices){let ok=x.choices[selected]===x.a;document.querySelectorAll('.option').forEach((b,j)=>{b.disabled=true;if(x.choices[j]===x.a)b.classList.add('correct');else if(j===selected)b.classList.add('wrong')});f.insertAdjacentHTML('afterbegin',`<p class="${ok?'correct':'wrong'}">${ok?'Correto!':'Incorreto.'}</p>`);if(!restoringQuiz)record(ok,x.choices[selected]);}else{w.readOnly=true;a.innerHTML=`<button onclick="record(false,document.querySelector('#written').value)">Errei ou incompleta</button><button class="primary btn btn-primary" onclick="record(true,document.querySelector('#written').value)">Acertei integralmente</button>`;saveQuizDraft()}}function record(ok,response){if(answered||finished||!locked||!quizSessionOK())return;answered=true;if(ok)score++;else review.push({...deck[i],response});if(typeof trackStudyCard==='function')trackStudyCard(deck[i],ok);showContinue();saveQuizDraft()}function showContinue(){document.querySelector('#actions').innerHTML='<button onclick="reportStudyIssue(studyKey(deck[i]))">Reportar questão</button><button class="primary btn btn-primary" onclick="next()">Continuar</button>'}function next(){if(!answered||finished||!quizSessionOK())return;answered=false;if(++i<deck.length)show();else {finished=true;saveResult();try{localStorage.removeItem(quizDraftKey(quizOwner))}catch{} app.innerHTML=`<h2>Resultado final</h2><div class="score">${score}/${deck.length}</div><p>${Math.round(score/deck.length*100)}% de aproveitamento</p><p>Inclui autocorreção das questões abertas.</p>${review.map(x=>`<div class="explanation"><strong>${esc(x.q)}</strong><p>Sua resposta: ${esc(x.response)}</p><p>Gabarito: ${esc(x.a)}</p>${details(x)}</div>`).join('')}<div class="actions"><button onclick="home()">Menu</button><button class="primary btn btn-primary" onclick="start(true)">Refazer questionário</button></div>`}}
// Registration ranks: Dan is independent of the existing Gub study filters.
function rankValue(r){return r?.dan?'dan:'+r.dan:r?.gub?'gub:'+r.gub:'';}
function rankLabel(r){return r?.dan?r.dan+'º Dan — Faixa preta':r?.gub?r.gub+'º Gub — Faixa '+belts[10-r.gub]:'Não informada';}
function rankOptions(r){const current=rankValue(r);const option=(value,label)=>'<option value="'+value+'"'+(value===current?' selected':'')+'>'+esc(label)+'</option>';return option('','Não informada')+'<optgroup label="Faixas coloridas">'+belts.map((b,i)=>option('gub:'+(10-i),(10-i)+'º Gub — '+b)).join('')+'</optgroup><optgroup label="Faixa preta">'+Array.from({length:10},(_,i)=>option('dan:'+(i+1),(i+1)+'º Dan — Faixa preta')).join('')+'</optgroup>';}
function rankData(v){const m=/^(gub|dan):(10|[1-9])$/.exec(String(v||''));if(!m&&v)throw Error('Graduação inválida.');return {gub:m?.[1]==='gub'?Number(m[2]):null,dan:m?.[1]==='dan'?Number(m[2]):null};}
