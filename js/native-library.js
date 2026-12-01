(function () {
  const tabs = {
    bases: 'Bases', blocks: 'Defesas', strikes: 'Ataques', kicks: 'Chutes',
    surfaces: 'Mãos e pés', forms: 'Poomsae', saju: 'Sajus', history: 'História', guide: 'Guia de leitura'
  };
  const directions = {
    ga: 'frente', na: 'trás', da: 'esquerda', ra: 'direita',
    gada: 'diagonal à frente e à esquerda', gara: 'diagonal à frente e à direita',
    nada: 'diagonal para trás e à esquerda', nara: 'diagonal para trás e à direita'
  };
  const side = { L: 'esquerda', R: 'direita' };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  let loadData;
  let tab = 'bases';
  let selected;
  let step = 0;
  let sheet = false;

  function getData() {
    if (!loadData) {
      loadData = fetch('visualtkd/native.json').then(response => {
        if (!response.ok) throw new Error('Biblioteca indisponível');
        return response.json();
      }).catch(error => {
        loadData = undefined;
        throw error;
      });
    }
    return loadData;
  }

  function diagram(move, label, options, footprint) {
    const { figure, feet } = window.TKDFigures;
    const body = figure(move, options).replace(/aria-label="[^"]*"/, () => 'aria-label="' + escape(label) + '"');
    return '<div class="wt-figure">' + body + (footprint || feet(move)) + '</div>';
  }

  function name(entry) {
    return escape(entry.apostila || entry.name) + ' <small>' + escape(entry.pt) + '</small>';
  }

  function formTitle(form) {
    return form.apostila?.title || form.title;
  }

  function moveLabel(move, library) {
    if (move.tech === 'punch' && move.note === 'bandae') return 'Montong Bande Thirigui';
    if (move.tech === 'punch' && move.note === 'baro') return 'Montong Baro Thirigui';
    const technique = library.techniques[move.tech];
    return technique.apostila || technique.name;
  }

  function apostilaSequence(form) {
    if (!form.apostila) return '';
    const { page, moves } = form.apostila;
    return `<details class="wt-note"><summary>Sequência e nomes na apostila</summary>
      <p>A apostila agrupa algumas ações de forma diferente. Os números abaixo seguem o PDF.</p>
      <ol>${moves.map(([number, label]) => `<li value="${escape(number)}">${escape(label)}</li>`).join('')}</ol>
      <a href="assets/apostila.pdf#page=${page}" target="_blank" rel="noopener">Abrir apostila · página ${page}</a></details>`;
  }

  function moveCard(move, library, options, footprint) {
    const technique = library.techniques[move.tech];
    const position = library.stances[move.stance];
    const base = position?.see ? undefined : position;
    const heading = move.id === 'J' ? 'Preparação' : 'Movimento ' + escape(move.id);
    const direction = directions[move.dir.replace(/\d+$/, '')];
    const facing = move.id === 'J' ? 'frente' : direction;
    const details = [
      base && ['Base', name(base)],
      side[move.lead] && [position?.see ? 'Perna da técnica' : 'Perna de referência', side[move.lead]],
      side[move.hand] && ['Mão da técnica', side[move.hand]],
      facing && ['Orientação', facing],
      move.kihap && ['Comando', 'Ki Rab (Kihap · grito)']
    ].filter(Boolean);
    return `<section class="wt-item"><h3>${heading}</h3>
      ${diagram(move, moveLabel(move, library), options, footprint)}<p><strong>${name({ ...technique, apostila: moveLabel(move, library) })}</strong></p>
      <dl class="wt-details">${details.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join('')}</dl></section>`;
  }

  function floorMap(form, index) {
    const current = form.moves[index];
    const [x, y] = form.pos[current.id];
    const vector = window.TKDFigures.FW.DIRV[current.dir];
    const angle = Math.atan2(vector[1], vector[0]) * 180 / Math.PI;
    const trail = form.moves.slice(0, index + 1).map(move => form.pos[move.id].join(',')).join(' ');
    return `<svg class="flplan" viewBox="-8 -8 116 76" role="img" aria-label="Trajeto do Poomsae">
      <path class="floor" d="${escape(form.floor?.map || 'M4 8H96M4 30H96M4 52H96M50 8V52')}"/>
      <polyline class="trail" points="${trail}"/>
      <g class="dots">${form.moves.map((move, i) => {
        const [px, py] = form.pos[move.id];
        return `<circle data-step="${i}" cx="${px}" cy="${py}" r="${i === index ? 3.1 : 1.6}" class="${i === index ? 'you' : i < index ? 'been' : 'todo'}"><title>${escape(move.id === 'J' ? 'Preparação' : 'Movimento ' + move.id)}</title></circle>`;
      }).join('')}</g>
      <path d="M${x} ${y} l7.5 0" transform="rotate(${angle} ${x} ${y})" class="face"/>
      <text class="id" x="${x}" y="${y - 6}">${escape(current.id === 'J' ? 'Preparação' : current.id)}</text>
    </svg>`;
  }

  function carryOptions(moves, index, mode) {
    function carries(i) {
      if (i < 1) return false;
      const previous = moves[i - 1];
      const current = moves[i];
      return current.carry !== false && !['ready', 'kick', 'skick', 'rkick', 'knee'].includes(current.stance)
        && ['stance', 'lead', 'dir', 'view', 'face'].every(key => current[key] === previous[key]);
    }
    if (mode === 'carry' && carries(index)) return { fade: true, from: moves[index - 1] };
    if (mode === 'inset' && carries(index)) return { crop: true };
    if (mode !== 'combined') return {};
    let start = index;
    let end = index;
    while (carries(start)) start--;
    while (end + 1 < moves.length && carries(end + 1)) end++;
    const group = moves.slice(start, end + 1);
    return group.length > 1 ? { ghosts: group.filter(move => move !== moves[index]),
      badges: group.map(move => ({ m: move, label: move.id, on: move === moves[index] })) } : {};
  }

  function studyControls(panel, form, library) {
    const { moves } = form;
    const figures = window.TKDFigures;
    const simulation = figures.FW.simulate(moves);
    const select = panel.querySelector('#wt-step');
    const prev = panel.querySelector('#wt-prev');
    const next = panel.querySelector('#wt-next');
    const play = panel.querySelector('#wt-play');
    const speed = panel.querySelector('#wt-speed');
    const view = panel.querySelector('#wt-view');
    const style = panel.querySelector('#wt-style');
    const belt = panel.querySelector('#wt-belt');
    const stage = panel.querySelector('#wt-step-card');
    const mirror = panel.querySelector('#wt-mirror');
    const audio = panel.querySelector('#wt-audio');
    mirror.onchange=()=>stage.classList.toggle('study-mirror',mirror.checked);
    audio.onclick=()=>{const technique=library.techniques[moves[step].tech];if(technique?.ko)speakStudy(technique.ko);else alert('Pronúncia coreana indisponível para esta etapa.');};
    const board = panel.querySelector('#wt-board');
    const boardButtons = [...board.querySelectorAll('button')];
    const map = panel.querySelector('#wt-map');
    let timer;
    let touchStart;

    function update(index) {
      step = Math.max(0, Math.min(index, moves.length - 1));
      select.value = step;
      prev.disabled = step === 0;
      next.disabled = step === moves.length - 1;
      const footwork = view.value === 'feet';
      const options = carryOptions(moves, step, style.value);
      figures.setBelt(belt.value);
      stage.innerHTML = moveCard(moves[step], library, options,
        footwork ? figures.FWDRAW.glyph(simulation, step, moves) : undefined);
      const showBoard = view.value === 'board';
      board.hidden = !showBoard;
      if (showBoard) boardButtons.forEach((button, i) => {
        const move = moves[i];
        button.innerHTML = figures.figure(move, carryOptions(moves, i, style.value)) + escape(move.id === 'J' ? 'Preparação' : move.id);
        button.setAttribute('aria-current', i === step ? 'step' : 'false');
      });
      figures.setBelt('black');
      panel.querySelector('#wt-progress').value = step + 1;
      map.hidden = !['floor', 'feet'].includes(view.value);
      if (!map.hidden) map.innerHTML = footwork ? figures.FWDRAW.plan(simulation, moves) : floorMap(form, step);
      if (footwork) figures.FWDRAW.mark(map.querySelector('svg'), simulation, step);
    }

    function stop() {
      clearInterval(timer);
      timer = undefined;
      play.textContent = 'Reproduzir';
    }
    function navigate(index) {
      stop();
      update(index);
    }
    play.onclick = () => {
      if (timer) { stop(); return; }
      if (step === moves.length - 1) update(0);
      play.textContent = 'Pausar';
      timer = setInterval(() => {
        if (!play.isConnected || step === moves.length - 1) { stop(); return; }
        update(step + 1);
        if (step === moves.length - 1) stop();
      }, Number(speed.value));
    };
    prev.onclick = () => navigate(step - 1);
    next.onclick = () => navigate(step + 1);
    select.onchange = () => navigate(Number(select.value));
    speed.onchange = () => { if (timer) { stop(); play.click(); } };
    view.onchange = style.onchange = belt.onchange = () => update(step);
    map.onclick = event => {
      const target = event.target.closest('[data-step], [data-i], [data-is]');
      if (target) navigate(Number(target.dataset.step ?? target.dataset.i ?? target.dataset.is.split(' ')[0]));
    };
    boardButtons.forEach((button, index) => button.onclick = () => navigate(index));
    stage.onpointerdown = event => { if (event.pointerType === 'touch') touchStart = event.clientX; };
    stage.onpointerup = event => {
      if (touchStart === undefined) return;
      const delta = event.clientX - touchStart;
      touchStart = undefined;
      if (Math.abs(delta) > 45) navigate(step + (delta < 0 ? 1 : -1));
    };
    stage.onpointercancel = () => { touchStart = undefined; };
    stage.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      navigate(step + (event.key === 'ArrowRight' ? 1 : -1));
    };
    update(step);
  }

  function poomsaeVideos(form) {
    const verifiedVideos = {
      'taegeuk/7': 'https://www.youtube.com/watch?v=e9wKQiNwC-s',
      'taegeuk/8': 'https://www.youtube.com/watch?v=XMh2bV3z_28',
      keumgang: 'https://www.youtube.com/watch?v=CRGVSOmaQaY',
      taebaek: 'https://www.youtube.com/watch?v=D2UeYOCpnS8',
      pyongwon: 'https://www.youtube.com/watch?v=sa8CvBm8cPE'
    };
    const video = verifiedVideos[form.slug] || form.refs.find(ref =>
      ref.kind === 'yt' && ref.url.startsWith('https://www.youtube.com/watch?v='))?.url;
    const videoId = video && new URL(video).searchParams.get('v');
    return `<div class="actions wt-no-print">
      ${videoId ? `<button type="button" class="primary" id="wt-video-toggle" data-video="${escape(videoId)}" aria-controls="wt-video-player" aria-expanded="false">▶ Assistir à demonstração</button>
      <a href="${escape(video)}" target="_blank" rel="noopener">Abrir no YouTube</a>` : ''}
    </div>${videoId ? '<div class="wt-no-print" id="wt-video-player" hidden></div>' : ''}`;
  }

  function bindVideo(panel, form) {
    const toggle = panel.querySelector('#wt-video-toggle');
    if (!toggle) return;
    const player = panel.querySelector('#wt-video-player');
    toggle.onclick = () => {
      if (!player.hidden) {
        player.replaceChildren();
        player.hidden = true;
      } else {
        const frame = document.createElement('iframe');
        frame.title = 'Demonstração de ' + formTitle(form);
        frame.style.cssText = 'display:block;width:100%;height:auto;min-height:200px;aspect-ratio:16/9;border:0;margin:12px 0';
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(toggle.dataset.video) + '?autoplay=1';
        player.replaceChildren(frame);
        player.hidden = false;
      }
      toggle.setAttribute('aria-expanded', String(!player.hidden));
      toggle.textContent = player.hidden ? '▶ Assistir à demonstração' : 'Fechar vídeo';
    };
  }

  function showForms(panel, data) {
    if (!selected) {
      panel.innerHTML = '<div class="wt-grid">' + data.forms.map((form, index) =>
        `<button class="wt-item wt-form" data-form="${index}"><small>${index < 8 ? 'Taegeuk' : 'Faixa preta'}</small>
        <h3>${escape(formTitle(form))}</h3><span lang="ko">${escape(form.ko)}</span> · ${form.movements} movimentos</button>`
      ).join('') + '</div>';
      panel.querySelectorAll('[data-form]').forEach(button => button.onclick = () => {
        selected = data.forms[Number(button.dataset.form)];
        step = 0;
        showForms(panel, data);
        panel.querySelector('h2').focus();
      });
      return;
    }

    const { moves, ko, movements } = selected;
    const header = `<button id="wt-back">← Todos os Poomsae</button>
      <h2 tabindex="-1">${escape(formTitle(selected))}</h2><p><span lang="ko">${escape(ko)}</span> · ${movements} movimentos</p>`;
    const footer = '<p>Ao comando <strong>Parô</strong>, retorne à posição de preparação.</p>';
    panel.innerHTML = header + '<button id="wt-captures" class="wt-no-print">Capturas relacionadas</button>' + poomsaeVideos(selected) + (sheet
      ? `<div class="actions wt-no-print"><button id="wt-study">Voltar ao passo a passo</button>
        <button id="wt-print" class="primary">Imprimir ou salvar em PDF</button></div>
        <div class="wt-grid wt-sheet">${moves.map(move => moveCard(move, data.library)).join('')}</div>${footer}`
      : `<div class="wt-controls-row">
          <label>Visualização <select id="wt-view"><option value="cards">Passo a passo</option><option value="board">Painel de movimentos</option><option value="floor">Trajeto no chão</option><option value="feet">Simulador de pegadas</option></select></label>
          <label>Figuras <select id="wt-style"><option value="full">Completas</option><option value="carry">Transição de braços</option><option value="combined">Combinadas</option><option value="inset">Detalhe dos braços</option></select></label>
          <label>Faixa da figura <select id="wt-belt"><option value="black">Preta</option><option value="white">Branca</option><option value="yellow">Amarela</option><option value="green">Verde</option><option value="blue">Azul</option><option value="red">Vermelha</option></select></label>
        </div>
        <div id="wt-map" class="wt-map" hidden></div>
        <div id="wt-board" class="wt-board" hidden>${moves.map(move =>
          `<button type="button" aria-label="${escape((move.id === 'J' ? 'Preparação' : 'Movimento ' + move.id) + ' · ' + moveLabel(move, data.library))}"></button>`).join('')}</div>
        <div class="study-visual-tools wt-no-print"><label><input id="wt-mirror" type="checkbox"> Espelhar figura</label><button id="wt-audio" type="button">Ouvir técnica</button></div><small>O espelhamento altera somente a figura, não a sequência nem os nomes de lados.</small><div id="wt-step-card" tabindex="0" aria-label="Diagrama da etapa. Use as setas para avançar ou voltar." aria-live="polite"></div>
        <progress id="wt-progress" max="${moves.length}" aria-label="Progresso na sequência"></progress>
        <div class="actions"><button id="wt-prev">Anterior</button><button id="wt-play" class="primary">Reproduzir</button><button id="wt-next">Próximo</button></div>
        <label for="wt-speed">Velocidade</label><select id="wt-speed"><option value="3000">Lenta</option><option value="1900" selected>Normal</option><option value="950">Rápida</option></select>
        <label for="wt-step">Etapa da sequência</label>
        <select id="wt-step">${moves.map((move, index) =>
          `<option value="${index}">${move.id === 'J' ? 'Preparação' : escape(move.id)} · ${escape(moveLabel(move, data.library))}</option>`
        ).join('')}</select>
        <div class="actions"><button id="wt-study">Abrir ficha completa</button></div>`) + apostilaSequence(selected) +
      `<details class="wt-note"><summary>Vídeos e referências oficiais</summary><ul>${selected.refs.map(ref =>
        `<li><a href="${escape(ref.url)}" target="_blank" rel="noopener">${({ yt: 'Vídeo ou canal oficial', kuk: 'Kukkiwon', wt: 'World Taekwondo' })[ref.kind] || 'Material de referência'}</a></li>`).join('')}</ul></details>`;

    bindVideo(panel, selected);
    panel.querySelector('#wt-captures').onclick=()=>motionCatalog('form:'+selected.slug);
    panel.querySelector('#wt-back').onclick = () => {
      const index = data.forms.indexOf(selected);
      selected = undefined;
      sheet = false;
      showForms(panel, data);
      panel.querySelector(`[data-form="${index}"]`).focus();
    };
    panel.querySelector('#wt-study').onclick = () => {
      sheet = !sheet;
      showForms(panel, data);
      panel.querySelector('#wt-study').focus();
    };
    if (sheet) {
      panel.querySelector('#wt-print').onclick = () => window.print();
      return;
    }
    studyControls(panel, selected, data.library);
  }

  function showTechniques(panel, data) {
    const { library, forms } = data;
    const entries = Object.entries(tab === 'bases' ? library.stances :
      tab === 'surfaces' ? library.surfaces : library.techniques).filter(([, item]) =>
      tab === 'bases' ? !item.see : tab === 'surfaces' || item.family === tab);
    const examples = new Map();
    for (const form of forms) {
      for (const move of form.moves) {
        const key = tab === 'bases' ? move.stance :
          tab === 'surfaces' ? library.techniques[move.tech].surface : move.tech;
        if (!examples.has(key)) examples.set(key, []);
        examples.get(key).push({ form, move });
      }
    }

    panel.innerHTML = '<label for="wt-search" class="wt-search-label">Pesquisar por nome em português ou coreano</label>' +
      '<input id="wt-search" type="search" placeholder="Ex.: defesa baixa"><div id="wt-results"></div>';
    const search = panel.querySelector('#wt-search');
    const results = panel.querySelector('#wt-results');
    function update() {
      const query = normalize(search.value.trim());
      const filtered = entries.filter(([, item]) => normalize([item.pt, item.apostila, item.aliases, item.name, item.ko].join(' ')).includes(query));
      results.innerHTML = `<p class="wt-count" role="status">${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}</p>
        <div class="wt-grid">${filtered.map(([key, item]) => {
          const matches = examples.get(key) ?? [];
          const example = matches.find(({ move }) => move.view === 'side') ?? matches[0];
          return `<section class="wt-item">${example ? diagram(example.move, item.pt) : ''}
            <h3>${name(item)}</h3><p class="wt-ko" lang="ko">${escape(item.ko)}</p>
            ${example ? `<button data-example="${escape(key)}">Ver em ${escape(formTitle(example.form))}</button>` : ''} ${tab!=='surfaces'?`<button data-motion-association="${escape((tab==='bases'?'stance:':'tech:')+key)}">Capturas relacionadas</button>`:''}</section>`;
        }).join('')}</div>`;
      results.querySelectorAll('[data-motion-association]').forEach(button=>button.onclick=()=>motionCatalog(button.dataset.motionAssociation));
      results.querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
        const matches = examples.get(button.dataset.example);
        const example = matches.find(({ move }) => move.view === 'side') ?? matches[0];
        tab = 'forms';
        selected = example.form;
        step = selected.moves.indexOf(example.move);
        const root = panel.closest('.wt-library');
        render(root, data);
        root.querySelector('#wt-panel h2').focus();
      });
    }
    search.oninput = update;
    update();
  }

  function showSajus(panel, data) {
    const exercises = [
      { name: 'Saju Ap Tchagui', gub: 10, page: 10, techniques: ['kick'],
        description: 'Em Narani Sogui, faça Ap Tchagui nas quatro direções. A apostila indica Timiom Dul Bal Ap Tchagui no final.' },
      { name: 'Saju Arê Maki', gub: 10, page: 10, techniques: ['low', 'punch'],
        description: 'Em Ap Kubi, a sequência combina Arê Maki e Montong Bande Tchirigui nas quatro direções.' },
      { name: 'Saju Monton Maki', gub: 9, page: 11, techniques: ['inside', 'punch'],
        description: 'Em Ap Kubi, a sequência combina Monton Maki e Montong Bande Tchirigui nas quatro direções.' },
      { name: 'Saju Olgul Maki', gub: 9, page: 11, techniques: ['high', 'punch'],
        description: 'Em Ap Kubi, a sequência combina Olgul Maki e Montong Bande Tchirigui nas quatro direções.' }
    ];
    panel.innerHTML = `<h2>Sajus</h2><p>Exercícios nas quatro direções, conforme a Apostila TKD 2023.</p>
      <div class="wt-grid">${exercises.map(exercise => `<section class="wt-item">
        <small>${exercise.gub}º Gub · Faixa ${exercise.gub === 10 ? 'branca' : 'cinza'}</small>
        <h3>${exercise.name}</h3><p>${exercise.description}</p>
        <details><summary>Ver diagramas de referência</summary>
          <p>Os desenhos ilustram as técnicas de um Poomsae. A apostila descreve o exercício sem indicar a ordem das direções.</p>
          ${exercise.techniques.map(key => {
            const technique = data.library.techniques[key];
            const example = data.forms[0].moves.find(move => move.tech === key &&
              (key !== 'punch' || move.note === 'bandae'));
            return example ? `<p><strong>${name(technique)}</strong></p>${diagram(example, technique.apostila || technique.name)}` : '';
          }).join('')}
        </details>
        <p><a href="assets/apostila.pdf#page=${exercise.page}" target="_blank" rel="noopener">Abrir apostila · página ${exercise.page}</a></p>
      </section>`).join('')}</div>`;
  }

  function render(root, data) {
    root.innerHTML = `<div class="hero"><small>WT / KUKKIWON</small><h2>Biblioteca de movimentos</h2>
      <p>Consulte as técnicas, acompanhe os Poomsae e imprima fichas de estudo.</p></div>
      <div class="wt-tabs" role="group" aria-label="Seções da biblioteca">${Object.entries(tabs).map(([key, label]) =>
        `<button data-tab="${key}" aria-pressed="${tab === key}">${label}</button>`).join('')}</div>
      <div id="wt-panel"></div>`;
    const panel = root.querySelector('#wt-panel');
    root.querySelectorAll('[data-tab]').forEach(button => button.onclick = () => {
      tab = button.dataset.tab;
      selected = undefined;
      step = 0;
      sheet = false;
      render(root, data);
      root.querySelector(`[data-tab="${tab}"]`).focus();
    });
    if (tab === 'forms') showForms(panel, data);
    else if (tab === 'saju') showSajus(panel, data);
    else if (tab === 'guide') {
      panel.innerHTML = `<section class="wt-note"><h3>Como ler os diagramas</h3>
        <p>A figura mostra a posição do corpo ao final da etapa. As pegadas mostram os pés vistos de cima.
        A seta indica o sentido para o qual o praticante está voltado. O pé em destaque marca a referência da base.</p>
        <p>As direções têm como referência a frente do Poomsae na preparação.
        Quando um movimento tem várias ações, a ficha usa subdivisões como 8-1 e 8-2 e mantém a ordem da sequência.</p>
        <p>Na aba Poomsae, abra uma ficha completa para consultar a sequência em uma página ou salvar a versão em PDF.</p></section>`;
     } else if (tab === 'history') {
      panel.innerHTML = `<section class="wt-note"><h3>História das formas do Taekwondo</h3>
        <p>O Taekwondo moderno se desenvolveu a partir de escolas coreanas conhecidas como <i>kwans</i>. As formas usadas no ensino mudaram à medida que as escolas e entidades passaram a organizar currículos próprios.</p>
        <h3>Palgwae e Taegeuk</h3><p>As séries Palgwae e Taegeuk fazem referência aos oito trigramas. As oito formas Taegeuk organizam o estudo para as graduações coloridas no currículo Kukkiwon. A apostila da TKD Academy usa a grafia Teguk.</p>
        <h3>Formas de faixa preta</h3><p>De Koryo a Ilyeo, cada forma tem um nome e um trajeto próprios. No módulo Poomsae, você pode consultar o desenho do trajeto e as referências oficiais de cada forma.</p></section>`;
    } else showTechniques(panel, data);
  }

  window.visualLibrary = async function (slug) {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="wt-library"><p role="status">Carregando a biblioteca…</p></div>';
    const root = app.firstElementChild;
    try {
      const data=await getData();
      if(!root.isConnected)return;
      if(typeof slug==='string'){const form=data.forms.find(f=>f.slug===slug);if(form){tab='forms';selected=form;step=0;sheet=false;}}
      render(root,data);
    } catch (error) {
      console.error(error);
      root.innerHTML = '<p role="alert">Não foi possível carregar a biblioteca.</p><button>Recarregar</button>';
      root.querySelector('button').onclick = window.visualLibrary;
    }
  };
})();
