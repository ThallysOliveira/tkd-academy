(() => {
  const cloud=window.tkdCloud;
  if(!cloud || !globalThis.crypto?.randomUUID) return;
  let key;
  try {
    key=sessionStorage.getItem('tkda-presence')||crypto.randomUUID();
    sessionStorage.setItem('tkda-presence',key);
  } catch { key=crypto.randomUUID(); }
  let sending=false;
  async function ping() {
    if(sending||document.visibilityState!=='visible'||!navigator.onLine) return;
    sending=true;
    try {
      const request=cloud.userId()?cloud.rest:cloud.publicRest;
      await request('rpc/study_presence_ping',{method:'POST',body:JSON.stringify({session_key:key})});
    } catch { /* Retry on the next interval. */ }
    finally { sending=false; }
  }
  document.addEventListener('visibilitychange',ping);
  window.addEventListener('online',ping);
  setInterval(ping,30000);
  ping();
})();

function showOnlineNow() {
  const cloud=window.tkdCloud,owner=cloud.userId();
  const page=document.createElement('section');
  page.innerHTML='<h2>Online agora</h2><p>Atividade nos últimos dois minutos.</p><button type="button" data-back>Voltar ao painel</button><p role="status"></p><div data-online-accounts></div>';
  app.replaceChildren(page);
  page.querySelector('[data-back]').onclick=staffPanel;
  const status=page.querySelector('[role=status]');
  const list=page.querySelector('[data-online-accounts]');
  const time=new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  async function refresh() {
    if(!page.isConnected||owner!==cloud.userId()) return;
    try {
      const data=await cloud.rest('rpc/study_presence_online',{method:'POST',body:'{}'});
      if(!page.isConnected||owner!==cloud.userId()) return;
      status.textContent=data.accounts.length+' contas ativas · '+data.visitors+' sessões de visitantes';
      list.innerHTML=data.accounts.length?'<ul>'+data.accounts.map(account=>
        '<li><strong>'+esc(account.name)+'</strong> · última atividade às '+esc(time.format(new Date(account.last_seen)))+'</li>'
      ).join('')+'</ul>':'<p>Nenhuma conta ativa nesse intervalo.</p>';
    } catch {
      if(page.isConnected) {
        list.replaceChildren();
        status.textContent='Não foi possível consultar quem está online.';
      }
    }
    if(page.isConnected) setTimeout(refresh,15000);
  }
  refresh();
}
