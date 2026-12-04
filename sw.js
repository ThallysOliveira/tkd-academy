// Cache only explicitly listed public study files. Never cache auth/API responses.
const CACHE='tkda-study-v73';
const FILES=["/css/bootstrap-ui.css?v=1","/js/bootstrap-ui.js?v=1","/css/admin-ui.css?v=2","/css/bootstrap-5.3.9.min.css","/css/study-ui.css?v=boas-vindas32","/novidades.json","/css/communication.css?v=avisos-foto1","/js/communication.js?v=acessos30","/js/presence.js?v=acessos30","/js/live-quiz.js?v=trilha-turma","/","/css/style.css?v=admin-gestao2","/css/oral-exam.css","/js/data.js?v=832","/js/supplementary-questions.js?v=2","/js/quiz.js?v=compacto1","/js/learning.js?v=trilha-turma","/js/study-search.js?v=6","/js/platform.js?v=boas-vindas32","/visualtkd/renderer.js","/js/native-library.js?v=motion22","/js/oral-exam.js?v=3","/js/install.js?v=admin-instalado","/js/account.js?v=atendimento28","/js/study-posts.js?v=5","/js/staff-panel.js?v=menu-admin1","/js/navigation.js?v=1","/js/managed-content.js?v=1","/js/content-admin.js?v=menu-admin1","/js/study-info.js?v=novidades29","/js/study-maintenance.js?v=2","/js/academy-library.js?v=compacto1","/js/motion-3d.js?v=motion24","/js/motion-catalog.js?v=review1","/assets/app-icon.svg","/manifest.webmanifest","/visualtkd/native.json","/assets/apostila.pdf"];
const allowed=new Set(FILES);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(x=>new Request(x,{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('tkda-study-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
async function localResponse(cache,req,url){const full=await cache.match(url.pathname+url.search);if(!full)return null;const range=req.headers.get('range');if(!range||url.pathname!=='/assets/apostila.pdf')return full;const bytes=await full.arrayBuffer(),m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});let start=m[1]?Number(m[1]):Math.max(0,bytes.byteLength-Number(m[2])),end=m[1]&&m[2]?Math.min(Number(m[2]),bytes.byteLength-1):bytes.byteLength-1;if(start>end||start>=bytes.byteLength)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'application/pdf','Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Accept-Ranges':'bytes','Content-Length':String(end-start+1)}});}
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||req.headers.has('authorization'))return;const key=url.pathname+url.search;const root=req.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html')&&!url.search;if(!root&&!allowed.has(key))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(req);if(r.ok)return r;throw Error('Rede indisponível')}catch{if(root)return (await cache.match('/'))||Response.error();return (await localResponse(cache,req,url))||Response.error();}})());});
self.addEventListener('push',event=>{
  if(!event.data)return;
  const data=event.data.json();
  event.waitUntil(self.registration.showNotification(data.title,{body:data.body,data:{support:data.kind==='support'},tag:(data.kind==='support'?'tkd-support-':'tkd-notice-')+data.id,icon:'/assets/app-icon.svg'}));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const client=windows.find(w=>new URL(w.url).origin===self.location.origin);
    const support=event.notification.data?.support===true;
    if(client){await client.focus();client.postMessage(support?'open-support':'open-notices');return}
    await self.clients.openWindow(self.location.hostname==='tkdacademy-admin.vercel.app'?'/admin?avisos=1':support?'/?suporte=1':'/?avisos=1');
  })());
});
