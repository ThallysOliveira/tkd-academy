(function () {
  const bases = {
    close: ['Moa Sogui', 'Môa Sôgui'],
    ready: ['Narani Sogui', 'Naráni Sôgui'],
    walk: ['Ap Sogui', 'Áp Sôgui']
  };
  const questions = [
    { text: 'Toque no desenho que mostra Moa Sogui.', spoken: 'Toque no desenho que mostra Môa Sôgui.', choices: ['ready', 'close'], answer: ['close'] },
    { text: 'Qual desenho mostra Narani Sogui?', spoken: 'Qual desenho mostra Naráni Sôgui?', choices: ['ready', 'walk'], answer: ['ready'] },
    { text: 'Qual desenho mostra Ap Sogui?', spoken: 'Qual desenho mostra Áp Sôgui?', choices: ['close', 'walk'], answer: ['walk'] },
    { text: 'Toque primeiro em Narani Sogui e depois em Moa Sogui.', spoken: 'Toque primeiro em Naráni Sôgui e depois em Môa Sôgui.', choices: ['close', 'ready'], answer: ['ready', 'close'] },
    { text: 'Toque nos quatro lados ao redor do personagem.', choices: ['top', 'left', 'center', 'right', 'bottom'], answer: ['top', 'left', 'right', 'bottom'], directions: true }
  ];
  const directionLabels = { top: 'Alvo acima', left: 'Alvo à esquerda', center: 'Personagem no centro', right: 'Alvo à direita', bottom: 'Alvo abaixo' };

  function figure(stance) {
    const move = { stance, tech: 'junbi', view: stance === 'walk' ? 'side' : 'front', face: 'R', lead: 'L', dir: 'na' };
    const engine = window.TKDFigures;
    return engine.figure(move) + engine.feet(move);
  }

  window.oralExam = function () {
    const app = document.getElementById('app');
    app.innerHTML = `<div class="hero"><h2>Prova oral e visual</h2>
      <p>Faixa branca · 10º Gub · 5 questões</p>
      <button id="oral-start" type="button">▶ Iniciar prova</button></div>
      <p>A criança ouve a pergunta e toca nos desenhos. A professora pode marcar quando houver ajuda e consultar a correção ao final.</p>
      <dialog id="oral-dialog" class="oral-dialog" aria-label="Prova oral e visual"></dialog>`;
    const dialog = app.querySelector('#oral-dialog');
    const start = app.querySelector('#oral-start');
    let index;
    let responses;
    let selected;
    let assisted;

    function stopAudio() {
      window.speechSynthesis?.cancel();
    }

    function showResults() {
      stopAudio();
      const correct = responses.filter(response => response.correct).length;
      const independent = responses.filter(response => response.correct && !response.assisted).length;
      try { saveStudyAttempt({id:crypto.randomUUID(),date:new Date().toISOString(),g:10,subject:'Prova oral e visual — acertos sem ajuda',mode:'oral',score:independent,total:questions.length,errors:[]}); } catch(e) { console.warn('Não foi possível registrar a prova oral',e); }
      dialog.innerHTML = `<h2>Prova concluída</h2><p>Entregue o dispositivo à professora.</p>
        <details><summary>Ver correção · professora</summary>
          <p><strong>${correct} de ${questions.length} acertos</strong> · ${independent} sem ajuda</p><p>O histórico considera os acertos sem ajuda.</p>
          <ol class="oral-results">${responses.map((response, i) => `<li>${questions[i].text}
            <br><strong>${response.correct ? 'Acertou' : 'Errou'}</strong> · ${response.assisted ? 'Com ajuda' : 'Sem ajuda'}
            </li>`).join('')}</ol>
        </details><button type="button" id="oral-close">Fechar</button>`;
      dialog.querySelector('#oral-close').onclick = () => dialog.close();
      dialog.querySelector('summary').focus();
    }

    function showQuestion() {
      selected = [];
      assisted = false;
      const question = questions[index];
      dialog.innerHTML = `<div class="oral-top">
          <button id="oral-speak" class="primary" type="button" aria-label="Ouvir pergunta">🔊</button>
          <progress max="${questions.length}" value="${index + 1}" aria-label="Questão ${index + 1} de ${questions.length}"></progress>
          <span aria-hidden="true">${index + 1}/${questions.length}</span>
        </div>
        <div class="oral-options ${question.directions ? 'oral-directions' : ''}">
          ${question.choices.map(choice => `<button type="button" class="oral-choice" data-choice="${choice}"
            aria-pressed="false" aria-label="${question.directions ? directionLabels[choice] : bases[choice][0]}">
            ${!question.directions || choice === 'center' ? `<span class="oral-figure" aria-hidden="true">${figure(question.directions ? 'ready' : choice)}</span>` : '<span aria-hidden="true" class="oral-target">●</span>'}
            <span class="oral-mark" aria-hidden="true"></span></button>`).join('')}
        </div>
        <button class="primary oral-submit" id="oral-submit" type="button" aria-label="Confirmar resposta" disabled>✓</button>
        <details class="oral-teacher"><summary>Professora</summary><p><strong>Pergunta para ler em voz alta</strong><br>${question.text}</p>
          <label><input id="oral-help" type="checkbox"> Aluno recebeu ajuda nesta questão</label>
          <p id="oral-audio-status" role="status"></p>
          <button id="oral-exit" type="button">Sair da prova</button>
        </details>`;
      const speaker = dialog.querySelector('#oral-speak');
      const submit = dialog.querySelector('#oral-submit');
      const choices = [...dialog.querySelectorAll('[data-choice]')];

      function audioUnavailable() {
        dialog.querySelector('.oral-teacher').open = true;
        dialog.querySelector('#oral-audio-status').textContent = 'Áudio indisponível. Leia a pergunta em voz alta.';
      }

      speaker.onclick = () => {
        if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
          audioUnavailable();
          return;
        }
        stopAudio();
        const utterance = new SpeechSynthesisUtterance(question.spoken || question.text);
        utterance.lang = 'pt-BR';
        const voice = speechSynthesis.getVoices().find(item => item.lang.toLowerCase().replace('_', '-') === 'pt-br');
        if (voice) utterance.voice = voice;
        utterance.rate = 0.88;
        utterance.onerror = event => {
          if (dialog.open && speaker.isConnected && !['canceled', 'interrupted'].includes(event.error)) audioUnavailable();
        };
        speechSynthesis.speak(utterance);
      };

      for (const button of choices) {
        button.onclick = () => {
          const choice = button.dataset.choice;
          if (selected.includes(choice)) selected = selected.filter(item => item !== choice);
          else if (question.answer.length === 1) selected = [choice];
          else if (selected.length < question.answer.length) selected.push(choice);
          for (const option of choices) {
            const position = selected.indexOf(option.dataset.choice);
            option.setAttribute('aria-pressed', position >= 0);
            option.querySelector('.oral-mark').textContent = position < 0 ? '' : index === 3 ? position + 1 : '✓';
          }
          submit.disabled = selected.length !== question.answer.length;
        };
      }
      dialog.querySelector('#oral-help').onchange = event => { assisted = event.target.checked; };
      dialog.querySelector('#oral-exit').onclick = () => {
        if (window.confirm('Sair e descartar as respostas desta prova?')) dialog.close();
      };
      submit.onclick = () => {
        const correct = question.directions
          ? question.answer.every(choice => selected.includes(choice))
          : question.answer.every((choice, i) => selected[i] === choice);
        responses.push({ correct, assisted });
        index++;
        if (index === questions.length) showResults();
        else showQuestion();
      };
      speaker.focus();
      speaker.click();
    }

    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      if (index === questions.length || window.confirm('Sair e descartar as respostas desta prova?')) dialog.close();
    });
    dialog.addEventListener('close', () => {
      stopAudio();
      start.focus();
    });
    start.onclick = () => {
      index = 0;
      responses = [];
      dialog.showModal();
      showQuestion();
    };
  };
})();
