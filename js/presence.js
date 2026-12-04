(() => {
  const cloud=window.tkdCloud;
  if(!cloud || !globalThis.crypto?.randomUUID) return;
  let key;
  try {
    key=sessionStorage.getItem('tkda-presence')||crypto.randomUUID();
    sessionStorage.setItem('tkda-presence',key);
  } catch { key=crypto.randomUUID(); }
  let sending=false, countedDay='';
  const localDate=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'});
  async function countAccess(request){
    if(location.pathname==='/admin')return;
    const day=localDate.format(new Date());
    if(countedDay===day)return;
    await request('rpc/record_study_access',{method:'POST',body:JSON.stringify({session_key:key})});
    countedDay=day;
  }
  async function ping() {
    if(sending||document.visibilityState!=='visible'||!navigator.onLine) return;
    sending=true;
    try {
      const request=cloud.userId()?cloud.rest:cloud.publicRest;
      const presence=request('rpc/study_presence_ping',{method:'POST',body:JSON.stringify({session_key:key})});
      await Promise.allSettled([presence,countAccess(request)]);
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

async function showStudyAccessReport() {
  const page=opsPage('Acessos dos últimos 30 dias',staffPanel);
  const content=page.querySelector('.content');
  const number=new Intl.NumberFormat('pt-BR');
  const date=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeZone:'America/Sao_Paulo'});
  const retry=document.createElement('button');
  retry.type='button';
  retry.textContent='Atualizar';
  page.append(retry);
  async function refresh(){
    retry.disabled=true;
    opsStatus(page,'Consultando acessos…');
    try{
      const report=await opsRpc('study_access_report',{});
      if(!page.isConnected)return;
      const totals=report.days.reduce((sum,day)=>({
        guest:sum.guest+day.guest,signed_in:sum.signed_in+day.signed_in
      }),{guest:0,signed_in:0});
      const metrics=[['Acessos registrados',totals.guest+totals.signed_in],['Com conta',totals.signed_in],['Como visitante',totals.guest]];
      const cards=metrics.map(([label,value])=>
        '<div class="col"><div class="tile h-100 border"><small>'+label+'</small><h3 class="mb-0">'+number.format(value)+'</h3></div></div>'
      ).join('');
      const rows=report.days.map(day=>
        '<tr><th scope="row">'+date.format(new Date(day.day+'T12:00:00Z'))+'</th><td>'+number.format(day.guest+day.signed_in)+'</td><td>'+number.format(day.signed_in)+'</td><td>'+number.format(day.guest)+'</td></tr>'
      ).join('');
      content.innerHTML='<p>Uma sessão do Centro de Estudos conta uma vez por dia. Recarregar a mesma aba mantém a sessão.</p>'+
        (report.days.length<30?'<p>Histórico disponível desde '+date.format(new Date(report.started_at))+'.</p>':'')+
        '<div class="row row-cols-1 row-cols-sm-3 g-2 mb-3">'+cards+'</div>'+
        '<div class="table-responsive"><table class="table table-sm study-access-table" ><caption>Acessos por dia · horário de Brasília</caption><thead><tr><th scope="col">Dia</th><th scope="col">Total</th><th scope="col">Com conta</th><th scope="col">Visitante</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
      opsStatus(page,'');
    } catch {
      if(page.isConnected)opsStatus(page,'Não foi possível carregar os acessos. Tente atualizar.');
    } finally { retry.disabled=false; }
  }
  retry.onclick=refresh;
  await refresh();
}
