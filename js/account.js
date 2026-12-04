// TKD Academy: public browser key; row-level policies enforce per-user access.
(()=> {
const base='https://nnxiwaahixxrqidfkwpx.supabase.co', key='sb_publishable_dpTfcdgg7hX1wTq1rclvxg_SX-17IiS';
const sessionKey='tkda-cloud-session-v2';
try{localStorage.removeItem('tkda-cloud-session')}catch{}
let session=null, refreshTask=null, syncTask=null;
try { session=JSON.parse(localStorage.getItem(sessionKey)||'null'); } catch {}
const persist=s=>{const changed=session?.user?.id!==s?.user?.id;if(changed)document.querySelector('.admin-menu')?.remove();session=s; if(s)localStorage.setItem(sessionKey,JSON.stringify(s));else localStorage.removeItem(sessionKey); updateNav();if(changed)window.dispatchEvent(new Event('tkd-account-change'));};
const userId=()=>session?.user?.id||null;
const storeKey=k=>'tkda-'+(userId()?userId()+'-':'')+k;
const local=(k,d)=>{try{return JSON.parse(localStorage.getItem(storeKey(k)))??d}catch{return d}};
const setLocal=(k,v)=>localStorage.setItem(storeKey(k),JSON.stringify(v));
async function req(path,options={},token=null){const r=await fetch(base+path,{...options,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...options.headers}});const raw=await r.text();let d;try{d=JSON.parse(raw)}catch{d=raw}if(!r.ok){const error=new Error(d?.msg||d?.message||d?.error_description||d?.error||'Falha de comunicação ('+r.status+').');error.code=d?.error_code||d?.code;error.status=r.status;throw error;}return d;}
async function access() {
  if(!session) throw new Error('Entre na sua conta.');
  if(session.expires_at>Date.now()/1000+60) return session.access_token;
  if(!refreshTask) {
    const old=session;
    const latest=()=>{
      try {
        const saved=JSON.parse(localStorage.getItem(sessionKey)||'null');
        return saved?.user?.id===old.user?.id && saved.refresh_token &&
          saved.refresh_token!==old.refresh_token ? saved : null;
      } catch { return null; }
    };
    const refresh=async()=>{
      if(session!==old) throw new Error('Sessão alterada.');
      const newer=latest();
      if(newer && newer.expires_at>Date.now()/1000+60) {
        session=newer;
        return newer.access_token;
      }
      try {
        const updated=await req('/auth/v1/token?grant_type=refresh_token',{
          method:'POST',body:JSON.stringify({refresh_token:(newer||old).refresh_token})
        });
        if(session!==old) throw new Error('Sessão alterada.');
        persist(updated);
        return updated.access_token;
      } catch(error) {
        if(session!==old || !['refresh_token_not_found','refresh_token_already_used','session_not_found','session_expired'].includes(error.code) &&
          !([400,401].includes(error.status)&&/invalid refresh token|refresh token not found/i.test(error.message))) throw error;
        const recovered=latest();
        if(recovered && recovered.expires_at>Date.now()/1000+60) {
          session=recovered;
          return recovered.access_token;
        }
        const accountOpen=!!document.getElementById('logout-cloud');
        sessionStorage.removeItem('tkda-recovery-pending');
        persist(null);
        const message='Sua sessão expirou. Entre novamente para acessar sua conta.';
        if(accountOpen) { render(); status(message); }
        throw new Error(message);
      }
    };
    refreshTask=(navigator.locks?.request('tkda-cloud-refresh',refresh)||refresh()).finally(()=>{refreshTask=null;});
  }
  return refreshTask;
}
async function rest(path,options={}){const uid=userId(),token=await access();if(uid!==userId())throw Error('Sessão alterada.');return req('/rest/v1/'+path,options,token);}
function updateNav(){const b=document.getElementById('account-nav');if(b)b.textContent=session?'Minha conta':'Entrar / Criar conta';const p=document.getElementById('staff-nav');if(p){p.hidden=true;const uid=userId();if(uid)rest('staff_roles?user_id=eq.'+encodeURIComponent(uid)+'&select=role').then(rows=>{if(uid===userId()&&['admin','instructor'].includes(rows[0]?.role)){p.hidden=false;p.textContent=rows[0].role==='admin'?'Painel administrativo':'Painel do instrutor';}}).catch(console.warn);}}
function status(msg){const el=document.getElementById('account-status');if(el)el.textContent=msg;}
function render(){if(session&&sessionStorage.getItem('tkda-recovery-pending')==='1'){recoveryForm();return}app.innerHTML=session?'<h2>Minha conta</h2><p>'+esc(session.user?.email||'')+'</p><p>Seu histórico fica separado dos demais alunos.</p><div id="profile-cloud"></div><button id="sync-cloud">Sincronizar agora</button> <button id="logout-cloud">Sair</button><p id="account-status" role="status"></p>':'<h2>Minha conta</h2><p>Estudar é livre. Entre somente para salvar seu progresso em diferentes dispositivos ou publicar, se for instrutor autorizado.</p><button id="google-login" type="button" style="width:100%;margin:8px 0 18px;font-weight:700">Continuar com Google</button><p class="muted">Ou entre com e-mail e senha.</p><form id="auth-form"><label>E-mail<input type="email" name="email" required autocomplete="email"></label><label>Senha<input type="password" name="password" minlength="8" required autocomplete="current-password"></label><div class="actions"><button class="primary" type="submit">Entrar</button><button type="button" id="register-cloud">Criar conta</button><button type="button" id="recover-cloud">Esqueci a senha</button></div></form><p id="account-status" role="status"></p>';
if(session){loadProfile().catch(e=>status(e.message));document.getElementById('sync-cloud').onclick=()=>sync().then(()=>runNotes()).then(()=>syncCards()).then(()=>syncPreferences()).then(()=>status('Sincronização concluída.')).catch(e=>status(e.message));document.getElementById('logout-cloud').onclick=async()=>{try{await req('/auth/v1/logout',{method:'POST'},await access())}catch{}sessionStorage.removeItem('tkda-recovery-pending');persist(null);render()};return}
document.getElementById('google-login').onclick=()=>googleLogin().catch(e=>status(e.message));const form=document.getElementById('auth-form');const run=async(register)=>{if(!form.reportValidity())return;const fields=new FormData(form);const body={email:fields.get('email').trim(),password:fields.get('password')};try{status('Conectando…');const d=await req(register?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify(body)});if(!d.access_token){status('Confira seu e-mail para confirmar o cadastro. Depois entre com sua senha.');return;}persist(d);if(location.pathname==='/admin'){staffPanel();return;}render();try{await sync();await runNotes();await syncCards();await syncPreferences();status('Conta conectada e histórico sincronizado.')}catch(e){status('Conta conectada. Sincronização pendente: '+e.message)}}catch(e){status(e.message)}};
form.onsubmit=e=>{e.preventDefault();run(false)};document.getElementById('register-cloud').onclick=()=>run(true);document.getElementById('recover-cloud').onclick=()=>recoverPassword();
}
async function sync(){if(!session)return;if(syncTask)return syncTask;const uid=userId();syncTask=(async()=>{const assert=()=>{if(userId()!==uid)throw new Error('Sessão alterada.')};let pending=local('pending',[]);for(const a of pending){assert();try{await rest('study_attempts',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify(a)});}catch(e){throw e;}assert();setLocal('pending',local('pending',[]).filter(x=>x.id!==a.id));}
const rows=[];for(let offset=0;;offset+=500){assert();const page=await rest('study_attempts?user_id=eq.'+encodeURIComponent(uid)+'&select=id,completed_at,gub,subject,mode,total,score,verification,errors,attempt_reviews(reviewed_at)&order=completed_at.desc,id.desc&limit=500&offset='+offset);rows.push(...page);if(page.length<500)break;}assert();const cached=local('history',[]);const previous=new Map(cached.map(x=>[x.id,x]));const remote=rows.map(x=>({id:x.id,date:x.completed_at,g:x.gub||0,subject:x.subject,mode:x.mode,total:x.total,score:x.score,verification:x.attempt_reviews?.length||x.attempt_reviews?.reviewed_at?'instructor_verified':x.verification,errors:x.errors?.length?x.errors:(previous.get(x.id)?.errors||[])}));const known=new Set(remote.map(x=>x.id));setLocal('history',[...remote,...local('history',[]).filter(x=>!known.has(x.id))].sort((a,b)=>b.date.localeCompare(a.date)));if(document.getElementById('account-status'))status('Sincronização concluída.');})().finally(()=>syncTask=null);return syncTask.then(()=>{if(uid===userId()&&local('pending',[]).length)return sync();});}
function record(a){if(!session)return;a.id=a.id||crypto.randomUUID();const item={id:a.id,gub:a.g||null,subject:a.subject||null,mode:a.mode,total:a.total,score:a.score,errors:(a.errors||[]).map(x=>({q:String(x.q||'').slice(0,1500),a:String(x.a||'').slice(0,1500),response:String(x.response||'').slice(0,500)})).slice(0,10000)};if(new TextEncoder().encode(JSON.stringify(item.errors)).length>500000)item.errors=item.errors.filter((_,i)=>i<100);const p=local('pending',[]);if(!p.some(x=>x.id===item.id))p.push(item);setLocal('pending',p);sync().catch(e=>{console.warn('Sincronização pendente',e);const n=document.getElementById('cloud-indicator');if(n)n.textContent='Progresso salvo neste dispositivo; sincronização pendente.';});}

