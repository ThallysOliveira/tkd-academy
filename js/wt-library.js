/* TKD Academy · biblioteca WT/Kukkiwon · curadoria e ilustrações originais.
   Referência de nomenclatura e catalogação: https://github.com/bgovanlu/visualtkd
   Material do VisualTKD não é redistribuído: o repositório consultado não declara licença. */
(function(){
"use strict";
const groups=[
{id:"bases",title:"Bases e posições",ko:"서기",code:"Seogi",note:"Observe o alinhamento dos pés, a direção do tronco e a distribuição do peso."},
{id:"defesas",title:"Defesas",ko:"막기",code:"Makki",note:"A trajetória do braço, a altura e o ponto de chegada determinam a defesa."},
{id:"ataques",title:"Ataques de mão",ko:"지르기 · 치기",code:"Jireugi · Chigi",note:"Alinhe punho e antebraço, controle a distância e retorne à guarda."},
{id:"chutes",title:"Chutes",ko:"차기",code:"Chagi",note:"Treine primeiro a elevação do joelho, a extensão e o recolhimento."}
];
const techniques=[
["bases","Ap seogi","앞서기","Base curta de caminhada","Uma perna adiante, pés apontando predominantemente para frente. Faça passos sem cruzar a linha de equilíbrio.","ap-seogi"],
["bases","Ap kubi","앞굽이","Base frontal longa","Pé da frente adiantado e joelho flexionado; perna de trás estendida, com apoio estável.","ap-kubi"],
["bases","Dwit kubi","뒷굽이","Base recuada","Peso principalmente na perna de trás; atenção ao ângulo dos pés e à direção do quadril.","dwit-kubi"],
["bases","Juchum seogi","주춤서기","Base do cavaleiro","Pés afastados lateralmente, joelhos flexionados, centro do corpo estável.","juchum-seogi"],
["bases","Naranhi seogi","나란히서기","Pés paralelos","Pés paralelos e afastamento confortável, usado em preparação e exercícios básicos.","naranhi-seogi"],
["bases","Moa seogi","모아서기","Pés unidos","Aproxime os pés, mantenha o eixo do corpo ereto e os ombros relaxados.","moa-seogi"],
["bases","Beom seogi","범서기","Base do tigre","A maior parte do peso permanece atrás; o pé dianteiro toca o solo levemente.","beom-seogi"],
["bases","Hakdari seogi","학다리서기","Base da garça","Equilíbrio em uma perna, com o pé livre próximo à perna de apoio.","hakdari-seogi"],
["defesas","Arae makki","아래막기","Defesa baixa","Desvie um ataque à região inferior; a mão termina próxima à lateral baixa do corpo.","low"],
["defesas","Momtong an makki","몸통안막기","Defesa média para dentro","Antebraço desloca-se em direção à linha central do tronco.","inside"],
["defesas","Momtong bakkat makki","몸통바깥막기","Defesa média para fora","Antebraço afasta o ataque para o lado externo do corpo.","outer"],
["defesas","Eolgul makki","얼굴막기","Defesa alta","Proteja a região superior da cabeça com o antebraço, sem obstruir completamente a visão.","high"],
["defesas","Sonnal momtong makki","손날몸통막기","Defesa média com mãos em faca","Posicione as mãos abertas em ação coordenada, mantendo postura e cobertura.","ksblock"],
["defesas","Hansonnal bakkat makki","한손날바깥막기","Defesa externa com uma mão em faca","Trabalhe a trajetória de dentro para fora usando a borda da mão.","ksout"],
["defesas","Batangson momtong an makki","바탕손몸통안막기","Defesa média com base da palma","Empregue a base da mão, com punho alinhado e cotovelo controlado.","palm"],
["ataques","Momtong jireugi","몸통지르기","Soco médio","Avance o punho em linha reta para a altura média; recolha a mão oposta à cintura.","punch"],
["ataques","Eolgul jireugi","얼굴지르기","Soco alto","Direcione o golpe à altura do rosto sem elevar os ombros.","hpunch"],
["ataques","Arae jireugi","아래지르기","Soco baixo","Mantenha o punho alinhado e a base estável ao atacar a altura inferior.","lpunch"],
["ataques","Sonnal mok chigi","손날목치기","Golpe de mão em faca","Golpeie em arco com a borda externa da mão, preservando o alinhamento do punho.","knecks"],
["ataques","Deung jumeok ap chigi","등주먹앞치기","Golpe frontal com dorso do punho","Acelere e recolha o golpe controlando cotovelo e distância.","bfist"],
["chutes","Ap chagi","앞차기","Chute frontal","Eleve o joelho, estenda o pé à frente e recolha antes de apoiar.","ap-chagi"],
["chutes","Dollyeo chagi","돌려차기","Chute circular","Gire o quadril e o pé de apoio antes de estender a perna em arco.","dollyeo-chagi"],
["chutes","Yeop chagi","옆차기","Chute lateral","Eleve o joelho cruzando o centro, estenda pelo lado e recolha.","yeop-chagi"],
["chutes","Dwit chagi","뒤차기","Chute para trás","Gire para observar a direção do alvo antes de estender a perna.","dwit-chagi"],
["chutes","Naeryeo chagi","내려차기","Chute descendente","Eleve a perna e conduza o movimento descendente com controle.","naeryeo-chagi"],
["chutes","Mireo chagi","밀어차기","Chute de empurrar","Projete a planta do pé para frente mantendo o tronco e a base estáveis.","mireo-chagi"],
["chutes","Ttwieo ap chagi","뛰어앞차기","Chute frontal com salto","Coordene impulso, extensão e aterrissagem, inicialmente em baixa altura.","ttwieo-ap-chagi"]
];
const forms=[
["Taegeuk Il Jang","태극 1장","taegeuk/1/","18 movimentos","Céu · início dos fundamentos"],
["Taegeuk I Jang","태극 2장","taegeuk/2/","18 movimentos","Lago · serenidade e firmeza"],
["Taegeuk Sam Jang","태극 3장","taegeuk/3/","20 movimentos","Fogo · energia e intensidade"],
["Taegeuk Sa Jang","태극 4장","taegeuk/4/","20 movimentos","Trovão · força e decisão"],
["Taegeuk O Jang","태극 5장","taegeuk/5/","20 movimentos","Vento · flexibilidade e potência"],
["Taegeuk Yuk Jang","태극 6장","taegeuk/6/","19 movimentos","Água · adaptação e continuidade"],
["Taegeuk Chil Jang","태극 7장","taegeuk/7/","25 movimentos","Montanha · equilíbrio e constância"],
["Taegeuk Pal Jang","태극 8장","taegeuk/8/","24 movimentos","Terra · conclusão do ciclo"],
["Koryo","고려","koryo/","Faixa preta","Determinação e tradição"],
["Keumgang","금강","keumgang/","Faixa preta","Firmeza e resistência"],
["Taebaek","태백","taebaek/","Faixa preta","Luz e grandeza"],
["Pyongwon","평원","pyongwon/","Faixa preta","Planície e expansão"],
["Sipjin","십진","sipjin/","Faixa preta","Dez e ordem"],
["Jitae","지태","jitae/","Faixa preta","Relação com a terra"],
["Cheonkwon","천권","cheonkwon/","Faixa preta","Céu e majestade"],
["Hansu","한수","hansu/","Faixa preta","Água e fluidez"],
["Ilyeo","일여","ilyeo/","Faixa preta","Unidade e harmonia"]
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let current="todos",search="",tab="tecnicas";
function human(i){return {bases:"Bases",defesas:"Defesas",ataques:"Ataques",chutes:"Chutes"}[i]||i}
function figure(type){
 let kick=type==="chutes",block=type==="defesas",stance=type==="bases";
 return '<svg viewBox="0 0 220 155" role="img" aria-label="Esquema didático original da posição de treino" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="155" rx="13" fill="#f0f5f8"/><path d="M26 135H194" stroke="#a8b8cb" stroke-width="2" stroke-dasharray="6 5"/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"><path stroke="#14243b" d="M110 51L108 91"/><path stroke="#00783e" d="M109 91L'+(kick?'158 83':'81 133')+' M109 91L'+(stance?'144 133':kick?'117 134':'143 133')+'"/><path stroke="#cd2e3a" d="'+(block?'M109 60L92 35 M110 61L135 80':kick?'M109 60L89 76 M111 61L133 78':'M109 60L84 87 M111 61L137 85')+'"/></g><circle cx="110" cy="37" r="13" fill="#14243b"/>'+(kick?'<path d="M160 83L181 83" stroke="#cd2e3a" stroke-width="3" stroke-dasharray="4 3"/>':'')+'</svg>'
}
function source(path){return "https://visualtkd.com/"+path}
function nav(){let n=document.getElementById("nav");if(n)n.querySelectorAll("button").forEach(b=>b.id==="visual-nav"?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"))}
function render(){
let app=document.getElementById("app");
if(!app)return;
app.innerHTML='<section class="hero"><small>BIBLIOTECA TÉCNICA · WORLD TAEKWONDO / KUKKIWON</small><h2>Movimentos, bases e Poomsae</h2><p>Estude a nomenclatura coreana e revise os fundamentos com explicações em português.</p></section><div class="wt-tabs" role="group" aria-label="Biblioteca WT"><button data-wt-tab="tecnicas" aria-pressed="'+(tab==="tecnicas")+'">Técnicas e bases</button><button data-wt-tab="poomsae" aria-pressed="'+(tab==="poomsae")+'">Poomsae WT</button><button data-wt-tab="guia" aria-pressed="'+(tab==="guia")+'">Como estudar</button></div><div id="wt-content"></div>';
app.querySelectorAll("[data-wt-tab]").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.wtTab;render()}));content();nav();
}
function content(){
let host=document.getElementById("wt-content");if(!host)return;
if(tab==="guia"){
host.innerHTML='<div class="wt-note"><h3>Orientação para o estudo</h3><p>1. Comece pela base e pelo posicionamento dos pés. 2. Identifique o nome coreano. 3. Observe direção, altura e superfície de contato. 4. Treine com supervisão de um instrutor. 5. Retome o Poomsae correspondente à sua graduação.</p><p>Os esquemas exibidos aqui são ilustrações simplificadas e originais da TKD Academy, <strong>não substituem uma demonstração técnica</strong>.</p></div><div class="wt-note"><h3>Referência VisualTKD</h3><p>O projeto <a href="https://github.com/bgovanlu/visualtkd" target="_blank" rel="noopener noreferrer">VisualTKD, de bgovanlu</a>, documenta sequências Kukkiwon e também formas ITF. Nesta plataforma, priorizamos WT. As ilustrações e arquivos do projeto original não foram copiados, pois o repositório não informa licença de redistribuição.</p><p>A atribuição e o acesso ao material de referência permanecem disponíveis nos cartões de técnicas e Poomsae.</p></div>';
return;
}
if(tab==="poomsae"){
host.innerHTML='<p class="wt-lead">Os 8 Taegeuk e os 9 Poomsae de faixas pretas. As exigências por faixa seguem a apostila da equipe, não uma correspondência genérica.</p><div class="wt-grid">'+forms.map((f,i)=>'<article class="wt-item"><span class="wt-pill">'+(i<8?'Taegeuk · '+(i+1)+'/8':'Faixas pretas')+'</span><h3>'+esc(f[0])+'</h3><div class="wt-ko">'+esc(f[1])+'</div><p>'+esc(f[4])+'</p><small>'+esc(f[3])+'</small><p><a class="wt-action" href="'+source(f[2])+'" target="_blank" rel="noopener noreferrer" aria-label="Consultar diagramas no VisualTKD de '+esc(f[0])+'">Consultar diagrama no VisualTKD ↗</a></p></article>').join('')+'</div>';
return;
}
const types=[["todos","Todas"],...groups.map(g=>[g.id,g.title])];
let filtered=techniques.filter(t=>(current==="todos"||t[0]===current)&&[t[1],t[2],t[3],t[4]].join(" ").toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR")));
host.innerHTML='<div class="wt-controls"><label class="wt-search-label" for="wt-search">Buscar técnica ou nome coreano</label><input id="wt-search" type="search" autocomplete="off" placeholder="Ex.: Ap Kubi, Arae Makki, chute..." value="'+esc(search)+'"><div class="wt-filters" role="group" aria-label="Filtrar técnicas">'+types.map(t=>'<button data-wt-group="'+t[0]+'" aria-pressed="'+(current===t[0])+'">'+esc(t[1])+'</button>').join('')+'</div></div><p class="wt-count" aria-live="polite">'+filtered.length+' técnicas selecionadas · Ilustrações esquemáticas</p><div class="wt-grid">'+filtered.map(t=>'<article class="wt-item"><div class="wt-figure">'+figure(t[0])+'</div><span class="wt-pill">'+human(t[0])+'</span><h3>'+esc(t[1])+'</h3><div class="wt-ko" lang="ko">'+esc(t[2])+'</div><strong>'+esc(t[3])+'</strong><p>'+esc(t[4])+'</p><a class="wt-action" href="'+source("library/"+({bases:"stances",defesas:"blocks",ataques:"strikes",chutes:"kicks"}[t[0]])+"/#"+t[5])+'" target="_blank" rel="noopener noreferrer">Consultar demonstração VisualTKD ↗</a></article>').join('')+'</div>'+(filtered.length?'':'<p>Nenhuma técnica encontrada. Ajuste o filtro ou a pesquisa.</p>');
let el=document.getElementById("wt-search");if(el)el.addEventListener("input",e=>{search=e.target.value;let s=e.target.selectionStart;content();let x=document.getElementById("wt-search");x.focus();try{x.setSelectionRange(s,s)}catch(_){}});
host.querySelectorAll("[data-wt-group]").forEach(b=>b.addEventListener("click",()=>{current=b.dataset.wtGroup;content()}));
}
window.visualLibrary=function(){tab="tecnicas";current="todos";search="";render()};
})();
