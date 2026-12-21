/*
 * Tradução opcional (pt-BR padrão → inglês).
 * Módulo isolado: para remover, apague este arquivo, a tag <script src="./i18n.js">
 * e os botões com o atributo data-lang-toggle no index.html.
 *
 * Funcionamento: com o inglês ativo, os textos em português exibidos na tela são
 * substituídos pelo equivalente em inglês (dicionário abaixo). Os dados do usuário
 * (localStorage) permanecem inalterados.
 */
(function () {
  'use strict';

  const LANG_KEY = 'rotina_app_lang_v1';
  const MANUAL_URL = {
    pt: 'https://github.com/Voigres/ControleRotina/blob/main/docs/MANUAL.md',
    en: 'https://github.com/Voigres/ControleRotina/blob/main/docs/MANUAL.en.md',
  };
  const TITLE = { pt: 'Controle de Tempo da Rotina', en: 'Routine Time Tracker' };

  // ---------------------------------------------------------
  // Dicionário PT → EN (texto exato, com espaços normalizados)
  // ---------------------------------------------------------
  const DICT = {
    // Cabeçalho, abas e navegação de datas
    'Controle de Tempo da Rotina': 'Routine Time Tracker',
    'Alternar tema claro/escuro': 'Toggle light/dark theme',
    'Hoje': 'Today',
    'Rotina': 'Routine',
    'Histórico': 'History',
    'Dia anterior': 'Previous day',
    'Próximo dia': 'Next day',
    'Voltar para Hoje': 'Back to Today',
    'Ir para Hoje': 'Go to Today',
    'Você está visualizando e editando os registros de outro dia. O cronômetro ao vivo sempre registra no dia de hoje.':
      'You are viewing and editing records from another day. The live timer always records on today\'s date.',

    // Cartão do cronômetro
    'Carregando...': 'Loading...',
    'Horário livre': 'Free time',
    'Aguardando': 'Waiting',
    'Em Foco': 'In Focus',
    'Em Pausa': 'Paused',
    'Trabalho': 'Work',
    'Pessoal': 'Personal',
    'Pausa': 'Break',
    'Iniciar Bloco de Trabalho': 'Start Work Block',
    '← Bloco anterior': '← Previous block',
    'Próximo bloco →': 'Next block →',
    'Pausar (Interrupção)': 'Pause (Interruption)',
    'Encerrar': 'Stop',
    'Retomar Trabalho': 'Resume Work',
    'Encerrar sem retomar': 'Stop without resuming',
    'Motivo da interrupção (opcional)': 'Interruption reason (optional)',
    'Salvo ao retomar/encerrar': 'Saved on resume/stop',
    'Ex: Ligação urgente, dúvida de colega, café...': 'e.g. Urgent call, coworker question, coffee...',
    'Reunião': 'Meeting',
    'Assunto pessoal': 'Personal matter',
    'Café / Água': 'Coffee / Water',
    'Imprevisto': 'Unexpected issue',

    // Resumo do dia
    'Resumo do Dia': 'Daily Summary',
    'Meta atingida!': 'Goal reached!',
    'Total Trabalhado': 'Total Worked',
    'Maior Foco': 'Longest Focus',
    'Interrupções': 'Interruptions',
    'Interrupção': 'Interruption',
    'Maior foco:': 'Longest focus:',
    '• Interrupções:': '• Interruptions:',

    // Linha do tempo
    'Trechos & Interrupções': 'Segments & Interruptions',
    'Adicionar trecho': 'Add segment',
    'Nenhum trecho registrado neste dia.': 'No segments recorded on this day.',
    'Inicie o cronômetro ou adicione um trecho manualmente.': 'Start the timer or add a segment manually.',
    'Editar trecho': 'Edit segment',
    'Excluir trecho': 'Delete segment',
    'Editar interrupção': 'Edit interruption',
    'Excluir interrupção': 'Delete interruption',
    'Sem motivo anotado': 'No reason noted',

    // Aba Rotina
    'Meta Diária de Trabalho': 'Daily Work Goal',
    'Soma planejada na rotina:': 'Planned total in routine:',
    'Blocos Planejados': 'Planned Blocks',
    'Restaurar padrão': 'Restore default',
    'Novo bloco': 'New block',
    'até': 'to',
    'Nome do bloco': 'Block name',
    'Remover bloco': 'Remove block',
    'Nenhum bloco configurado.': 'No blocks configured.',

    // Aba Histórico
    'Dias Registrados': 'Recorded Days',
    'Nenhum dia registrado ainda.': 'No days recorded yet.',
    'Seus dias trabalhados aparecerão aqui automaticamente.': 'Your worked days will appear here automatically.',
    'Seus dados ficam salvos localmente neste navegador.': 'Your data is stored locally in this browser.',
    'Exportar Backup (JSON)': 'Export Backup (JSON)',
    'Importar Backup (JSON)': 'Import Backup (JSON)',

    // Rodapé
    'Desenvolvido por': 'Developed by',
    'GitHub / Contribuir': 'GitHub / Contribute',

    // Modais
    'Adicionar Trecho': 'Add Segment',
    'Adicionar Trecho de Trabalho': 'Add Work Segment',
    'Editar Trecho de Trabalho': 'Edit Work Segment',
    'Editar Interrupção': 'Edit Interruption',
    'Hora início': 'Start time',
    'Hora fim': 'End time',
    'Nota (opcional)': 'Note (optional)',
    'Ex: Relatório mensal, revisão de código...': 'e.g. Monthly report, code review...',
    'Cancelar': 'Cancel',
    'Salvar': 'Save',
    'A hora de fim deve ser maior que a hora de início.': 'End time must be later than start time.',
    'Confirmar ação': 'Confirm action',
    'Deseja continuar?': 'Do you want to continue?',
    'Confirmar': 'Confirm',
    'Deseja remover este trecho de trabalho?': 'Do you want to remove this work segment?',
    'Deseja remover esta interrupção?': 'Do you want to remove this interruption?',
    'Restaurar rotina padrão': 'Restore default routine',
    'Isso substituirá seus blocos atuais e voltará a meta para 8h.': 'This will replace your current blocks and reset the goal to 8h.',
    'Importar backup': 'Import backup',
    'Os dados atuais serão substituídos pelos dados do arquivo.': 'Current data will be replaced by the data in the file.',

    // Mensagens (toasts)
    'Salvo!': 'Saved!',
    'Trecho salvo. Em pausa.': 'Segment saved. Paused.',
    'Interrupção registrada. Trabalho retomado!': 'Interruption recorded. Work resumed!',
    'Interrupção registrada. Sessão encerrada.': 'Interruption recorded. Session ended.',
    'Registro salvo com sucesso!': 'Record saved successfully!',
    'Trecho excluído.': 'Segment deleted.',
    'Interrupção excluída.': 'Interruption deleted.',
    'Meta diária atualizada!': 'Daily goal updated!',
    'Bloco removido.': 'Block removed.',
    'Bloco adicionado!': 'Block added!',
    'Rotina padrão restaurada!': 'Default routine restored!',
    'Backup exportado!': 'Backup exported!',
    'Arquivo JSON inválido.': 'Invalid JSON file.',
    'Backup importado com sucesso!': 'Backup imported successfully!',
    'Erro ao ler o arquivo JSON.': 'Error reading JSON file.',

    // Nomes dos blocos da rotina padrão
    'Café e Leitura': 'Coffee & Reading',
    'Trabalho — Bloco 1': 'Work — Block 1',
    'Trabalho — Bloco 2': 'Work — Block 2',
    'Trabalho — Bloco 3': 'Work — Block 3',
    'Intervalo Assuntos Pessoais': 'Break: Personal Matters',
    'Almoço': 'Lunch',

    // Modal de boas-vindas
    'Alertas de início de bloco': 'Block start alerts',
    'Como funciona': 'How it works',
    'Ativo: vibra e notifica no início de cada bloco. Mantenha o app aberto.': 'On: vibrates and notifies at the start of each block. Keep the app open.',
    'Notificações bloqueadas no navegador: apenas vibração e tela acesa. Libere nas configurações do site.': 'Notifications are blocked in the browser: vibration and screen-on only. Allow them in the site settings.',
    'Este navegador não suporta notificações: apenas vibração e tela acesa.': "This browser doesn't support notifications: vibration and screen-on only.",
    'Quando ativado, o app avisa você no horário exato em que cada bloco da rotina começa.': 'When turned on, the app alerts you at the exact time each block of your routine starts.',
    'Vibração e notificação: no início de cada bloco planejado, o celular vibra e exibe uma notificação com o nome do bloco.': 'Vibration and notification: at the start of each planned block, your phone vibrates and shows a notification with the block name.',
    'Tela acesa: enquanto o app estiver aberto e os alertas ativos, a tela não apaga, para que o aviso não se perca.': 'Screen on: while the app is open and alerts are on, the screen stays awake so the alert is not missed.',
    'Permissão: ao ativar, o navegador pede permissão para enviar notificações. Toque em "Permitir".': 'Permission: when you turn it on, the browser asks for permission to send notifications. Tap "Allow".',
    'Mantenha o app aberto: não há servidor, então os alertas só funcionam com o app aberto (de preferência instalado na tela inicial). Se você fechá-lo, os avisos param.': 'Keep the app open: there is no server, so alerts only work while the app is open (preferably installed on your home screen). If you close it, the alerts stop.',
    'Observações: o modo "Não Perturbe" ou a vibração desativada no sistema silenciam o aviso; iPhone/iPad não vibram pelo navegador; manter a tela acesa aumenta o consumo de bateria.': 'Notes: "Do Not Disturb" mode or system vibration turned off silences the alert; iPhone/iPad do not vibrate from the browser; keeping the screen on increases battery use.',
    'Testar agora': 'Test now',
    'Você está abrindo o arquivo direto do computador (file://). Nesse modo o navegador não guarda a permissão de notificação e pergunta toda vez. Use o site publicado (https) ou um servidor local (localhost).': "You are opening the file directly from your computer (file://). In this mode the browser doesn't remember the notification permission and asks every time. Use the published site (https) or a local server (localhost).",
    'A permissão de notificação não foi concedida. Toque em "Permitir" quando o navegador perguntar.': 'Notification permission was not granted. Tap "Allow" when the browser asks.',
    'Entendi': 'Got it',

    // Modal de boas-vindas
    'Bem-vindo ao Controle de Tempo!': 'Welcome to the Routine Time Tracker!',
    'Trabalhando de casa, eu estava perdendo a noção das horas e passando de 10h por dia. Criei este app para retomar o controle da minha rotina — e espero que ajude você também!':
      'Working from home, I was losing track of time and going over 10 hours a day. I built this app to take back control of my routine — and I hope it helps you too!',
    'Começar a usar': 'Get started',
    'Fechar': 'Close',
  };

  // Trechos com HTML interno (elementos marcados com data-i18n-html="chave")
  const HTML_EN = {
    'welcome.b1': '<strong>Routine-based timer:</strong> automatically detects the block for the current time (<em>Work</em>, <em>Personal</em> or <em>Break</em>).',
    'welcome.b2': '<strong>Interruptions &amp; goal:</strong> log pauses with a reason and track your daily goal in real time.',
    'welcome.b3': '<strong>100% local &amp; installable:</strong> your data stays only in your browser (with JSON backup) and you can install it on your phone as an app.',
  };

  // Nome de bloco com sufixo opcional de horário: "Nome (06:30 – 09:00)"
  function trTitle(s) {
    const m = s.match(/^(.*?)(\s\(\d{2}:\d{2} – \d{2}:\d{2}\))?$/);
    return translate(m[1]) + (m[2] || '');
  }

  // Frases com valores dinâmicos
  const RULES = [
    [/^Agora na rotina: (.+)$/, (m) => 'Now in routine: ' + trTitle(m[1])],
    [/^Iniciar (.+)$/, (m) => 'Start ' + trTitle(m[1])],
    [/^(.+) iniciado!$/, (m) => trTitle(m[1]) + ' started!'],
    [/^(.+) encerrado e salvo!$/, (m) => trTitle(m[1]) + ' stopped and saved!'],
    [/^Meta: (.+)$/, (m) => 'Goal: ' + m[1]],
    [/^(\d+)% da meta$/, (m) => m[1] + '% of goal'],
    [/^Faltam (.+)$/, (m) => m[1] + ' remaining'],
    [/^\+(.+) acima da meta$/, (m) => '+' + m[1] + ' above goal'],
    [/^(.+) pausado$/, (m) => m[1] + ' paused'],
    [/^Hoje • (.+)$/, (m) => 'Today • ' + m[1]],
    [/^(\d+) dias?$/, (m) => m[1] + (m[1] === '1' ? ' day' : ' days')],
  ];

  function translate(key) {
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (const [re, fn] of RULES) {
      const m = key.match(re);
      if (m) return fn(m);
    }
    return key;
  }

  // ---------------------------------------------------------
  // Estado e rastreamento dos originais (para poder voltar ao PT)
  // ---------------------------------------------------------
  let lang = 'pt';
  try { lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'pt'; } catch (_) {}

  const ATTRS = ['title', 'placeholder', 'aria-label'];
  const textRec = new WeakMap();  // Text    -> { pt, en }
  const attrRec = new WeakMap();  // Element -> { attr: { pt, en } }
  const valRec = new WeakMap();   // Input   -> { pt, en }
  const htmlRec = new WeakMap();  // Element -> innerHTML original
  let observer = null;

  const SKIP = 'script,style,textarea,[data-no-i18n],[data-i18n-html]';

  function processText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    const cur = node.nodeValue;
    const rec = textRec.get(node);
    if (rec && cur === rec.en) return;
    const m = cur.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2].replace(/\s+/g, ' ');
    if (!core || !/[A-Za-zÀ-ÿ]/.test(core)) { textRec.delete(node); return; }
    const en = translate(core);
    if (en === core) { textRec.delete(node); return; }
    const out = m[1] + en + m[3];
    textRec.set(node, { pt: cur, en: out });
    node.nodeValue = out;
  }

  function processAttrs(el) {
    if (el.closest('[data-no-i18n]')) return;
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a);
      const recs = attrRec.get(el) || {};
      if (recs[a] && cur === recs[a].en) continue;
      const en = translate(cur.replace(/\s+/g, ' ').trim());
      if (en === cur.trim()) { delete recs[a]; continue; }
      recs[a] = { pt: cur, en };
      attrRec.set(el, recs);
      el.setAttribute(a, en);
    }
  }

  function processValue(el) {
    if (!el.matches || !el.matches('input[data-field="title"]')) return;
    const cur = el.value;
    const rec = valRec.get(el);
    if (rec && cur === rec.en) return;
    const en = translate(cur.trim());
    if (en === cur.trim()) { valRec.delete(el); return; }
    valRec.set(el, { pt: cur, en });
    el.value = en;
  }

  function processHtml(el) {
    const key = el.getAttribute('data-i18n-html');
    if (!HTML_EN[key]) return;
    if (!htmlRec.has(el)) htmlRec.set(el, el.innerHTML);
    el.innerHTML = HTML_EN[key];
  }

  function walk(root) {
    if (root.nodeType === 3) { processText(root); return; }
    if (root.nodeType !== 1) return;
    const els = [root, ...root.querySelectorAll('*')];
    for (const el of els) {
      processAttrs(el);
      processValue(el);
      if (el.hasAttribute('data-i18n-html')) processHtml(el);
    }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) processText(tw.currentNode);
  }

  function restore() {
    const body = document.body;
    const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode;
      const rec = textRec.get(n);
      if (rec && n.nodeValue === rec.en) n.nodeValue = rec.pt;
      textRec.delete(n);
    }
    for (const el of body.querySelectorAll('*')) {
      const recs = attrRec.get(el);
      if (recs) {
        for (const a of Object.keys(recs)) {
          if (el.getAttribute(a) === recs[a].en) el.setAttribute(a, recs[a].pt);
        }
        attrRec.delete(el);
      }
      const v = valRec.get(el);
      if (v) {
        if (el.value === v.en) el.value = v.pt;
        valRec.delete(el);
      }
      if (htmlRec.has(el)) {
        el.innerHTML = htmlRec.get(el);
        htmlRec.delete(el);
      }
    }
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'childList') r.addedNodes.forEach(walk);
        else if (r.type === 'characterData') processText(r.target);
        else if (r.type === 'attributes') processAttrs(r.target);
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  function stopObserver() {
    if (observer) { observer.disconnect(); observer = null; }
  }

  function updateChrome() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = TITLE[lang];
    const manual = document.getElementById('link-manual');
    if (manual) manual.setAttribute('href', MANUAL_URL[lang]);
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.textContent = lang === 'en' ? 'PT' : 'EN';
      btn.setAttribute('title', lang === 'en' ? 'Mudar para Português' : 'Switch to English');
      btn.setAttribute('aria-label', lang === 'en' ? 'Mudar para Português' : 'Switch to English');
    });
  }

  function applyEnglish() {
    walk(document.body);
    startObserver();
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'pt';
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    updateChrome();
    if (lang === 'en') {
      // Re-renderiza o app (datas em en-US) e depois traduz toda a tela
      window.dispatchEvent(new Event('app:langchange'));
      applyEnglish();
    } else {
      stopObserver();
      restore();
      window.dispatchEvent(new Event('app:langchange'));
    }
  }

  window.AppI18n = {
    get lang() { return lang; },
    locale() { return lang === 'en' ? 'en-US' : 'pt-BR'; },
    tr(text) { return lang === 'en' ? trTitle(String(text)) : text; },
    setLang,
  };

  function init() {
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(lang === 'en' ? 'pt' : 'en'));
    });
    updateChrome();
    if (lang === 'en') applyEnglish();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
