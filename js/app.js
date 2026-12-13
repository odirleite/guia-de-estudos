/* HU Estuda — app (sem framework): estado local, renderização, gamificação, PWA */
(function () {
  'use strict';

  var ORIG = window.DADOS_ORIGINAIS || { lacunas: [], modulos: [], flashcards: [], questoes: [] };
  var EXTRA = window.DADOS_EXTRAS || { lacunas: [], flashcards: [], questoes: [] };
  var TRIAGEM = window.DADOS_TRIAGEM || { flashcards: [], questoes: [] };
  var LACUNAS = ORIG.lacunas.concat(EXTRA.lacunas);
  var MODULOS = ORIG.modulos;
  var FLASHCARDS = ORIG.flashcards.concat(EXTRA.flashcards, TRIAGEM.flashcards);
  var QUESTOES = ORIG.questoes.concat(EXTRA.questoes, TRIAGEM.questoes);

  var TOPIC_IDS = [];
  for (var mi = 1; mi <= 5; mi++) for (var ti = 1; ti <= 3; ti++) TOPIC_IDS.push('m' + mi + '-' + ti);

  var STORE_KEY = 'hu-estuda-ebserh-v1';
  var THEME_KEY = 'hu-estuda-tema';

  var MODULO_IMG = {
    m1: ['assets/img/modulo-portugues.svg', 'Livro aberto e pena, símbolos de Língua Portuguesa.'],
    m2: ['assets/img/modulo-logica.svg', 'Diagramas de conjuntos e símbolos lógicos.'],
    m3: ['assets/img/modulo-legislacao.svg', 'Prédio institucional com escudo, símbolo de legislação.'],
    m4: ['assets/img/modulo-sus.svg', 'Rede SUS com coração e cruz ao centro.'],
    m5: ['assets/img/modulo-admin.svg', 'Painel de gestão com engrenagem e ciclo PDCA.'],
    m6: ['assets/img/simulado.svg', 'Prancheta e alvo, símbolo do simulado.'],
  };
  var MODULO_CURTO = {
    m1: 'Português', m2: 'RLM & Info', m3: 'Leg. EBSERH', m4: 'SUS', m5: 'Adm. Pública',
  };

  /* ---------------- utilidades ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function countWords(texto) {
    var t = (texto || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }
  function baixarTexto(nome, conteudo) {
    var blob = new Blob([conteudo], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------------- estado ---------------- */
  function estadoPadrao() {
    return {
      completedLessons: [], checkedTopics: {}, quizAnswers: {},
      masteredFlashcards: [], essayText: '', essayChecks: {},
    };
  }
  function carregarEstado() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return estadoPadrao();
      var salvo = JSON.parse(raw);
      var base = estadoPadrao();
      ['completedLessons', 'masteredFlashcards'].forEach(function (k) {
        if (Array.isArray(salvo[k])) base[k] = salvo[k].filter(function (v) { return typeof v === 'string'; });
      });
      ['checkedTopics', 'quizAnswers', 'essayChecks'].forEach(function (k) {
        if (salvo[k] && typeof salvo[k] === 'object') base[k] = salvo[k];
      });
      if (typeof salvo.essayText === 'string') base.essayText = salvo.essayText;
      return base;
    } catch (e) { return estadoPadrao(); }
  }
  var state = carregarEstado();
  var saveTimer = null;
  function salvar() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* cota cheia/privado */ }
    }, 120);
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null, toastAction = null;
  function mostrarToast(msg, rotuloAcao, aoClicar) {
    var toast = $('toast');
    $('toast-msg').textContent = msg;
    var btn = $('toast-acao');
    toastAction = aoClicar || null;
    if (rotuloAcao && aoClicar) { btn.textContent = rotuloAcao; btn.hidden = false; }
    else btn.hidden = true;
    toast.hidden = false;
    clearTimeout(toastTimer);
    if (!aoClicar) toastTimer = setTimeout(esconderToast, 5000);
  }
  function esconderToast() { var t = $('toast'); if (t) t.hidden = true; }
  $('toast-fechar').addEventListener('click', esconderToast);
  $('toast-acao').addEventListener('click', function () {
    if (toastAction) toastAction();
    esconderToast();
  });

  /* ---------------- gamificação (derivada do progresso real) ---------------- */
  var NIVEIS = [
    { min: 0, titulo: 'Aprendiz HU' },
    { min: 150, titulo: 'Calouro Aplicado' },
    { min: 350, titulo: 'Interno Dedicado' },
    { min: 600, titulo: 'Residente de Estudos' },
    { min: 950, titulo: 'Plantão de Revisão' },
    { min: 1400, titulo: 'Chief do Simulado' },
    { min: 1900, titulo: 'Lenda dos HUFs' },
  ];
  var BADGES = [
    { id: 'primeira-aula', icone: '★', nome: 'Primeiro passo', dica: 'Conclua uma aula', test: function (s) { return s.doneLessons >= 1; } },
    { id: 'roteiro', icone: '◎', nome: 'Roteiro completo', dica: 'Conclua as 5 aulas', test: function (s) { return s.doneLessons === 5; } },
    { id: 'revisor', icone: '✓', nome: 'Revisor do edital', dica: 'Marque as 15 metas', test: function (s) { return s.doneTopics === TOPIC_IDS.length; } },
    { id: 'portugues', icone: 'Aa', nome: 'Domínio textual', dica: 'Conclua a Aula 01', test: function (s) { return s.lessons.m1; } },
    { id: 'logica', icone: '∴', nome: 'Mente lógica', dica: 'Conclua a Aula 02', test: function (s) { return s.lessons.m2; } },
    { id: 'legislacao', icone: '§', nome: 'Letra da lei', dica: 'Conclua a Aula 03', test: function (s) { return s.lessons.m3; } },
    { id: 'sus', icone: '+', nome: 'DNA SUS', dica: 'Conclua a Aula 04', test: function (s) { return s.lessons.m4; } },
    { id: 'admin', icone: '⚙', nome: 'Gestor público', dica: 'Conclua a Aula 05', test: function (s) { return s.lessons.m5; } },
    { id: 'cards-10', icone: '10', nome: 'Memorizador', dica: 'Domine 10 flashcards', test: function (s) { return s.mastered >= 10; } },
    { id: 'cards-todos', icone: '✦', nome: 'Mestre dos cards', dica: 'Domine todo o baralho', test: function (s) { return s.mastered === FLASHCARDS.length && FLASHCARDS.length > 0; } },
    { id: 'pontaria', icone: '◎', nome: 'Pontaria FGV', dica: '70%+ de acerto (mín. 5)', test: function (s) { return s.answered >= 5 && s.accuracy >= 70; } },
    { id: 'gab-full', icone: '100', nome: 'Gabarito cheio', dica: 'Acerte todo o simulado', test: function (s) { return s.correct === QUESTOES.length && QUESTOES.length > 0; } },
    { id: 'escritor', icone: '✎', nome: 'Escritor HU', dica: 'Escreva a redação', test: function (s) { return s.essayWords >= 1; } },
    { id: 'redator', icone: '¶', nome: 'Redator HU', dica: '220+ palavras na redação', test: function (s) { return s.essayWords >= 220; } },
    { id: 'xp-1000', icone: '1k', nome: 'Fôlego de concurso', dica: 'Alcance 1.000 XP', test: function (s) { return s.xp >= 1000; } },
  ];

  function calcularStats() {
    var lessons = {};
    ['m1', 'm2', 'm3', 'm4', 'm5'].forEach(function (id) { lessons[id] = state.completedLessons.indexOf(id) !== -1; });
    var doneLessons = ['m1', 'm2', 'm3', 'm4', 'm5'].filter(function (id) { return lessons[id]; }).length;
    var doneTopics = TOPIC_IDS.filter(function (id) { return state.checkedTopics[id]; }).length;
    var answered = 0, correct = 0;
    QUESTOES.forEach(function (q) {
      var a = state.quizAnswers[q.id];
      if (typeof a === 'number') { answered++; if (a === q.correta) correct++; }
    });
    var mastered = FLASHCARDS.filter(function (c) { return state.masteredFlashcards.indexOf(c.id) !== -1; }).length;
    var essayWords = countWords(state.essayText);
    var xp = doneLessons * 100 + doneTopics * 15 + mastered * 25 + correct * 40
      + (essayWords >= 1 ? 10 : 0) + (essayWords >= 220 ? 30 : 0);
    var levelIdx = 0;
    NIVEIS.forEach(function (n, i) { if (xp >= n.min) levelIdx = i; });
    var overall = Math.round(
      (doneLessons / 5) * 40 +
      (QUESTOES.length ? (correct / QUESTOES.length) * 40 : 0) +
      (FLASHCARDS.length ? (mastered / FLASHCARDS.length) * 20 : 0)
    );
    var s = {
      lessons: lessons, doneLessons: doneLessons, doneTopics: doneTopics,
      answered: answered, correct: correct,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0,
      mastered: mastered, essayWords: essayWords, xp: xp,
      levelIdx: levelIdx, levelTitle: NIVEIS[levelIdx].titulo, overall: overall,
    };
    s.unlocked = BADGES.filter(function (b) { return b.test(s); }).map(function (b) { return b.id; });
    return s;
  }

  var badgesPrevios = null;
  function atualizarPainel() {
    var s = calcularStats();
    $('kpi-progresso').textContent = s.overall + '%';
    $('barra-progresso-geral').style.width = s.overall + '%';
    $('barra-progresso-geral-wrap').setAttribute('aria-valuenow', String(s.overall));
    $('kpi-aulas').textContent = s.doneLessons + ' / 5';
    $('kpi-topicos').textContent = s.doneTopics + ' / ' + TOPIC_IDS.length + ' metas do edital marcadas';
    $('kpi-quiz').textContent = s.answered + ' / ' + QUESTOES.length;
    $('kpi-acuracia').textContent = 'Taxa de acerto: ' + s.accuracy + '% (' + s.correct + ' acertos)';
    $('kpi-flashcards').textContent = s.mastered + ' / ' + FLASHCARDS.length;
    $('kpi-redacao-status').textContent = s.essayWords === 0
      ? 'Redação: rascunho não iniciado'
      : 'Redação: ' + s.essayWords + ' palavras' + (s.essayWords >= 220 ? ' (meta atingida)' : '');

    var proximo = NIVEIS[s.levelIdx + 1];
    var base = NIVEIS[s.levelIdx].min;
    $('xp-pontos').textContent = s.xp;
    $('xp-nivel-numero').textContent = s.levelIdx + 1;
    $('xp-nivel-titulo').textContent = s.levelTitle;
    var xpPct = proximo ? Math.round(((s.xp - base) / (proximo.min - base)) * 100) : 100;
    $('barra-xp').style.width = Math.min(100, xpPct) + '%';
    $('barra-xp-wrap').setAttribute('aria-valuenow', String(Math.min(100, xpPct)));
    $('xp-proximo').textContent = proximo
      ? 'Faltam ' + (proximo.min - s.xp) + ' XP para “' + proximo.titulo + '”'
      : 'Nível máximo alcançado — revisando para fixar!';

    $('badges-grid').innerHTML = BADGES.map(function (b) {
      var on = s.unlocked.indexOf(b.id) !== -1;
      return '<div class="badge-item' + (on ? ' is-unlocked' : '') + '">'
        + '<span class="badge-icon" aria-hidden="true">' + esc(b.icone) + '</span>'
        + '<span><span class="badge-name">' + esc(b.nome) + '</span>'
        + '<span class="badge-hint">' + esc(on ? 'Conquistado!' : b.dica) + '</span></span></div>';
    }).join('');

    if (badgesPrevios !== null) {
      var novas = s.unlocked.filter(function (id) { return badgesPrevios.indexOf(id) === -1; });
      if (novas.length) {
        var b = BADGES.filter(function (x) { return x.id === novas[0]; })[0];
        mostrarToast('Conquista desbloqueada: ' + b.nome + ' (+XP no nível). Continue!', null, null);
      }
    }
    badgesPrevios = s.unlocked.slice();

    var prox = null;
    ['m1', 'm2', 'm3', 'm4', 'm5'].forEach(function (id) {
      if (!prox && !state.completedLessons.includes(id)) prox = id;
    });
    var msg;
    if (prox) msg = 'Próxima meta sugerida: conclua a Aula ' + prox.slice(1) + ' e marque suas metas do edital.';
    else if (s.answered < QUESTOES.length) msg = 'Aulas concluídas! Agora complete o simulado (' + s.answered + '/' + QUESTOES.length + ').';
    else if (s.mastered < FLASHCARDS.length) msg = 'Simulado completo! Revise os flashcards restantes (' + s.mastered + '/' + FLASHCARDS.length + ' dominados).';
    else msg = 'Guia completo: aulas, simulado e flashcards dominados. Mantenha a revisão espaçada!';
    $('painel-estado-msg').textContent = msg;

    renderGrafico(s);
    return s;
  }

  function renderGrafico() {
    var caixa = $('chart-desempenho');
    var width = 540, height = 248, leftPad = 108, rightPad = 56;
    var chartW = width - leftPad - rightPad;
    var metaX = leftPad + chartW * 0.7;
    var rows = '';
    rows += '<rect class="chart-meta-band" x="' + metaX + '" y="14" width="' + (chartW * 0.3) + '" height="210" rx="6"/>';
    ['m1', 'm2', 'm3', 'm4', 'm5'].forEach(function (id, idx) {
      var y = 24 + idx * 42;
      var qs = QUESTOES.filter(function (q) { return q.modulo === id; });
      var ok = 0;
      qs.forEach(function (q) { if (state.quizAnswers[q.id] === q.correta) ok++; });
      var quizPct = qs.length ? Math.round((ok / qs.length) * 100) : 0;
      var lessonPct = state.completedLessons.indexOf(id) !== -1 ? 100 : 0;
      rows += '<text class="chart-label" x="4" y="' + (y + 16) + '">' + esc(MODULO_CURTO[id]) + '</text>'
        + '<rect class="chart-bar-lesson" x="' + leftPad + '" y="' + y + '" width="' + (chartW * lessonPct / 100) + '" height="11" rx="3"/>'
        + '<rect class="chart-bar-quiz" x="' + leftPad + '" y="' + (y + 14) + '" width="' + (chartW * quizPct / 100) + '" height="11" rx="3"/>'
        + '<text class="chart-value" x="' + (leftPad + chartW + 6) + '" y="' + (y + 10) + '">' + lessonPct + '%</text>'
        + '<text class="chart-value" x="' + (leftPad + chartW + 6) + '" y="' + (y + 24) + '">' + quizPct + '%</text>';
    });
    rows += '<text class="chart-value" x="' + leftPad + '" y="242">barra de cima: aula concluída • barra de baixo: acertos no simulado</text>';
    caixa.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Gráfico de barras comparando aulas concluídas e acertos no simulado por disciplina, com meta de 70 por cento">'
      + rows + '</svg>';
  }

  /* ---------------- lacunas ---------------- */
  var filtroLacuna = 'todas';
  var LACUNA_CATS = { desatualizacao: 'Desatualização', lacuna: 'Lacuna de Recorte', ruido: 'Ruído / Conflito' };
  function renderLacunas() {
    var itens = LACUNAS.filter(function (i) { return filtroLacuna === 'todas' || i.categoria === filtroLacuna; });
    $('lista-lacunas').innerHTML = itens.map(function (item) {
      var status = item.severidade === 'alert' ? 'warn' : 'info';
      return '<article class="info-card">'
        + '<span class="chip" data-status="' + esc(status) + '">' + esc(item.badge || 'Atenção') + '</span> '
        + '<span class="chip">' + esc(LACUNA_CATS[item.categoria] || item.categoria) + '</span>'
        + '<h3>' + esc(item.titulo) + '</h3><p>' + esc(item.descricao) + '</p></article>';
    }).join('') || '<p>Nenhum item nesta categoria.</p>';

    var cont = { todas: LACUNAS.length };
    LACUNAS.forEach(function (i) { cont[i.categoria] = (cont[i.categoria] || 0) + 1; });
    var botoes = [
      ['filtro-lacuna-todas', 'Todas (' + cont.todas + ')'],
      ['filtro-lacuna-desat', 'Desatualizações (' + (cont.desatualizacao || 0) + ')'],
      ['filtro-lacuna-lacuna', 'Lacunas de Recorte (' + (cont.lacuna || 0) + ')'],
      ['filtro-lacuna-ruido', 'Ruídos e Conflitos (' + (cont.ruido || 0) + ')'],
    ];
    botoes.forEach(function (par) {
      var b = $(par[0]);
      if (b) b.textContent = par[1];
    });
    document.querySelectorAll('.lacuna-filter').forEach(function (b) {
      var ativo = b.getAttribute('data-categoria') === filtroLacuna;
      b.setAttribute('aria-pressed', String(ativo));
      b.classList.toggle('btn--active-filter', ativo);
    });
  }
  document.querySelectorAll('.lacuna-filter').forEach(function (b) {
    b.addEventListener('click', function () {
      filtroLacuna = b.getAttribute('data-categoria');
      renderLacunas();
    });
  });

  /* ---------------- módulos ---------------- */
  function renderModulos() {
    $('grid-modulos').innerHTML = MODULOS.map(function (mod) {
      var teorica = mod.id !== 'm6';
      var feita = teorica && state.completedLessons.indexOf(mod.id) !== -1;
      var img = MODULO_IMG[mod.id] || MODULO_IMG.m6;
      var unidade = mod.id === 'm6' ? ' questões no simulado' : ' tópicos no edital';
      return '<article class="module-card">'
        + '<img class="module-thumb" src="' + esc(img[0]) + '" alt="' + esc(img[1]) + '" loading="lazy" width="800" height="260">'
        + '<span class="chip" data-status="' + (feita ? 'ok' : 'info') + '">' + esc(mod.num) + ' • ' + (teorica ? (feita ? 'Aula Concluída' : 'Em estudo') : 'Prática') + '</span>'
        + '<h3>' + esc(mod.titulo) + '</h3><p>' + esc(mod.resumo) + '</p>'
        + '<p><span class="chip">' + mod.topicos + esc(unidade) + '</span></p>'
        + '<a class="btn ' + (feita ? 'btn--done' : '') + '" href="' + esc(mod.alvo) + '">' + (mod.id === 'm6' ? 'Ir ao simulado e à redação' : 'Abrir aula') + '</a>'
        + '</article>';
    }).join('');
  }

  /* ---------------- aulas: concluir + checklist ---------------- */
  function sincronizarAula(id) {
    var feita = state.completedLessons.indexOf(id) !== -1;
    var num = id.replace('m', '0');
    var badge = $('badge-aula-' + id);
    if (badge) {
      badge.textContent = 'Módulo ' + num + (feita ? ' • Concluída' : ' • Pendente');
      badge.setAttribute('data-status', feita ? 'ok' : 'info');
    }
    var btn = $('btn-concluir-' + id);
    if (btn) {
      btn.textContent = feita ? 'Aula concluída ✓' : 'Marcar aula como concluída';
      btn.setAttribute('aria-pressed', String(feita));
      btn.classList.toggle('is-done', feita);
    }
  }
  function sincronizarAulas() { ['m1', 'm2', 'm3', 'm4', 'm5'].forEach(sincronizarAula); }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-lesson-toggle]');
    if (!btn) return;
    var id = btn.getAttribute('data-lesson-toggle');
    var i = state.completedLessons.indexOf(id);
    if (i === -1) state.completedLessons.push(id); else state.completedLessons.splice(i, 1);
    salvar(); sincronizarAula(id); renderModulos(); atualizarPainel();
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el || !el.id) return;
    if (el.id.indexOf('chk-m') === 0) {
      state.checkedTopics[el.id.slice(4)] = el.checked;
      salvar(); atualizarPainel();
    } else if (el.id.indexOf('chk-red-') === 0) {
      state.essayChecks[el.id] = el.checked;
      salvar(); atualizarPrompt();
    } else if (el.id === 'chk-flash-pendentes') {
      aplicarFiltroFlashcards();
    }
  });

  function restaurarChecklists() {
    TOPIC_IDS.forEach(function (id) {
      var el = $('chk-' + id);
      if (el) el.checked = Boolean(state.checkedTopics[id]);
    });
    for (var i = 1; i <= 5; i++) {
      var r = $('chk-red-' + i);
      if (r) r.checked = Boolean(state.essayChecks['chk-red-' + i]);
    }
    sincronizarAulas();
  }

  /* ---------------- flashcards ---------------- */
  var flashDeck = FLASHCARDS.slice();
  var flashIndex = 0, flashFlipped = false;

  function montarFiltroFlashcards() {
    var sel = $('filtro-flash-modulo');
    var opcoes = ['<option value="todos">Todos os módulos (' + FLASHCARDS.length + ' cartões)</option>'];
    var vistos = [];
    FLASHCARDS.forEach(function (c) {
      if (vistos.indexOf(c.modulo) === -1) vistos.push(c.modulo);
    });
    vistos.sort().forEach(function (m) {
      var carta = FLASHCARDS.filter(function (c) { return c.modulo === m; })[0];
      var n = FLASHCARDS.filter(function (c) { return c.modulo === m; }).length;
      opcoes.push('<option value="' + esc(m) + '">' + esc(carta.moduloNome) + ' (' + n + ')</option>');
    });
    sel.innerHTML = opcoes.join('');
  }

  function cartasFiltradas() {
    var mod = $('filtro-flash-modulo').value || 'todos';
    var soPendentes = $('chk-flash-pendentes').checked;
    return FLASHCARDS.filter(function (c) {
      var okMod = mod === 'todos' || c.modulo === mod;
      var okPend = !soPendentes || state.masteredFlashcards.indexOf(c.id) === -1;
      return okMod && okPend;
    });
  }

  function aplicarFiltroFlashcards() {
    var atual = flashDeck[flashIndex];
    flashDeck = cartasFiltradas();
    flashIndex = atual ? flashDeck.findIndex(function (c) { return c.id === atual.id; }) : 0;
    if (flashIndex < 0) flashIndex = 0;
    flashFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    var cartaEl = $('flashcard-card');
    var vazio = flashDeck.length === 0;
    ['btn-flash-anterior', 'btn-flash-proximo', 'btn-virar-flash', 'btn-marcar-flash', 'btn-embaralhar']
      .forEach(function (id) { $(id).disabled = vazio; });
    cartaEl.setAttribute('aria-disabled', String(vazio));
    if (vazio) {
      $('flashcard-contador').textContent = '0 cartões';
      $('flashcard-modulo-tag').textContent = 'Baralho vazio';
      $('flashcard-lado-label').textContent = 'Ajuste os filtros';
      $('flashcard-texto').textContent = 'Nenhum cartão neste filtro. Desmarque “revisar só não dominados” ou escolha outro módulo.';
      $('flashcard-fonte').textContent = '—';
      $('flashcard-status-chip').textContent = 'Sem cartões';
      return;
    }
    if (flashIndex >= flashDeck.length) flashIndex = flashDeck.length - 1;
    if (flashIndex < 0) flashIndex = 0;
    var card = flashDeck[flashIndex];
    var dominado = state.masteredFlashcards.indexOf(card.id) !== -1;
    $('flashcard-contador').textContent = 'Cartão ' + (flashIndex + 1) + ' de ' + flashDeck.length;
    $('flashcard-modulo-tag').textContent = card.moduloNome;
    $('flashcard-lado-label').textContent = flashFlipped ? 'Verso • Toque para ver a frente' : 'Frente • Toque para virar';
    var texto = $('flashcard-texto');
    texto.textContent = flashFlipped ? card.verso : card.frente;
    texto.classList.toggle('is-answer', flashFlipped);
    $('flashcard-fonte').textContent = 'Fonte: ' + (card.fonte || '—');
    var chip = $('flashcard-status-chip');
    chip.textContent = dominado ? 'Dominado ✓' : 'Em revisão';
    chip.setAttribute('data-status', dominado ? 'ok' : 'info');
    var btnDom = $('btn-marcar-flash');
    btnDom.textContent = dominado ? 'Dominado ✓ (toque para revisar)' : 'Marcar como Dominado';
    btnDom.setAttribute('aria-pressed', String(dominado));
    btnDom.classList.toggle('is-done', dominado);
    cartaEl.setAttribute('aria-pressed', String(flashFlipped));
    cartaEl.classList.toggle('is-flipped', flashFlipped);
  }

  function virarFlashcard() {
    if (!flashDeck.length) return;
    flashFlipped = !flashFlipped;
    var el = $('flashcard-card');
    el.classList.remove('is-flipping');
    void el.offsetWidth;
    el.classList.add('is-flipping');
    renderFlashcard();
  }
  function navegarFlashcard(dir) {
    if (!flashDeck.length) return;
    flashIndex = (flashIndex + dir + flashDeck.length) % flashDeck.length;
    flashFlipped = false;
    renderFlashcard();
  }

  $('flashcard-card').addEventListener('click', virarFlashcard);
  $('flashcard-card').addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); virarFlashcard(); }
  });
  $('btn-virar-flash').addEventListener('click', virarFlashcard);
  $('btn-flash-anterior').addEventListener('click', function () { navegarFlashcard(-1); });
  $('btn-flash-proximo').addEventListener('click', function () { navegarFlashcard(1); });
  $('btn-embaralhar').addEventListener('click', function () {
    flashDeck = cartasFiltradas();
    for (var i = flashDeck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = flashDeck[i]; flashDeck[i] = flashDeck[j]; flashDeck[j] = t;
    }
    flashIndex = 0; flashFlipped = false; renderFlashcard();
  });
  $('filtro-flash-modulo').addEventListener('change', aplicarFiltroFlashcards);
  $('btn-marcar-flash').addEventListener('click', function () {
    if (!flashDeck.length) return;
    var card = flashDeck[flashIndex];
    var i = state.masteredFlashcards.indexOf(card.id);
    if (i === -1) state.masteredFlashcards.push(card.id);
    else state.masteredFlashcards.splice(i, 1);
    salvar();
    if ($('chk-flash-pendentes').checked) {
      flashDeck = cartasFiltradas();
      if (flashIndex >= flashDeck.length) flashIndex = Math.max(0, flashDeck.length - 1);
      flashFlipped = false;
    }
    renderFlashcard(); atualizarPainel();
  });

  /* ---------------- simulado ---------------- */
  var LETRAS = ['A', 'B', 'C', 'D', 'E'];

  function montarFiltrosQuiz() {
    var porOrigem = {}, porModulo = {};
    QUESTOES.forEach(function (q) {
      porOrigem[q.origem] = (porOrigem[q.origem] || 0) + 1;
      porModulo[q.modulo] = porModulo[q.modulo] || { n: 0, nome: q.moduloNome };
      porModulo[q.modulo].n++;
    });
    $('filtro-quiz-origem').innerHTML =
      '<option value="todas">Todas as questões (' + QUESTOES.length + ')</option>'
      + (porOrigem.literal ? '<option value="literal">Somente literais dos excertos das apostilas (' + porOrigem.literal + ')</option>' : '')
      + (porOrigem.fixacao ? '<option value="fixacao">Somente fixação sobre o conteúdo das apostilas (' + porOrigem.fixacao + ')</option>' : '')
      + (porOrigem.atualizacao ? '<option value="atualizacao">Atualização 2026 • HU Brasil (' + porOrigem.atualizacao + ')</option>' : '')
      + (porOrigem.triagem ? '<option value="triagem">Triagem das apostilas — questões novas (' + porOrigem.triagem + ')</option>' : '');
    var mods = ['<option value="todos">Simulado Integrado (todas as disciplinas)</option>'];
    Object.keys(porModulo).sort().forEach(function (m) {
      mods.push('<option value="' + esc(m) + '">' + esc(porModulo[m].nome) + ' (' + porModulo[m].n + ')</option>');
    });
    $('filtro-quiz-modulo').innerHTML = mods.join('');
  }

  var quizPagina = 1;
  var QUIZ_POR_PAGINA = 10;

  function renderQuizzes() {
    var origem = $('filtro-quiz-origem').value || 'todas';
    var modulo = $('filtro-quiz-modulo').value || 'todos';
    var lista = QUESTOES.filter(function (q) {
      return (origem === 'todas' || q.origem === origem) && (modulo === 'todos' || q.modulo === modulo);
    });
    var totalPaginas = Math.max(1, Math.ceil(lista.length / QUIZ_POR_PAGINA));
    if (quizPagina > totalPaginas) quizPagina = totalPaginas;
    if (quizPagina < 1) quizPagina = 1;
    var inicioPagina = (quizPagina - 1) * QUIZ_POR_PAGINA;
    var listaPagina = lista.slice(inicioPagina, inicioPagina + QUIZ_POR_PAGINA);
    $('quiz-pag-info').textContent = lista.length
      ? 'Página ' + quizPagina + ' de ' + totalPaginas + ' • questões ' + (inicioPagina + 1) + '–' + (inicioPagina + listaPagina.length) + ' de ' + lista.length + ' (filtro)'
      : 'Nenhuma questão neste filtro.';
    $('btn-quiz-anterior').disabled = quizPagina <= 1 || !lista.length;
    $('btn-quiz-proximo').disabled = quizPagina >= totalPaginas || !lista.length;
    var resp = 0, acertos = 0;
    lista.forEach(function (q) {
      var a = state.quizAnswers[q.id];
      if (typeof a === 'number') { resp++; if (a === q.correta) acertos++; }
    });
    $('placar-titulo').textContent = 'Placar do Simulado: ' + acertos + ' acertos em ' + resp
      + ' questões respondidas (de ' + lista.length + ' exibidas)';
    $('placar-sub').textContent = resp === 0
      ? 'Selecione qualquer alternativa abaixo para validar seu gabarito na hora.'
      : 'Taxa de acerto no filtro: ' + Math.round((acertos / resp) * 100) + '% (meta FGV: 70%).';

    if (!lista.length) {
      $('quiz-lista').innerHTML = '<div class="quiz-card"><p class="quiz-enunciado">Nenhuma questão neste filtro.</p></div>';
      return;
    }
    $('quiz-lista').innerHTML = listaPagina.map(function (q, idx) {
      idx = inicioPagina + idx;
      var escolhida = state.quizAnswers[q.id];
      var respondida = typeof escolhida === 'number';
      var certa = respondida && escolhida === q.correta;
      var estado = respondida ? (certa ? 'correct' : 'wrong') : 'idle';
      var chipOrigem = q.origem === 'literal' ? 'warn' : (q.origem === 'atualizacao' ? 'ok' : 'info');
      var opcoes = q.alternativas.map(function (alt, i) {
        var st = '';
        if (respondida) {
          if (i === q.correta) st = 'correct';
          else if (i === escolhida) st = 'wrong';
        }
        return '<button type="button" class="quiz-option" data-action="answer" data-qid="' + esc(q.id) + '" data-idx="' + i + '"'
          + (st ? ' data-state="' + st + '"' : '') + (respondida ? ' disabled' : '') + '>'
          + '<span class="opt-letter" aria-hidden="true">' + LETRAS[i] + '</span>'
          + '<span>' + esc(alt) + '</span></button>';
      }).join('');
      var feedback = respondida
        ? '<div class="quiz-feedback" data-ok="' + certa + '"><p><strong>'
          + (certa ? 'Correta! Gabarito comentado:' : 'Ainda não. Gabarito comentado:')
          + '</strong> ' + esc(q.explicacao) + '</p>'
          + '<button type="button" class="btn btn--secondary btn--small" data-action="redo" data-qid="' + esc(q.id) + '">Refazer esta questão</button></div>'
        : '';
      return '<article class="quiz-card" data-card-state="' + estado + '">'
        + '<div class="quiz-head"><span class="chip">Questão ' + (idx + 1) + '</span>'
        + '<span class="chip" data-status="' + chipOrigem + '">' + esc(q.origemLabel || q.origem) + '</span>'
        + '<span class="chip">' + esc(q.moduloNome) + '</span></div>'
        + '<p class="quiz-enunciado">' + esc(q.enunciado) + '</p>'
        + (q.notaRecorte ? '<p class="quiz-nota">' + esc(q.notaRecorte) + '</p>' : '')
        + '<div class="quiz-options" role="group" aria-label="Alternativas da questão ' + (idx + 1) + '">' + opcoes + '</div>'
        + feedback + '</article>';
    }).join('');
  }

  $('quiz-lista').addEventListener('click', function (ev) {
    var alvo = ev.target.closest('[data-action]');
    if (!alvo) return;
    var qid = alvo.getAttribute('data-qid');
    if (alvo.getAttribute('data-action') === 'answer') {
      state.quizAnswers[qid] = Number(alvo.getAttribute('data-idx'));
    } else {
      delete state.quizAnswers[qid];
    }
    salvar(); renderQuizzes(); atualizarPainel();
  });
  $('filtro-quiz-origem').addEventListener('change', function () { quizPagina = 1; renderQuizzes(); });
  $('filtro-quiz-modulo').addEventListener('change', function () { quizPagina = 1; renderQuizzes(); });
  $('btn-quiz-anterior').addEventListener('click', function () {
    if (quizPagina > 1) { quizPagina--; renderQuizzes(); $('quiz-lista').scrollIntoView({ block: 'start' }); }
  });
  $('btn-quiz-proximo').addEventListener('click', function () {
    quizPagina++; renderQuizzes(); $('quiz-lista').scrollIntoView({ block: 'start' });
  });
  var btnTriagem = $('btn-ver-triagem');
  if (btnTriagem) btnTriagem.addEventListener('click', function () {
    $('filtro-quiz-origem').value = 'triagem';
    quizPagina = 1;
    renderQuizzes();
    $('quiz-lista').scrollIntoView({ block: 'start' });
  });
  $('btn-limpar-quiz').addEventListener('click', function () {
    state.quizAnswers = {};
    quizPagina = 1;
    salvar(); renderQuizzes(); atualizarPainel();
    mostrarToast('Respostas limpas. Um novo simulado, uma nova chance!', null, null);
  });

  /* Cronômetro do simulado */
  var timerSegundos = 0, timerInterval = null;
  function renderTimer() {
    var m = Math.floor(timerSegundos / 60), s = timerSegundos % 60;
    $('timer-display').textContent =
      (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  $('btn-timer-toggle').addEventListener('click', function () {
    var btn = $('btn-timer-toggle');
    if (timerInterval) {
      clearInterval(timerInterval); timerInterval = null;
      btn.textContent = 'Retomar Tempo';
    } else {
      timerInterval = setInterval(function () { timerSegundos++; renderTimer(); }, 1000);
      btn.textContent = 'Pausar Tempo';
    }
  });
  $('btn-timer-zerar').addEventListener('click', function () {
    clearInterval(timerInterval); timerInterval = null;
    timerSegundos = 0; renderTimer();
    $('btn-timer-toggle').textContent = 'Iniciar Tempo';
  });

  /* ---------------- redação ---------------- */
  var TEMA_REDACAO = 'Os desafios da gestão hospitalar pública no Brasil: como conciliar eficiência administrativa, ensino em saúde e atendimento humanizado e integral na Rede EBSERH';
  function montarPromptIA() {
    var texto = (state.essayText || '').trim() || '[Cole ou escreva sua redação aqui antes de enviar à IA]';
    var checks = [];
    for (var i = 1; i <= 5; i++) checks.push('chk-red-' + i);
    var marcados = checks.filter(function (id) { return state.essayChecks[id]; }).length;
    return 'Atue como avaliador rigoroso de textos dissertativo-argumentativos no padrão de bancas como a FGV, '
      + 'especialista em concursos públicos de saúde (EBSERH/HU Brasil).\n\n'
      + 'TEMA: ' + TEMA_REDACAO + '\n\n'
      + 'Textos motivadores:\n'
      + '1) Argumentação (Apostila Opção): tese clara sustentada por raciocínio lógico e coeso.\n'
      + '2) Lei nº 12.550/2011 (art. 3º): a EBSERH/HU Brasil articula assistência gratuita no SUS com apoio ao ensino, à pesquisa e à formação em saúde pública nas IFES.\n'
      + '3) SUS: integralidade do cuidado, segurança do paciente (RDC 36/2013), humanização (HumanizaSUS) e participação/controle social.\n\n'
      + 'Avalie a redação abaixo (recomendado: 20–30 linhas, aprox. 220–360 palavras) em uma tabela por critério — '
      + 'adequação ao tema e tese; argumentação e repertório sociocultural produtivo; coesão e progressão textual; '
      + 'norma culta (crase, concordância, pontuação, Novo Acordo Ortográfico); conclusão com síntese propositiva — '
      + 'justificando cada nota com citações de trechos, apontando erros de norma com a correção, sugerindo uma '
      + 'reescrita dos trechos mais fracos e indicando 3 melhorias prioritárias. Checklist estrutural do autor: '
      + marcados + '/5 itens marcados.\n\n'
      + 'MINHA REDAÇÃO:\n' + texto;
  }
  function atualizarPrompt() {
    $('prompt-ia-preview').textContent = montarPromptIA();
  }
  function atualizarMetricas() {
    var texto = state.essayText || '';
    var palavras = countWords(texto);
    var paragrafos = texto.trim() ? texto.trim().split(/\n+/).filter(function (p) { return p.trim(); }).length : 0;
    $('stat-palavras').textContent = palavras + ' palavras';
    $('stat-caracteres').textContent = texto.length + ' caracteres';
    $('stat-paragrafos').textContent = paragrafos + ' parágrafos';
    $('stat-linhas').textContent = '~' + (palavras === 0 ? 0 : Math.max(1, Math.round(palavras / 11))) + ' linhas';
    atualizarPrompt();
  }
  var editorSync = null;
  $('redacao-editor').addEventListener('input', function (ev) {
    state.essayText = ev.target.value;
    atualizarMetricas();
    clearTimeout(editorSync);
    editorSync = setTimeout(function () { salvar(); atualizarPainel(); }, 350);
  });
  $('btn-copiar-redacao').addEventListener('click', async function () {
    var msg = $('redacao-feedback');
    var prompt = montarPromptIA();
    try {
      await navigator.clipboard.writeText(prompt);
      msg.textContent = 'Prompt + redação copiados. Cole em qualquer assistente de IA externo para receber a correção.';
    } catch (e) {
      var prev = $('prompt-ia-preview');
      var sel = window.getSelection();
      var range = document.createRange();
      range.selectNodeContents(prev);
      sel.removeAllRanges(); sel.addRange(range);
      msg.textContent = 'Selecionamos o prompt abaixo — copie com Ctrl+C (ou longo toque) e cole na IA externa.';
    }
  });
  $('btn-baixar-redacao').addEventListener('click', function () {
    baixarTexto('redacao-ebserh-hu-brasil.txt', montarPromptIA());
    $('redacao-feedback').textContent = 'Arquivo "redacao-ebserh-hu-brasil.txt" gerado para download.';
  });

  /* ---------------- exportar / reiniciar ---------------- */
  $('btn-exportar').addEventListener('click', function () {
    var s = calcularStats();
    var badges = BADGES.filter(function (b) { return s.unlocked.indexOf(b.id) !== -1; })
      .map(function (b) { return b.nome; }).join(', ') || 'nenhuma ainda';
    var relatorio =
      'RELATÓRIO DE PROGRESSO — GUIA DE ESTUDOS CONCURSO EBSERH / HU BRASIL\n'
      + 'Gerado em: ' + new Date().toLocaleString('pt-BR') + '\n\n'
      + 'Progresso geral: ' + s.overall + '%\n'
      + 'Aulas concluídas: ' + s.doneLessons + ' de 5\n'
      + 'Metas do edital marcadas: ' + s.doneTopics + ' de ' + TOPIC_IDS.length + '\n'
      + 'Simulado: ' + s.correct + ' acertos em ' + s.answered + ' respondidas (de ' + QUESTOES.length + ')\n'
      + 'Flashcards dominados: ' + s.mastered + ' de ' + FLASHCARDS.length + '\n'
      + 'Redação: ' + s.essayWords + ' palavras\n'
      + 'XP: ' + s.xp + ' (Nível ' + (s.levelIdx + 1) + ' — ' + s.levelTitle + ')\n'
      + 'Conquistas: ' + badges + '\n';
    baixarTexto('progresso-ebserh.txt', relatorio);
    $('painel-feedback').textContent = 'Relatório "progresso-ebserh.txt" gerado para download.';
  });

  var resetDisparo = null;
  $('btn-reiniciar').addEventListener('click', function () {
    var btn = $('btn-reiniciar');
    var msg = $('painel-feedback');
    if (btn.dataset.armed !== 'true') {
      btn.dataset.armed = 'true';
      btn.textContent = 'Clique novamente para confirmar';
      msg.textContent = 'Confirmação pendente: clique mais uma vez em Reiniciar Progresso para zerar tudo.';
      resetDisparo = setTimeout(function () {
        btn.dataset.armed = 'false'; btn.textContent = 'Reiniciar Progresso';
      }, 4000);
      return;
    }
    clearTimeout(resetDisparo);
    btn.dataset.armed = 'false'; btn.textContent = 'Reiniciar Progresso';
    state = estadoPadrao();
    badgesPrevios = [];
    $('redacao-editor').value = '';
    $('chk-flash-pendentes').checked = false;
    $('filtro-flash-modulo').value = 'todos';
    $('filtro-quiz-origem').value = 'todas';
    $('filtro-quiz-modulo').value = 'todos';
    restaurarChecklists();
    aplicarFiltroFlashcards();
    quizPagina = 1;
    renderModulos(); renderQuizzes(); atualizarMetricas(); atualizarPainel();
    salvar();
    msg.textContent = 'Todo o progresso, respostas, flashcards e rascunho foram reiniciados.';
  });

  /* ---------------- tema claro/escuro ---------------- */
  function sincronizarTema() {
    var escuro = document.documentElement.getAttribute('data-theme') === 'dark';
    $('btn-tema').setAttribute('aria-pressed', String(escuro));
    $('btn-tema-icone').textContent = escuro ? '☀' : '☾';
    $('btn-tema-rotulo').textContent = escuro ? 'Claro' : 'Escuro';
  }
  $('btn-tema').addEventListener('click', function () {
    var escuro = document.documentElement.getAttribute('data-theme') !== 'dark';
    document.documentElement.setAttribute('data-theme', escuro ? 'dark' : 'light');
    $('meta-theme-color').setAttribute('content', escuro ? '#0b100e' : '#0e6b5c');
    try { localStorage.setItem(THEME_KEY, escuro ? 'dark' : 'light'); } catch (e) { /* sem storage */ }
    sincronizarTema();
  });

  /* ---------------- instalação do PWA ---------------- */
  var promptInstalacao = null;
  var ehStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var ehIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);

  function mostrarBotaoInstalar() {
    if (!ehStandalone) $('btn-instalar').hidden = false;
  }
  async function dispararInstalacao() {
    if (promptInstalacao) {
      try {
        promptInstalacao.prompt();
        var escolha = await promptInstalacao.userChoice;
        if (escolha && escolha.outcome === 'accepted') {
          mostrarToast('HU Estuda instalado! Abra pelo ícone na tela inicial.', null, null);
        }
      } catch (e) { /* usuário dispensou */ }
      promptInstalacao = null;
      return;
    }
    if (ehIOS) {
      var d = $('dialog-ios');
      if (d && typeof d.showModal === 'function') d.showModal();
      return;
    }
    mostrarToast('Para instalar: abra o menu do navegador e toque em “Adicionar à tela inicial” / “Instalar app”.', null, null);
  }
  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    promptInstalacao = ev;
    mostrarBotaoInstalar();
    var banner = $('install-banner');
    if (!sessionStorage.getItem('hu-estuda-banner-fechado')) banner.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    promptInstalacao = null;
    $('btn-instalar').hidden = true;
    $('install-banner').hidden = true;
    mostrarToast('App instalado com sucesso. Bons estudos!', null, null);
  });
  $('btn-instalar').addEventListener('click', dispararInstalacao);
  $('btn-instalar-banner').addEventListener('click', dispararInstalacao);
  $('btn-instalar-fechar').addEventListener('click', function () {
    $('install-banner').hidden = true;
    try { sessionStorage.setItem('hu-estuda-banner-fechado', '1'); } catch (e) { /* ok */ }
  });
  $('btn-ios-fechar').addEventListener('click', function () { $('dialog-ios').close(); });
  if (ehIOS && !ehStandalone) mostrarBotaoInstalar();

  /* ---------------- Service Worker ---------------- */
  if ('serviceWorker' in navigator && /^https?:/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', function () {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              mostrarToast('Nova versão do HU Estuda disponível.', 'Atualizar agora', function () {
                worker.postMessage({ type: 'SKIP_WAITING' });
              });
            }
          });
        });
      }).catch(function (err) { console.warn('[HU Estuda] SW não registrado:', err); });
    });
    var recarregando = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (recarregando) return;
      recarregando = true;
      window.location.reload();
    });
  }

  /* ---------------- abas por seção (roteador por hash) ---------------- */
  var VIEWS = {
    inicio: ['inicio', 'atualizacao-2026', 'fontes'],
    painel: ['painel', 'lacunas', 'modulos'],
    aulas: ['aulas'],
    flashcards: ['flashcards'],
    simulado: ['triagem', 'simulado'],
    redacao: ['redacao'],
  };
  var VIEW_OF_SECTION = {};
  Object.keys(VIEWS).forEach(function (view) {
    VIEWS[view].forEach(function (id) { VIEW_OF_SECTION[id] = view; });
  });

  function resolverRota(hash) {
    if (!hash) return { view: 'inicio', targetId: 'inicio' };
    if (VIEWS[hash]) return { view: hash, targetId: hash };
    var el = $(hash);
    if (!el) return { view: 'inicio', targetId: 'inicio' };
    var secao = el.closest ? el.closest('section[id]') : null;
    var view = (secao && VIEW_OF_SECTION[secao.id]) || 'inicio';
    return { view: view, targetId: hash };
  }

  function aplicarView(view, targetId, opcoes) {
    opcoes = opcoes || {};
    var visiveis = VIEWS[view] || VIEWS.inicio;
    document.querySelectorAll('main > section[id]').forEach(function (sec) {
      sec.hidden = visiveis.indexOf(sec.id) === -1;
    });
    document.querySelectorAll('.topnav a, .bottom-nav a, .brand').forEach(function (a) {
      if (a.getAttribute('href') === '#' + view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    var alvo = $(targetId) || $(visiveis[0]);
    if (alvo) {
      alvo.scrollIntoView({ block: 'start' });
      if (opcoes.foco) {
        var h = alvo.querySelector('h1, h2');
        if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      }
    }
  }

  function aplicarRota(comFoco) {
    var rota = resolverRota(window.location.hash.slice(1));
    aplicarView(rota.view, rota.targetId, { foco: comFoco });
  }
  window.addEventListener('hashchange', function () { aplicarRota(false); });
  window.addEventListener('popstate', function () { aplicarRota(false); });
  document.querySelectorAll('.nav-view-link').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      var view = a.getAttribute('data-view');
      if (!view || !VIEWS[view]) return;
      if (window.location.hash !== '#' + view) history.pushState(null, '', '#' + view);
      aplicarView(view, view, { foco: true });
    });
  });

  /* ---------------- início ---------------- */
  $('hero-contagem').textContent = '5 aulas completas • ' + FLASHCARDS.length + ' flashcards • '
    + QUESTOES.length + ' questões • ' + LACUNAS.length + ' alertas de auditoria';
  $('redacao-editor').value = state.essayText || '';
  montarFiltroFlashcards();
  montarFiltrosQuiz();
  restaurarChecklists();
  renderLacunas();
  renderModulos();
  aplicarFiltroFlashcards();
  renderQuizzes();
  atualizarMetricas();
  renderTimer();
  sincronizarTema();
  aplicarRota(false);
  atualizarPainel();
})();
