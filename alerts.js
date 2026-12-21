/*
 * Alertas de início de bloco: vibração + notificação local + tela acesa (Wake Lock).
 * Módulo isolado e opcional: para remover, apague este arquivo, a tag <script src="./alerts.js">
 * e os trechos entre BEGIN/END ALERTAS no index.html.
 *
 * Lê a rotina de window.AppRoutine (exposto pelo app) e dispara no minuto exato
 * em que cada bloco planejado começa. A notificação sai pelo Service Worker
 * (registration.showNotification), que é o método confiável no Chrome do Android.
 */
(function () {
  'use strict';

  const KEY = 'rotina_app_alerts_v1';
  const ROUTINE_KEY = 'rotina_app_routine_v1';
  const VIBRATION = [300, 150, 300, 150, 500];
  const CHECK_MS = 15000;
  const $ = (id) => document.getElementById(id);

  let active = false;
  let intervalId = null;
  let wakeLock = null;
  let swReg = null;
  const fired = new Set(); // "YYYY-MM-DD|HH:MM|id" — evita repetir no mesmo minuto

  const lang = () => (window.AppI18n && window.AppI18n.lang) || 'pt';
  const tr = (s) => (window.AppI18n && window.AppI18n.tr ? window.AppI18n.tr(s) : s);

  const MSG = {
    pt: {
      title: (t) => `Hora da rotina: ${t}`,
      body: (h) => `Bloco programado para ${h}.`,
      testTitle: 'Teste do Controle de Tempo',
      testBody: 'Vibração e notificação funcionando!',
    },
    en: {
      title: (t) => `Routine time: ${t}`,
      body: (h) => `Block scheduled for ${h}.`,
      testTitle: 'Routine Time Tracker test',
      testBody: 'Vibration and notification are working!',
    },
  };

  // ---------------------------------------------------------
  // Dados da rotina
  // ---------------------------------------------------------
  function getBlocks() {
    try {
      if (window.AppRoutine) return window.AppRoutine.get() || [];
      const raw = localStorage.getItem(ROUTINE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function localDateKey(d) {
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  // ---------------------------------------------------------
  // Service Worker, Wake Lock e disparo do alerta
  // ---------------------------------------------------------
  async function ensureSW() {
    if (!('serviceWorker' in navigator)) return null;
    try {
      swReg = (await navigator.serviceWorker.getRegistration()) || (await navigator.serviceWorker.register('./sw.js'));
      await navigator.serviceWorker.ready;
    } catch (err) {
      console.warn('Service Worker indisponível para notificações:', err);
    }
    return swReg;
  }

  async function acquireWakeLock() {
    if (!('wakeLock' in navigator) || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (err) {
      wakeLock = null;
      console.warn('Wake Lock indisponível:', err);
    }
  }

  async function releaseWakeLock() {
    if (!wakeLock) return;
    try { await wakeLock.release(); } catch (_) {}
    wakeLock = null;
  }

  document.addEventListener('visibilitychange', () => {
    if (active && document.visibilityState === 'visible') acquireWakeLock();
  });

  async function fire(title, body) {
    if ('vibrate' in navigator) {
      try { navigator.vibrate(VIBRATION); } catch (_) {}
    }
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const options = {
      body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      vibrate: VIBRATION,
      tag: 'controle-rotina-alerta', // substitui o alerta anterior em vez de empilhar
      renotify: true,
      requireInteraction: true,
    };
    try {
      const reg = swReg || (('serviceWorker' in navigator) ? await navigator.serviceWorker.getRegistration() : null);
      if (reg && reg.showNotification) await reg.showNotification(title, options);
      else new Notification(title, options);
    } catch (err) {
      console.warn('Falha ao exibir notificação:', err);
    }
  }

  // ---------------------------------------------------------
  // Verificação do horário (a cada 15 s para não perder a virada do minuto)
  // ---------------------------------------------------------
  function check() {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const day = localDateKey(now);
    for (const block of getBlocks()) {
      if (block.start !== hhmm) continue;
      const key = `${day}|${hhmm}|${block.id || block.title}`;
      if (fired.has(key)) continue;
      fired.add(key);
      const m = MSG[lang()];
      fire(m.title(tr(block.title)), m.body(block.start));
    }
  }

  function startTimer() {
    clearInterval(intervalId);
    check();
    intervalId = setInterval(check, CHECK_MS);
  }

  // ---------------------------------------------------------
  // Interface: chave liga/desliga, status e modal de ajuda
  // ---------------------------------------------------------
  function updateUi() {
    const sw = $('alerts-switch');
    const knob = $('alerts-switch-knob');
    const status = $('alerts-status');
    if (!sw || !knob || !status) return;

    sw.setAttribute('aria-checked', String(active));
    sw.classList.toggle('bg-indigo-600', active);
    sw.classList.toggle('bg-slate-300', !active);
    sw.classList.toggle('dark:bg-surface-border', !active);
    knob.style.transform = active ? 'translateX(1.375rem)' : 'translateX(0.125rem)';

    if (!active) {
      status.classList.add('hidden');
      status.textContent = '';
      return;
    }
    let text = 'Ativo: vibra e notifica no início de cada bloco. Mantenha o app aberto.';
    if (!('Notification' in window)) {
      text = 'Este navegador não suporta notificações: apenas vibração e tela acesa.';
    } else if (Notification.permission === 'denied') {
      text = 'Notificações bloqueadas no navegador: apenas vibração e tela acesa. Libere nas configurações do site.';
    }
    status.textContent = text;
    status.classList.remove('hidden');
  }

  async function enable() {
    await ensureSW();
    if ('Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (_) {}
    }
    active = true;
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    await acquireWakeLock();
    startTimer();
    updateUi();
  }

  function disable() {
    active = false;
    try { localStorage.removeItem(KEY); } catch (_) {}
    clearInterval(intervalId);
    intervalId = null;
    releaseWakeLock();
    updateUi();
  }

  function openHelp() {
    const modal = $('alerts-help-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    showPermissionNote();
  }

  function closeHelp() {
    const modal = $('alerts-help-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  async function runTest() {
    await ensureSW();
    if ('Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (_) {}
      updateUi();
    }
    showPermissionNote();
    const m = MSG[lang()];
    fire(m.testTitle, m.testBody);
  }

  // Explica no modal por que a notificação não aparece (permissão não concedida / file://)
  function showPermissionNote() {
    const el = $('alerts-help-note');
    if (!el) return;
    let text = '';
    if (!('Notification' in window)) {
      text = 'Este navegador não suporta notificações: apenas vibração e tela acesa.';
    } else if (Notification.permission === 'denied') {
      text = 'Notificações bloqueadas no navegador: apenas vibração e tela acesa. Libere nas configurações do site.';
    } else if (Notification.permission !== 'granted') {
      text = location.protocol === 'file:'
        ? 'Você está abrindo o arquivo direto do computador (file://). Nesse modo o navegador não guarda a permissão de notificação e pergunta toda vez. Use o site publicado (https) ou um servidor local (localhost).'
        : 'A permissão de notificação não foi concedida. Toque em "Permitir" quando o navegador perguntar.';
    } else if (location.protocol === 'file:') {
      text = 'Você está abrindo o arquivo direto do computador (file://). Nesse modo o navegador não guarda a permissão de notificação e pergunta toda vez. Use o site publicado (https) ou um servidor local (localhost).';
    }
    el.textContent = text;
    el.classList.toggle('hidden', !text);
  }

  function init() {
    const sw = $('alerts-switch');
    if (!sw) return;
    sw.addEventListener('click', () => (active ? disable() : enable()));
    $('alerts-help')?.addEventListener('click', openHelp);
    $('alerts-help-close')?.addEventListener('click', closeHelp);
    $('alerts-help-test')?.addEventListener('click', runTest);
    $('alerts-help-modal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeHelp();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeHelp();
    });

    // Reativa automaticamente se o usuário já havia ligado (a permissão fica salva no navegador)
    let saved = false;
    try { saved = localStorage.getItem(KEY) === '1'; } catch (_) {}
    if (saved) {
      active = true;
      ensureSW();
      acquireWakeLock();
      startTimer();
    }
    updateUi();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