async function loadProfile(){const uid=userId(), profiles=await rest('student_profiles?user_id=eq.'+encodeURIComponent(uid)+'&select=display_name,gub,dan');if(uid!==userId())return;const el=document.getElementById('profile-cloud');if(!el)return;const p=profiles[0];el.innerHTML='<form id="profile-form"><label>Nome de exibição<input name="display_name" maxlength="100" required value="'+esc(p?.display_name||'')+'"></label><label>Graduação<select name="rank">'+rankOptions(p)+'</select></label><small>A graduação informada no perfil é independente da seleção de estudos.</small><button type="submit">Salvar perfil</button></form>';document.getElementById('profile-form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const data={display_name:String(f.get('display_name')).trim(),...rankData(f.get('rank'))};try{if(uid!==userId())throw Error('Sessão alterada.');await rest('student_profiles'+(p?'?user_id=eq.'+encodeURIComponent(uid):''),{method:p?'PATCH':'POST',body:JSON.stringify(data)});status('Perfil salvo.');await loadProfile()}catch(e){status(e.message)}};}
async function syncNotes(){if(!session)return;const uid=userId();const pending=local('note-pending',null);if(pending!==null){const rows=await rest('study_notes?user_id=eq.'+encodeURIComponent(uid)+'&select=user_id');if(uid!==userId())throw Error('Sessão alterada.');await rest('study_notes'+(rows.length?'?user_id=eq.'+encodeURIComponent(uid):''),{method:rows.length?'PATCH':'POST',body:JSON.stringify({body:pending})});if(uid!==userId())throw Error('Sessão alterada.');if(local('note-pending',null)===pending)setLocal('note-pending',null);else return;}const rows=await rest('study_notes?user_id=eq.'+encodeURIComponent(uid)+'&select=body');if(uid===userId()&&local('note-pending',null)===null&&rows.length)setLocal('note',rows[0].body);}
let noteTask=null;function queueNote(body){if(!session)return Promise.resolve();setLocal('note-pending',body);return runNotes();}function runNotes(){if(noteTask)return noteTask;noteTask=syncNotes().finally(()=>noteTask=null);return noteTask;}
const oauthKey='tkda-google-pkce';const redirect='https://tkdacademyv2.vercel.app/';
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');

async function recoverPassword(){sessionStorage.removeItem('tkda-admin-oauth-relay');const email=document.querySelector('#auth-form [name=email]');if(!email?.reportValidity())return;try{const verifier=b64url(crypto.getRandomValues(new Uint8Array(32)));const challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));sessionStorage.setItem(oauthKey,verifier);sessionStorage.setItem('tkda-auth-flow','recovery');await req('/auth/v1/recover?redirect_to='+encodeURIComponent(redirect),{method:'POST',body:JSON.stringify({email:email.value.trim(),code_challenge:challenge,code_challenge_method:'s256'})});status('Se a conta existir e o envio estiver disponível, você receberá o link. Abra-o neste mesmo navegador e aba.');}catch(e){status('Não foi possível solicitar a recuperação. Tente novamente mais tarde.');}}
function recoveryForm(){app.innerHTML='<h2>Redefinir senha</h2><form id="recovery-form"><label>Nova senha<input type="password" name="password" minlength="8" required autocomplete="new-password"></label><label>Confirme a senha<input type="password" name="confirm" minlength="8" required autocomplete="new-password"></label><button class="primary" type="submit">Salvar nova senha</button><p id="account-status" role="status"></p></form>';const uid=userId();document.getElementById('recovery-form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),password=f.get('password');if(password!==f.get('confirm')){status('As senhas devem ser iguais.');return}try{if(uid!==userId())throw Error('Sessão alterada.');await req('/auth/v1/user',{method:'PUT',body:JSON.stringify({password})},await access());sessionStorage.removeItem('tkda-recovery-pending');render();status('Senha atualizada.');}catch(e){status(e.message)}}}
const adminUrl='https://tkdacademy-admin.vercel.app/admin';
const adminRelayKey='tkda-admin-oauth-relay-v2';
const adminVerifierKey='tkda-admin-oauth-verifier-v2';
const isAdminLoginPage=()=>location.origin===new URL(adminUrl).origin && location.pathname==='/admin';
function rememberAdminLogin(key,value){
 try { localStorage.setItem(key,JSON.stringify({value,expires:Date.now()+10*60*1000})); } catch {}
}
function takeAdminLogin(key){
 try {
  const pending=JSON.parse(localStorage.getItem(key)||'null');
  localStorage.removeItem(key);
  return pending?.expires>Date.now()?pending.value:null;
 } catch { return null; }
}
function googleAuthorize(challenge){
 const params=new URLSearchParams({provider:'google',redirect_to:redirect,code_challenge:challenge,code_challenge_method:'s256'});
 location.assign(base+'/auth/v1/authorize?'+params.toString());
}
async function googleLogin(){
 sessionStorage.removeItem('tkda-auth-flow');
 status('Conectando ao Google…');
 const cfg=await req('/auth/v1/settings');
 if(!cfg.external?.google)throw Error('O login Google ainda precisa ser ativado.');
 const verifier=b64url(crypto.getRandomValues(new Uint8Array(32)));
 const challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 sessionStorage.setItem(oauthKey,verifier);
 if(isAdminLoginPage()){
  rememberAdminLogin(adminVerifierKey,verifier);
  const bridge=new URL(redirect);
  bridge.searchParams.set('admin_auth',challenge);
  location.assign(bridge.href);
  return;
 }
 sessionStorage.removeItem('tkda-admin-oauth-relay');
 takeAdminLogin(adminRelayKey);
 googleAuthorize(challenge);
}
function startGoogleCallback(){
 const url=new URL(location.href);
 const challenge=url.searchParams.get('admin_auth');
 if(location.origin===new URL(redirect).origin&&challenge&&/^[A-Za-z0-9_-]{43}$/.test(challenge)){
  sessionStorage.setItem('tkda-admin-oauth-relay','1');
  rememberAdminLogin(adminRelayKey,true);
  history.replaceState(null,'','/');
  googleAuthorize(challenge);
  return;
 }
 return googleCallback();
}
async function googleCallback(){const url=new URL(location.href),code=url.searchParams.get('code');const error=url.searchParams.get('error_description')||url.searchParams.get('error');if(location.origin===new URL(redirect).origin && (code||error) && (sessionStorage.getItem('tkda-admin-oauth-relay')==='1'||(!sessionStorage.getItem(oauthKey)&&takeAdminLogin(adminRelayKey)))){
  sessionStorage.removeItem('tkda-admin-oauth-relay');
  takeAdminLogin(adminRelayKey);
  const target=new URL(adminUrl);
  if(code)target.searchParams.set('code',code);
  if(error)target.searchParams.set('error_description',error);
  history.replaceState(null,'','/');
  location.replace(target.href);
  return;
 }
 if(!code&&!error)return;
 const savedAdminVerifier=isAdminLoginPage()?takeAdminLogin(adminVerifierKey):null;
 const verifier=sessionStorage.getItem(oauthKey)||savedAdminVerifier;
 if(!verifier){
  if(isAdminLoginPage()){
   history.replaceState(null,'','/admin');
   render();
   status('O navegador perdeu a solicitação de login. Tente novamente neste navegador.');
  }
  return;
 }const recovery=sessionStorage.getItem('tkda-auth-flow')==='recovery';sessionStorage.removeItem('tkda-auth-flow');sessionStorage.removeItem(oauthKey);for(const k of ['code','error','error_code','error_description'])url.searchParams.delete(k);history.replaceState(null,'',url.pathname+url.search+url.hash);try{if(error)throw Error(error);const result=await req('/auth/v1/token?grant_type=pkce',{method:'POST',body:JSON.stringify({auth_code:code,code_verifier:verifier})});if(!result.access_token||!result.user?.id)throw Error('Não foi possível concluir o login.');persist(result);if(recovery){sessionStorage.setItem('tkda-recovery-pending','1');recoveryForm();return;}if(isAdminLoginPage()){staffPanel();return;}render();await sync();await runNotes();await syncCards();await syncPreferences();status('Conta Google conectada.');}catch(e){render();status(e.message);}}

let cardTask=null;
async function syncCards(){if(!session)return;if(cardTask)return cardTask;const uid=userId();cardTask=(async()=>{const assert=()=>{if(uid!==userId())throw Error('Sessão alterada.');};const remote=[];for(let off=0;;off+=500){assert();const page=await rest('study_cards?user_id=eq.'+encodeURIComponent(uid)+'&select=question_key,due_at,streak,updated_at&order=question_key&limit=500&offset='+off);remote.push(...page);if(page.length<500)break;}assert();const cards=local('cards',{}),dirty=local('cards-dirty',{});for(const r of remote){const c=cards[r.question_key];if(!c||r.updated_at>c.updated_at){cards[r.question_key]=r;delete dirty[r.question_key];}}setLocal('cards',cards);setLocal('cards-dirty',dirty);for(const [k,r] of Object.entries(dirty)){assert();const row={question_key:k,due_at:r.due_at,streak:r.streak,updated_at:r.updated_at};if(remote.some(x=>x.question_key===k)){await rest('study_cards?user_id=eq.'+encodeURIComponent(uid)+'&question_key=eq.'+encodeURIComponent(k),{method:'PATCH',body:JSON.stringify({due_at:r.due_at,streak:r.streak,updated_at:r.updated_at})});}else await rest('study_cards',{method:'POST',body:JSON.stringify(row)});assert();const pending=local('cards-dirty',{});if(pending[k]?.updated_at===r.updated_at){delete pending[k];setLocal('cards-dirty',pending);}}})().finally(()=>cardTask=null);return cardTask.then(()=>{if(uid===userId()&&Object.keys(local('cards-dirty',{})).length)return syncCards();});}
function queueCard(k,row){if(!session)return;const p=local('cards-dirty',{});p[k]=row;setLocal('cards-dirty',p);syncCards().catch(console.warn);}

let prefTask=null;
function queuePreference(k,value){if(!session)return;const dirty=local('prefs-dirty',{});dirty[k]={value:value===null?{removed:true}:value,updated_at:new Date().toISOString()};setLocal('prefs-dirty',dirty);syncPreferences().catch(console.warn);}
async function syncPreferences(){if(!session)return;if(prefTask)return prefTask;const uid=userId();prefTask=(async()=>{const assert=()=>{if(uid!==userId())throw Error('Sessão alterada.')};const remote=[];for(let off=0;;off+=500){assert();const rows=await rest('study_preferences?user_id=eq.'+encodeURIComponent(uid)+'&select=preference_key,value,updated_at&order=preference_key&limit=500&offset='+off);remote.push(...rows);if(rows.length<500)break;}assert();const byKey=new Map(remote.map(r=>[r.preference_key,r]));let dirty=local('prefs-dirty',{}),favorites=local('favorites',{});const now=new Date().toISOString();for(const k of ['study-gub','daily-goal']){const v=local(k,null);if(v!==null&&!byKey.has(k)&&!dirty[k])dirty[k]={value:v,updated_at:now};}for(const [k,v] of Object.entries(favorites)){const key='fav:'+k;if(!byKey.has(key)&&!dirty[key])dirty[key]={value:v,updated_at:now};}
for(const r of remote){const k=r.preference_key;if(dirty[k]&&dirty[k].updated_at>=r.updated_at)continue;if(k==='study-gub'||k==='daily-goal')setLocal(k,r.value);else if(k.startsWith('fav:')){if(r.value===null||r.value?.removed===true)delete favorites[k.slice(4)];else favorites[k.slice(4)]=r.value;}delete dirty[k];}setLocal('favorites',favorites);setLocal('prefs-dirty',dirty);
for(const [k,r] of Object.entries(dirty)){assert();const existing=byKey.get(k);if(existing){await rest('study_preferences?user_id=eq.'+encodeURIComponent(uid)+'&preference_key=eq.'+encodeURIComponent(k),{method:'PATCH',body:JSON.stringify({value:r.value,updated_at:r.updated_at})});}else{await rest('study_preferences',{method:'POST',body:JSON.stringify({preference_key:k,value:r.value,updated_at:r.updated_at})});}assert();const pending=local('prefs-dirty',{});if(pending[k]?.updated_at===r.updated_at){delete pending[k];setLocal('prefs-dirty',pending);}}})().finally(()=>prefTask=null);return prefTask.then(()=>{if(uid===userId()&&Object.keys(local('prefs-dirty',{})).length)return syncPreferences();});}
window.tkdCloud={render,userId,storeKey,record,sync,queueNote,runNotes,queueCard,syncCards,queuePreference,syncPreferences,rest,publicRest:(path,options)=>req('/rest/v1/'+path,options)};updateNav();Promise.resolve(startGoogleCallback()).catch(console.warn);window.addEventListener('online',()=>{sync().catch(console.warn);runNotes().catch(console.warn);syncCards().catch(console.warn);syncPreferences().catch(console.warn)});if(session){if(sessionStorage.getItem('tkda-recovery-pending')==='1')recoveryForm();else if(app.querySelector('.study-start'))dashboard();sync().then(()=>{if(app.querySelector('.study-start'))dashboard()}).catch(console.warn);runNotes().catch(console.warn);syncCards().catch(console.warn);syncPreferences().then(()=>{if(app.querySelector('.study-start'))dashboard()}).catch(console.warn);}
})();
