const opsCloud=window.tkdCloud;
const adminStatusClass=location.pathname==='/admin'?'badge rounded-pill admin-status':'admin-status';
const opsRoles={student:'Aluno',instructor:'Instrutor',admin:'Administrador'};
const opsDate=value=>new Date(value).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
function opsRpc(name,args){return opsCloud.rest('rpc/'+name,{method:'POST',body:JSON.stringify(args)})}
function opsPage(title,back){
  const page=document.createElement('section');
  page.className='ops';
  page.innerHTML='<button type="button" data-back>Voltar</button><h2></h2><div class="content"></div><p role="status"></p>';
  page.querySelector('h2').textContent=title;
  page.querySelector('[data-back]').onclick=back;
  app.replaceChildren(page);
  return page;
}
function opsStatus(page,text){page.querySelector('[role=status]').textContent=text}
function adminHome(){
  const groups=[
    ['Atendimento',[
      ['suporte','Conversas',supportInbox],
      ['feedback','Sugestões e correções',adminFeedback]]],
    ['Pessoas',[
      ['contas','Contas e permissões',registeredStudyAccounts],
      ['alunos','Cadastro de alunos',()=>staffPanel(true)],
      ['historico-acessos','Acessos · 30 dias',showStudyAccessReport],
      ['acessos','Online agora',showOnlineNow]]],
    ['Conteúdo',[
      ['banco','Banco de conteúdo',adminContent],
      ['movimentos','Acervo de movimentos',adminMotions],
      ['publicacoes','Publicações',()=>studyPosts(true)],
      ['avisos','Central de avisos',()=>noticeCenter(true)]]],
    ['Sistema',[
      ['backup','Backup de conteúdo',adminBackup],
      ['perfil','Minha conta',()=>opsCloud.render()]]]
  ];
  const params=new URLSearchParams(location.search);
  const route=params.has('avisos')?'avisos':params.get('area');
  const routes=groups.flatMap(([,items])=>items);
  const [active,label,open]=routes.find(([id])=>id===route)||routes[0];
  const workspace=document.getElementById('admin-workspace');
  const menu=document.createElement('section');
  menu.className='admin-menu';
  menu.innerHTML='<button type="button" class="admin-menu-toggle btn btn-sm btn-outline-secondary" aria-expanded="false" aria-controls="admin-sections">☰ Menu</button><nav id="admin-sections" aria-label="Menu administrativo"></nav>';
  const nav=menu.querySelector('nav'), toggle=menu.querySelector('button');
  for(const [name,items] of groups){
    const section=document.createElement('details');
    section.open=items.some(([id])=>id===active);
    const summary=document.createElement('summary');summary.textContent=name;section.append(summary);
    for(const [id,text] of items){
      const link=document.createElement('a');link.href='/admin?area='+id;link.textContent=text;
      if(id===active)link.setAttribute('aria-current','page');
      section.append(link);
    }
    nav.append(section);
  }
  const studies=document.createElement('a');studies.href='https://tkdacademyv2.vercel.app/';studies.textContent='Abrir Centro de Estudos';nav.append(studies);
  function expand(value){toggle.setAttribute('aria-expanded',String(value));menu.classList.toggle('expanded',value)}
  toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true');
  menu.onkeydown=e=>{if(e.key==='Escape'){expand(false);toggle.focus()}};
  workspace.querySelector('.admin-menu')?.remove();
  workspace.prepend(menu);
  document.title=label+' · TKD Academy Admin';
  noticeBell.onclick=()=>location.assign('/admin?area=avisos');
  open();
}
function registeredStudyAccounts(){
  const page=opsPage('Contas e permissões',()=>staffPanel());
  const box=page.querySelector('.content');
  box.innerHTML='<form class="admin-search"><label>Nome ou e-mail<input class="form-control form-control-sm" type="search" maxlength="254"></label><button class="primary btn btn-sm btn-primary">Buscar contas</button></form><div class="stack"></div><button data-more hidden>Carregar mais</button>';
  const list=box.querySelector('.stack'),more=box.querySelector('[data-more]');
  let offset=0,search='',revision=0;
  async function load(reset){
    if(reset){offset=0;search=box.querySelector('input').value.trim();list.replaceChildren()}
    const ticket=++revision;
    more.disabled=true;opsStatus(page,'Buscando…');
    try{
      const rows=await opsRpc('accounts_manage_list',{page_offset:offset,search_text:search});
      if(ticket!==revision||!page.isConnected)return;
      for(const row of rows){
        const card=document.createElement('article');card.className='tile admin-account';
        card.innerHTML='<h3>'+esc(row.display_name)+'</h3><p>'+esc(row.email||'')+'</p><div class="admin-meta"><small>'+esc(rankLabel(row))+'</small><span class="'+adminStatusClass+'">'+opsRoles[row.role]+'</span><span class="'+adminStatusClass+'">'+(row.confirmed?'Confirmada':'Aguardando confirmação')+'</span></div>';
        if(row.account_id!==opsCloud.userId()){
          const form=document.createElement('form');
          form.innerHTML='<label>Permissão<select class="form-select form-select-sm">'+Object.entries(opsRoles).map(([key,v])=>'<option value="'+key+'" '+(key===row.role?'selected':'')+'>'+v+'</option>').join('')+'</select></label><div class="line"><button class="primary btn btn-sm btn-primary">Salvar permissão</button><button class="danger btn btn-sm btn-outline-danger" type="button">Excluir conta</button></div>';
          const change=async(action,confirmation)=>{
            for(const b of form.elements)b.disabled=true;
            try{await opsRpc('manage_account',{target:row.account_id,action,expected_role:row.role,confirmation});await load(true);opsStatus(page,action==='delete'?'Conta excluída.':'Permissão atualizada.')}
            catch(e){opsStatus(page,e.message)}finally{for(const b of form.elements)b.disabled=false}
          };
          form.onsubmit=e=>{e.preventDefault();const role=form.querySelector('select').value;if(role!==row.role&&confirm('Dar a '+row.email+' a permissão de '+opsRoles[role]+'?'))change(role,'')};
          form.querySelector('.danger').onclick=()=>{const email=prompt('Excluir definitivamente esta conta, seu histórico, publicações e salas vinculadas? Digite o e-mail '+row.email+' para confirmar.');if(email!==null)change('delete',email)};
          const actions=document.createElement('details');
          const summary=document.createElement('summary');summary.textContent='Gerenciar conta';
          actions.append(summary,form);card.append(actions);
        }else card.insertAdjacentHTML('beforeend','<p>Sua conta administrativa</p>');
        list.append(card);
      }
      offset+=rows.length;more.hidden=rows.length<50;opsStatus(page,offset?offset+' conta(s) exibida(s).':'Nenhuma conta encontrada.');
    }catch(e){if(ticket===revision)opsStatus(page,e.message)}finally{if(ticket===revision)more.disabled=false}
  }
  box.querySelector('form').onsubmit=e=>{e.preventDefault();load(true)};more.onclick=()=>load(false);load(true);
}
function studentSupport(){
  if(!opsCloud.userId()){const page=opsPage('Chat de suporte',dashboard);page.querySelector('.content').innerHTML='<p>Entre na sua conta para conversar em particular com a equipe e acompanhar as respostas.</p><button onclick="tkdCloud.render()">Entrar na minha conta</button>';return}
  supportChat(opsCloud.userId(),false,'Chat de suporte');
}
function supportInbox(){
  const page=opsPage('Atendimentos',()=>staffPanel()),box=page.querySelector('.content');
  box.innerHTML='<label>Atendimentos<select class="form-select form-select-sm" data-folder><option value="open">Em andamento</option><option value="closed">Encerrados</option></select></label><div class="stack"></div><div class="line"><button data-refresh>Atualizar</button><button data-more hidden>Mais conversas</button></div>';
  const list=box.querySelector('.stack'),more=box.querySelector('[data-more]');
  let offset=0,busy=false;
  async function load(reset){
    if(busy)return;busy=true;
    const folder=box.querySelector('[data-folder]');folder.disabled=true;
    const closed=folder.value==='closed';
    try{const rows=await opsRpc('support_folder',{closed,page_offset:reset?0:offset});
      if(reset){list.replaceChildren();offset=0}
      for(const row of rows){const b=document.createElement('button');b.className='tile thread';b.innerHTML='<strong>'+esc(row.label)+'</strong><div class="admin-meta"><span class="'+adminStatusClass+'">'+(closed?'Encerrado':row.from_staff?'Respondido':'Aguardando resposta')+'</span><small>'+opsDate(row.created_at)+'</small></div><span>'+esc(row.body.slice(0,100))+'</span>';b.onclick=()=>supportChat(row.owner_id,true,row.label);list.append(b)}
      offset+=rows.length;more.hidden=rows.length<50;opsStatus(page,offset?'':'Nenhuma conversa por enquanto.');
    }catch(e){opsStatus(page,e.message)}finally{busy=false;folder.disabled=false}
  }
  box.querySelector('[data-folder]').onchange=()=>{list.replaceChildren();more.hidden=true;offset=0;load(true)};
  box.querySelector('[data-refresh]').onclick=()=>load(true);more.onclick=()=>load(false);load(true);
}
function supportChat(owner,staff,title){
  const uid=opsCloud.userId(),page=opsPage(title,staff?supportInbox:dashboard),box=page.querySelector('.content');
  box.innerHTML='<p data-state></p><button data-state-action hidden></button><button data-older hidden>Mensagens anteriores</button><div class="conversation" aria-label="Mensagens"></div><form><label>Sua mensagem<textarea required maxlength="2000"></textarea></label><button class="primary">Enviar</button></form>';
  const log=box.querySelector('.conversation'),older=box.querySelector('[data-older]'),form=box.querySelector('form');
  const state=box.querySelector('[data-state]'),action=box.querySelector('[data-state-action]');
  let closed=false,stateVersion=0;
  function showState(value){
    closed=value;state.textContent=closed?'Atendimento encerrado':'';
    action.hidden=!last;action.textContent=closed?'Reabrir conversa':'Encerrar conversa';
    form.hidden=closed;form.style.display=closed?'none':'';
  }
  action.onclick=async()=>{
    if(uid!==opsCloud.userId()||(!closed&&!confirm('Encerrar este atendimento? O histórico ficará disponível.')))return;
    action.disabled=true;++stateVersion;
    try{const next=!closed;await opsRpc('set_support_closed',{target:owner,closed:next});++stateVersion;showState(next);opsStatus(page,'')}
    catch(e){opsStatus(page,e.message)}finally{action.disabled=false}
  };
  const path='support_messages?owner_id=eq.'+encodeURIComponent(owner);
  let first=0,last=0,lastReply=0,busy=false;
  async function update(history=false){
    if(busy||uid!==opsCloud.userId())return;busy=true;
    try{
      const initial=!last;
      const filter=history?'&id=lt.'+first:last?'&id=gt.'+last:'';
      const version=stateVersion;
      const [rows,closures]=await Promise.all([opsCloud.rest(path+filter+'&select=id,body,from_staff,created_at&limit=50&order=id.'+(history||initial?'desc':'asc')),opsCloud.rest('support_closures?select=closed_at&owner_id=eq.'+encodeURIComponent(owner))]);
      if(!page.isConnected||uid!==opsCloud.userId())return;
      if(history||initial){rows.reverse();older.hidden=rows.length<50}
      const fragment=document.createDocumentFragment(),atEnd=log.scrollHeight-log.scrollTop-log.clientHeight<35;
      for(const m of rows){
        const b=document.createElement('div');b.className='bubble'+(m.from_staff===staff?' mine':'');b.innerHTML='<strong>'+(m.from_staff?'Equipe de suporte':'Aluno')+'</strong><p>'+esc(m.body)+'</p><time>'+opsDate(m.created_at)+'</time>';fragment.append(b);
        first=first?Math.min(first,m.id):m.id;last=Math.max(last,m.id);
        if(m.from_staff)lastReply=Math.max(lastReply,m.id);
      }
      if(version===stateVersion&&!action.disabled)showState(closures.length>0);
      const readKey=opsCloud.storeKey('support-read');
      if(!staff && !document.hidden && lastReply>Number(localStorage.getItem(readKey)||0)){
        localStorage.setItem(readKey,String(lastReply));noticeBadge();
      }
      if(history){const h=log.scrollHeight;log.prepend(fragment);log.scrollTop+=log.scrollHeight-h}else{log.append(fragment);if(atEnd||initial)log.scrollTop=log.scrollHeight}
      opsStatus(page,last?'':'Envie a primeira mensagem para iniciar a conversa.');
    }catch(e){opsStatus(page,e.message)}finally{busy=false}
  }
  older.onclick=()=>update(true);
  form.onsubmit=async e=>{e.preventDefault();const input=form.querySelector('textarea'),body=input.value.trim(),btn=form.querySelector('button');if(closed||!body||btn.disabled||uid!==opsCloud.userId())return;btn.disabled=true;
    try{await opsCloud.rest('support_messages',{method:'POST',body:JSON.stringify({owner_id:owner,from_staff:staff,body})});input.value='';await update()}catch(e){opsStatus(page,e.message)}finally{btn.disabled=false}
  };
  update();const timer=setInterval(()=>{if(!page.isConnected||uid!==opsCloud.userId()){clearInterval(timer);return}if(!document.hidden)update()},5000);
}
const noticeBell=document.getElementById('notice-bell');
function noticeReadKey(){return opsCloud.storeKey('last-notice')}
let badgeRequest=0;
async function noticeBadge(){
  const request=++badgeRequest,key=noticeReadKey();
  const uid=opsCloud.userId();
  const [notices,replies]=await Promise.allSettled([
    opsCloud.publicRest('app_notices?select=id&order=id.desc&limit=1'),
    uid&&!adminEntry?opsCloud.rest('support_messages?select=id&owner_id=eq.'+encodeURIComponent(uid)+'&from_staff=eq.true&order=id.desc&limit=1'):Promise.resolve([])
  ]);
  if(request!==badgeRequest||key!==noticeReadKey())return;
  const read=Number(localStorage.getItem(opsCloud.storeKey('support-read'))||0);
  const unreadReply=replies.value?.[0]?.id>read;
  const unreadNotice=notices.value?.[0]?.id>Number(localStorage.getItem(key)||0);
  const support=document.querySelector('[data-support-link]');
  if(support && replies.status==='fulfilled')support.textContent=unreadReply?'Nova resposta do suporte · Abrir conversa':'Conversar com o suporte';
  if(!unreadReply&&!unreadNotice&&(replies.status==='rejected'||notices.status==='rejected'))return;
  noticeBell.querySelector('span').hidden=!(unreadReply||unreadNotice);
  noticeBell.setAttribute('aria-label',unreadReply?'Avisos · nova resposta do suporte':unreadNotice?'Avisos · há novidades':'Avisos');
}
async function prepareNoticePhoto(file){
  if(file.size>20*1024*1024)throw Error('Escolha uma foto com até 20 MB.');
  const url=URL.createObjectURL(file),img=new Image();
  try{
    img.src=url;
    try{await img.decode()}catch{throw Error('Não foi possível abrir a foto. Tente uma imagem JPEG, PNG ou WebP.')}
    const ratio=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
    const context=canvas.getContext('2d');
    context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(img,0,0,canvas.width,canvas.height);
    for(const quality of [.86,.72,.55,.4]){
      const photo=canvas.toDataURL('image/jpeg',quality);
      if(photo.startsWith('data:image/jpeg;base64,')&&photo.length-23<=819200)return photo;
    }
    throw Error('A foto ficou muito grande. Recorte a imagem e tente novamente.');
  }finally{URL.revokeObjectURL(url)}
}
function noticePhotoInput(form){
  const input=form.querySelector('[data-photo-file]'),preview=form.querySelector('[data-photo-preview]');
  const remove=form.querySelector('[data-photo-remove]'),hint=form.querySelector('[data-photo-hint]');
  let photo=null,revision=0;
  function clear(){
    revision++;input.value='';input.setCustomValidity('');photo=null;preview.hidden=true;
    preview.removeAttribute('src');remove.hidden=true;hint.textContent='';
  }
  input.onchange=async()=>{
    const file=input.files[0];
    if(!file){clear();return}
    const current=++revision;
    photo=null;preview.hidden=true;remove.hidden=false;hint.textContent='Preparando foto…';
    input.setCustomValidity('Aguarde o preparo da foto.');
    try{const result=await prepareNoticePhoto(file);if(current!==revision)return;
      photo=result;preview.src=result;preview.hidden=false;input.setCustomValidity('');hint.textContent='';
    }catch(e){if(current===revision){input.setCustomValidity(e.message);hint.textContent=e.message}}
  };
  form.addEventListener('reset',clear);remove.onclick=clear;
  return ()=>photo?.split(',')[1];
}
function attachNoticePhoto(card,row){
  const button=document.createElement('button');button.type='button';button.className='notice-photo';
  button.textContent='Ver foto';card.append(button);
  let src=null,loading=false;
  function enlarge(){
    const dialog=document.createElement('dialog'),close=document.createElement('button'),img=new Image();
    dialog.className='notice-lightbox';dialog.setAttribute('aria-label','Foto de '+row.title);
    close.textContent='Fechar';close.onclick=()=>dialog.close();img.alt=row.title;img.src=src;
    dialog.append(close,img);document.body.append(dialog);
    dialog.addEventListener('close',()=>{dialog.remove();button.focus()},{once:true});
    dialog.showModal();
  }
  async function show(open=false){
    if(src){if(open)enlarge();return}
    if(loading)return;
    loading=true;button.disabled=true;
    try{
      const [record]=await opsCloud.publicRest('app_notices?select=photo_jpeg&id=eq.'+encodeURIComponent(row.id));
      if(!button.isConnected)return;
      if(!record?.photo_jpeg)throw Error();
      src='data:image/jpeg;base64,'+record.photo_jpeg;
      const img=new Image();img.alt='Foto de '+row.title;img.src=src;button.replaceChildren(img);
      button.setAttribute('aria-label','Ampliar foto de '+row.title);if(open)enlarge();
    }catch{button.textContent='Tentar carregar a foto novamente'}finally{loading=false;button.disabled=false}
  }
  button.onclick=()=>show(true);
  return {button,show};
}
function noticeCenter(manage=false){
  const page=opsPage(manage?'Gerenciar avisos':'Central de avisos',()=>adminEntry?staffPanel():dashboard()),box=page.querySelector('.content');
  box.innerHTML=(manage?'<form class="tile"><label>Tipo<select name="kind"><option>Aviso</option><option>Melhoria</option><option>Feedback</option></select></label><label>Título<input name="title" required maxlength="160"></label><label>Mensagem<textarea name="body" required maxlength="2000"></textarea></label><label>Foto (opcional)<input type="file" accept="image/*" data-photo-file></label><p data-photo-hint aria-live="polite"></p><img class="notice-preview" alt="Prévia da foto selecionada" data-photo-preview hidden><button type="button" data-photo-remove hidden>Remover foto</button><button type="submit" class="primary">Publicar aviso</button></form>':'<div class="line"><button data-push hidden></button><button data-support-link onclick="studentSupport()">Conversar com o suporte</button></div><p data-push-status role="note"></p>')+'<div class="stack"></div><button data-more hidden>Avisos anteriores</button>';
  const form=box.querySelector('form'),list=box.querySelector('.stack'),more=box.querySelector('[data-more]');
  const selectedPhoto=form?noticePhotoInput(form):null;
  const thumbnails=new WeakMap();
  const observer=window.IntersectionObserver?new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);thumbnails.get(entry.target)?.()}
  }):null;
  const cleanup=new MutationObserver(()=>{if(!page.isConnected){observer?.disconnect();cleanup.disconnect()}});
  cleanup.observe(app,{childList:true});
  let before=null;
  async function load(reset=false){
    more.disabled=true;
    try{
      const rows=await opsCloud.publicRest('app_notices?select=id,title,kind,body,created_at,has_photo&order=id.desc&limit=30'+(!reset&&before?'&id=lt.'+before:''));
      if(!page.isConnected)return;
      if(reset){observer?.disconnect();list.replaceChildren();before=null}
      if(!before&&rows.length){const key=noticeReadKey();localStorage.setItem(key,String(Math.max(Number(localStorage.getItem(key)||0),rows[0].id)));noticeBadge()}
      for(const row of rows){
        const card=document.createElement('article');card.className='tile notice';
        card.innerHTML='<small>'+esc(row.kind)+' · '+opsDate(row.created_at)+'</small><h3>'+esc(row.title)+'</h3><p>'+esc(row.body)+'</p>';
        if(row.has_photo){
          const {button,show}=attachNoticePhoto(card,row);
          thumbnails.set(button,show);observer?.observe(button);
        }
        if(manage||['Feedback','Publicação','Melhoria'].includes(row.kind)){
          const b=document.createElement('button');b.textContent=manage?'Retirar aviso':row.kind==='Feedback'?'Enviar feedback':row.kind==='Melhoria'?'Ver novidades':'Ver publicações';
          b.onclick=async()=>{if(!manage){if(row.kind==='Feedback')reportStudyIssue();else if(row.kind==='Melhoria')aboutAcademy('news');else studyPosts();return}
            if(!confirm('Retirar este aviso da central?'))return;b.disabled=true;try{await opsCloud.rest('app_notices?id=eq.'+row.id,{method:'DELETE',headers:{Prefer:'return=representation'}}).then(rows=>{if(!rows.length)throw Error('Não foi possível retirar o aviso.')});await load(true)}catch(e){opsStatus(page,e.message);b.disabled=false}};
          card.append(b);
        }
        list.append(card);before=row.id;
      }
      more.hidden=rows.length<30;opsStatus(page,list.children.length?'':'Nenhum aviso publicado.');
    }catch(e){opsStatus(page,e.message)}finally{more.disabled=false}
  }
  if(form)form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;
    try{const data=Object.fromEntries(new FormData(form));const photo=selectedPhoto();if(photo)data.photo_jpeg=photo;await opsCloud.rest('app_notices',{method:'POST',body:JSON.stringify(data)});form.reset();await load(true);opsStatus(page,'Aviso publicado.')}catch(e){opsStatus(page,e.message)}finally{b.disabled=false}};
  else {configurePush(box);noticeBadge()}
  more.onclick=()=>load();load(true);
}
function pushAvailable(){
  return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
}
const pushSettingsHint='Nas configurações deste site ou do app no aparelho, abra Notificações e selecione Permitir.';
async function savedPush(device){
  if(!device)return false;
  const rows=await opsCloud.rest('study_push_devices?select=id&endpoint=eq.'+encodeURIComponent(device.endpoint)+'&limit=1');
  return rows.length>0;
}
let enablingPush=null;
async function subscribeStudentDevice(){
  const owner=opsCloud.userId();
  if(!owner)throw Error('Entre na sua conta para receber as notificações.');
  if(enablingPush)return enablingPush;
  enablingPush=(async()=>{
    const reg=await navigator.serviceWorker.ready;
    const existing=await reg.pushManager.getSubscription();
    if(await savedPush(existing))return existing;
    const response=await fetch('https://nnxiwaahixxrqidfkwpx.supabase.co/functions/v1/study-push');
    if(!response.ok)throw Error('Não foi possível ativar as notificações agora.');
    const {publicKey}=await response.json();
    const bytes=Uint8Array.from(atob(publicKey.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    if(owner!==opsCloud.userId())throw Error('A conta mudou. Tente novamente.');
    if(existing)await existing.unsubscribe();
    const fresh=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
    try{
      if(owner!==opsCloud.userId())throw Error('A conta mudou. Tente novamente.');
      await opsCloud.rest('study_push_devices',{method:'POST',body:JSON.stringify({endpoint:fresh.endpoint,keys:fresh.toJSON().keys})});
    }catch(e){await fresh.unsubscribe();throw e}
    return fresh;
  })();
  try{return await enablingPush}finally{enablingPush=null}
}
async function allowPush(){
  if(Notification.permission==='granted')return;
  if(Notification.permission==='denied')throw Error(pushSettingsHint);
  const result=await Notification.requestPermission();
  if(result!=='granted')throw Error(result==='denied'?pushSettingsHint:'Você pode ativar depois pelo sino.');
}
async function configurePush(box){
  const btn=box.querySelector('[data-push]'),status=box.querySelector('[data-push-status]');
  if(!pushAvailable()){status.textContent='Os avisos estão disponíveis aqui. Neste navegador, as notificações do aparelho estão indisponíveis.';return}
  if(!opsCloud.userId()){status.textContent='Entre na sua conta para ativar as notificações neste aparelho.';return}
  try{
    const reg=await navigator.serviceWorker.ready;
    let sub=await reg.pushManager.getSubscription(),registered=await savedPush(sub);
    const label=()=>{btn.textContent=registered?'Desativar notificações neste aparelho':'Ativar notificações neste aparelho';btn.hidden=false};
    label();
    btn.onclick=async()=>{
      btn.disabled=true;
      try{
        if(registered&&sub){
          const endpoint=sub.endpoint;await sub.unsubscribe();sub=null;registered=false;
          await opsCloud.rest('study_push_devices?endpoint=eq.'+encodeURIComponent(endpoint),{method:'DELETE'});
          localStorage.removeItem('tkd-push-pending');status.textContent='Notificações desativadas.';
        }else{
          await allowPush();sub=await subscribeStudentDevice();registered=true;
          localStorage.removeItem('tkd-push-pending');document.getElementById('push-welcome')?.remove();
          status.textContent='Notificações ativadas neste aparelho.';
        }
      }catch(e){status.textContent=e.message}finally{btn.disabled=false;label()}
    };
  }catch(e){status.textContent=e.message}
}
async function welcomePush(){
  if(adminEntry||!pushAvailable())return;
  const pending=localStorage.getItem('tkd-push-pending');
  const permission=Notification.permission;
  if(permission==='granted'&&pending&&opsCloud.userId()){
    try{await subscribeStudentDevice();localStorage.removeItem('tkd-push-pending');document.getElementById('push-welcome')?.remove();return}catch{}
  }
  if(permission==='granted'&&!pending){document.getElementById('push-welcome')?.remove();return}
  if(sessionStorage.getItem('tkd-push-later')||document.getElementById('push-welcome'))return;
  const panel=document.createElement('section');panel.id='push-welcome';panel.className='tile push-welcome';
  panel.setAttribute('aria-label','Notificações do aparelho');
  panel.innerHTML='<strong>Receber notificações?</strong><p></p><div><button class="primary" data-enable>Ativar</button> <button data-later>Agora não</button></div>';
  document.getElementById('admin-workspace').before(panel);
  const hint=panel.querySelector('p'),enable=panel.querySelector('[data-enable]');
  function render(){
    hint.textContent=Notification.permission==='denied'?pushSettingsHint:pending&&!opsCloud.userId()?'Entre para receber avisos e respostas do suporte.':'Receba avisos e respostas do suporte neste aparelho.';
    enable.hidden=Notification.permission==='denied';
    enable.textContent=Notification.permission==='granted'&&!opsCloud.userId()?'Entrar na conta':'Ativar';
  }
  render();
  panel.querySelector('[data-later]').onclick=()=>{sessionStorage.setItem('tkd-push-later','1');panel.remove()};
  enable.onclick=async()=>{
    enable.disabled=true;
    try{
      await allowPush();localStorage.setItem('tkd-push-pending','1');
      if(!opsCloud.userId()){panel.remove();opsCloud.render();return}
      await subscribeStudentDevice();localStorage.removeItem('tkd-push-pending');panel.remove();
    }catch(e){hint.textContent=e.message;enable.hidden=Notification.permission==='denied'}finally{enable.disabled=false}
  };
}
window.addEventListener('load',welcomePush,{once:true});
window.addEventListener('tkd-account-change',welcomePush);

noticeBadge();
setInterval(()=>{if(!document.hidden)noticeBadge()},20000);
window.addEventListener('focus',noticeBadge);
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='open-support'&&!adminEntry){studentSupport();return}if(e.data==='open-notices'){if(adminEntry)location.assign('/admin?area=avisos');else noticeCenter()}});
if(!adminEntry&&new URLSearchParams(location.search).has('avisos'))window.addEventListener('load',()=>noticeCenter(),{once:true});

if(!adminEntry&&new URLSearchParams(location.search).has('suporte'))window.addEventListener('load',studentSupport,{once:true});
