(function () {
  const tabs = {
    bases: 'Bases', blocks: 'Defesas', strikes: 'Ataques', kicks: 'Chutes',
    surfaces: 'Mãos e pés', forms: 'Poomsae', terms: 'Nomes da apostila', guide: 'Guia de leitura'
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

  function diagram(move, label) {
    const { figure, feet } = window.TKDFigures;
    const body = figure(move).replace(/aria-label="[^"]*"/, () => 'aria-label="' + escape(label) + '"');
    return '<div class="wt-figure">' + body + feet(move) + '</div>';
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

  function moveCard(move, library) {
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
      ${diagram(move, moveLabel(move, library))}<p><strong>${name({ ...technique, apostila: moveLabel(move, library) })}</strong></p>
      <dl class="wt-details">${details.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join('')}</dl></section>`;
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
    panel.innerHTML = header + (sheet
      ? `<div class="actions wt-no-print"><button id="wt-study">Voltar ao passo a passo</button>
        <button id="wt-print" class="primary">Imprimir ou salvar em PDF</button></div>
        <div class="wt-grid wt-sheet">${moves.map(move => moveCard(move, data.library)).join('')}</div>${footer}`
      : `<div id="wt-step-card" aria-live="polite">${moveCard(moves[step], data.library)}</div>
        <div class="actions"><button id="wt-prev">Anterior</button><button id="wt-next">Próximo</button></div>
        <label for="wt-step">Etapa da sequência</label>
        <select id="wt-step">${moves.map((move, index) =>
          `<option value="${index}">${move.id === 'J' ? 'Preparação' : escape(move.id)} · ${escape(moveLabel(move, data.library))}</option>`
        ).join('')}</select>
        <div class="actions"><button id="wt-study">Abrir ficha completa</button></div>`) + apostilaSequence(selected);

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
    const select = panel.querySelector('#wt-step');
    const prev = panel.querySelector('#wt-prev');
    const next = panel.querySelector('#wt-next');
    function update(index) {
      step = index;
      select.value = step;
      prev.disabled = step === 0;
      next.disabled = step === moves.length - 1;
      panel.querySelector('#wt-step-card').innerHTML = moveCard(moves[step], data.library);
    }
    prev.onclick = () => update(step - 1);
    next.onclick = () => update(step + 1);
    select.onchange = () => update(Number(select.value));
    update(step);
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
            ${example ? `<button data-example="${escape(key)}">Ver em ${escape(formTitle(example.form))}</button>` : ''}</section>`;
        }).join('')}</div>`;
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

  function showTerms(panel, terms) {
    panel.innerHTML = '<label for="wt-search" class="wt-search-label">Buscar na nomenclatura da apostila</label>' +
      '<input id="wt-search" type="search" placeholder="Ex.: Arê Maki"><div id="wt-results"></div>';
    const search = panel.querySelector('#wt-search');
    const results = panel.querySelector('#wt-results');
    function update() {
      const query = normalize(search.value.trim());
      const groups = new Map();
      for (const term of terms) {
        if (!normalize([term.name, term.pt, term.group].join(' ')).includes(query)) continue;
        if (!groups.has(term.group)) groups.set(term.group, []);
        groups.get(term.group).push(term);
      }
      results.innerHTML = [...groups].map(([group, entries]) => `<section class="wt-note">
        <h3>${escape(group)}</h3><dl>${entries.map(term => `<dt><strong>${escape(term.name)}</strong></dt>
        <dd>${escape(term.pt)} <a href="assets/apostila.pdf#page=${term.page}" target="_blank" rel="noopener">p. ${term.page}</a></dd>`).join('')}</dl>
      </section>`).join('') || '<p role="status">Nenhum termo encontrado.</p>';
    }
    search.oninput = update;
    update();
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
    else if (tab === 'terms') showTerms(panel, data.apostilaTerms);
    else if (tab === 'guide') {
      panel.innerHTML = `<section class="wt-note"><h3>Como ler os diagramas</h3>
        <p>A figura mostra a posição do corpo ao final da etapa. As pegadas mostram os pés vistos de cima.
        A seta indica o sentido para o qual o praticante está voltado. O pé em destaque marca a referência da base.</p>
        <p>As direções têm como referência a frente do Poomsae na preparação.
        Quando um movimento tem várias ações, a ficha usa subdivisões como 8-1 e 8-2 e mantém a ordem da sequência.</p>
        <p>Na aba Poomsae, abra uma ficha completa para consultar a sequência em uma página ou salvar a versão em PDF.</p></section>`;
    } else showTechniques(panel, data);
  }

  window.visualLibrary = async function () {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="wt-library"><p role="status">Carregando a biblioteca…</p></div>';
    const root = app.firstElementChild;
    try {
      render(root, await getData());
    } catch (error) {
      console.error(error);
      root.innerHTML = '<p role="alert">Não foi possível carregar a biblioteca.</p><button>Recarregar</button>';
      root.querySelector('button').onclick = window.visualLibrary;
    }
  };
})();
