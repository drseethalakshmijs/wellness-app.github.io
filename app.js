/* Wellness PWA — all data stays in this browser (localStorage). */
(function () {
  'use strict';
  const L = window.Logic, FOODS = window.FOODS, EX = window.EXERCISES, ROUT = window.ROUTINES, COND = window.Conditions;
  const KEY = 'wellness.v1';
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const ALLERGENS = ['gluten', 'lactose', 'nuts', 'egg', 'fish', 'soy'];
  const CUISINES = ['South Indian', 'North Indian', 'Italian', 'Chinese', 'Mediterranean', 'Mexican'];
  const SLOT_LABEL = { b: 'Breakfast', l: 'Lunch', d: 'Dinner', s: 'Snack' };
  const MOODS = [{ s: 1, n: 'Low' }, { s: 2, n: 'Meh' }, { s: 3, n: 'Okay' }, { s: 4, n: 'Good' }, { s: 5, n: 'Great' }];
  const TAGS = ['Calm', 'Grateful', 'Energetic', 'Tired', 'Anxious', 'Stressed', 'Irritable', 'Lonely'];
  const PROMPTS = ['What went well today, and why?', 'Name three things you are grateful for.', 'What drained your energy today? What gave you energy?', 'What is one small thing you can do tomorrow to look after yourself?', 'Write about something you are proud of this week.', 'What is on your mind right now? Let it all out.', 'How did your body feel today?'];

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    utensils: '<path d="M5 3v8a2 2 0 0 0 2 2 2 2 0 0 0 2-2V3M7 3v18M17 21V3c-2.5 1.5-3.5 4-3.5 7v3H17"/>',
    droplet: '<path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3z"/>',
    pill: '<path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7z"/><path d="m8.5 8.5 7 7"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    bellOff: '<path d="M13.7 21a2 2 0 0 1-3.4 0M18.6 13A17 17 0 0 1 18 8a6 6 0 0 0-9.3-5M6.3 6.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14M2 2l20 20"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m20 6-11 11-5-5"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>', edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    m1: '<circle cx="12" cy="12" r="9"/><path d="M8 16s1.5-2 4-2 4 2 4 2M9 9.5h.01M15 9.5h.01"/>',
    m2: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5h7M9 9.5h.01M15 9.5h.01"/>',
    m3: '<circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.5 1.2 4 1.2 4-1.2 4-1.2M9 9.5h.01M15 9.5h.01"/>',
    m4: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5S16 14 16 14M9 9.5h.01M15 9.5h.01"/>',
    m5: '<circle cx="12" cy="12" r="9"/><path d="M8 13h8a4 4 0 0 1-8 0zM9 9.5h.01M15 9.5h.01"/>',
  };
  const ic = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  // ---------- state
  const defaults = () => ({
    profile: { name: '', sex: 'female', age: 30, height: 160, weight: 60, activity: 'light', goal: 'maintain' },
    prefs: { diet: 'veg', cuisines: [], allergens: [], exclusions: '', conditions: [], conditionOther: '', meals: 4, diabetic: false, highProtein: false },
    plan: null, foodLog: {}, weights: [],
    water: { goal: 0, glass: 250, log: {}, remind: { on: false, start: '08:00', end: '21:00', every: 90 }, lastRemindAt: 0 },
    meds: [], medLog: {}, medSettings: { on: true, lead: 0, repeat: 15 },
    exercise: { log: {}, plan: [], remind: true },
    mind: {
      habits: [
        { id: 'h-med', name: 'Meditation', mins: 30, time: '06:30', days: null, remind: true },
        { id: 'h-me', name: 'Me time', mins: 30, time: '20:00', days: null, remind: true },
      ],
      habitLog: {},
      journal: { remind: true, time: '21:30', entries: {} },
      mood: { remind: true, times: ['10:00', '15:00', '20:30'], log: {} },
    },
    coach: { apiKey: '', model: 'claude-sonnet-5-5', shareMeds: false, shareConditions: false, persona: 'dietician', chats: { dietician: [], fitness: [] } },
    notified: {},
  });
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      const d = defaults();
      if (!raw) return d;
      for (const k of Object.keys(d)) {
        if (raw[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) d[k] = deepMerge(d[k], raw[k]); else if (raw[k] !== undefined) d[k] = raw[k];
      }
      const pr = d.prefs; if (pr.dislikes && !pr.exclusions) pr.exclusions = pr.dislikes; delete pr.dislikes;
      pr.cuisines = (pr.cuisines || []).filter((c) => CUISINES.includes(c));
      pr.conditions = (pr.conditions || []).filter((c) => COND.CONDITIONS.some((x) => x.id === c));
      return d;
    } catch (e) { return defaults(); }
  }
  function deepMerge(a, b) {
    for (const k of Object.keys(b)) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) a[k] = deepMerge(a[k], b[k]);
      else a[k] = b[k];
    }
    return a;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage full or blocked, data not saved!'); } }

  // ---------- helpers
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const dstr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dstr();
  const hm = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const minsOf = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const nowMin = (d = new Date()) => d.getHours() * 60 + d.getMinutes();
  const uid = () => Math.random().toString(36).slice(2, 9);
  const T = () => L.targets(S.profile);
  const pct = (a, b) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);
  const fmt = (n) => Math.round(n * 10) / 10;
  const sumFood = (arr) => arr.reduce((t, e) => ({ kcal: t.kcal + e.kcal, p: t.p + e.p, c: t.c + e.c, f: t.f + e.f }), { kcal: 0, p: 0, c: 0, f: 0 });
  const dayFood = (d = today()) => S.foodLog[d] || [];
  const mult = (m) => (m === 0.5 ? '½' : m === 1 ? '' : String(m));
  function addDays(ds, n) { const d = new Date(ds + 'T12:00:00'); d.setDate(d.getDate() + n); return dstr(d); }
  const bar = (v, max, cls = '') => `<div class="bar ${cls} ${v > max && max && cls !== 'sage' ? 'over' : ''}"><i style="width:${pct(v, max)}%"></i></div>`;
  function parseTimes(str) {
    const out = String(str).split(/[,\s]+/).filter(Boolean).map((t) => { const m = t.match(/^(\d{1,2}):(\d{2})$/); return m && +m[1] < 24 && +m[2] < 60 ? `${pad(+m[1])}:${m[2]}` : null; });
    return out.length && !out.includes(null) ? [...new Set(out)].sort() : null;
  }
  // water in glasses
  const glassMl = () => S.water.glass || 250;
  const waterGoal = () => S.water.goal || (T() ? T().water : 2000);
  const waterToday = (d = today()) => (S.water.log[d] || []).reduce((a, e) => a + e.ml, 0);
  function fmtG(g) { const r = Math.round(g * 4) / 4, w = Math.floor(r), f = r - w; const fr = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[f]; return (w ? String(w) : '') + fr || '0'; }
  const toG = (ml) => ml / glassMl();

  function toast(msg, ms = 4500) {
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    $('#toasts').appendChild(el); setTimeout(() => el.remove(), ms);
  }
  async function notify(title, body, tag) {
    toast(`${title}: ${body}`, 9000);
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        const reg = navigator.serviceWorker && (await navigator.serviceWorker.getRegistration());
        if (reg) reg.showNotification(title, { body, tag, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' });
        else new Notification(title, { body, tag });
      } catch (e) { /* toast already shown */ }
    }
  }
  function download(name, text, type = 'text/plain') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function logEx(type, mins, notes) {
    (S.exercise.log[today()] = S.exercise.log[today()] || []).push({ id: uid(), type, mins, notes: notes || '', kcal: L.exerciseKcal(type, mins, S.profile.weight) });
  }
  // habits
  const habitMins = (d, h) => ((S.mind.habitLog[d] || {})[h.id]) || 0;
  const habitDone = (d, h) => habitMins(d, h) > 0;
  function setHabit(d, id, mins) { (S.mind.habitLog[d] = S.mind.habitLog[d] || {})[id] = mins; }
  function habitStreak(h) {
    let n = 0, d = today(); if (!habitDone(d, h)) d = addDays(d, -1);
    while (habitDone(d, h) && n < 400) { n++; d = addDays(d, -1); }
    return n;
  }

  // ---------- timers (exercise, routines, meditation)
  let timer = null, audio = null, wake = null;
  function beep(f = 880, ms = 160) {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.value = 0.15; o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + ms / 1000); } catch (e) { /* no audio */ }
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* no vibration */ }
  }
  function buildPhases(t) {
    const ph = [{ n: 'Get ready', s: 5, type: 'prep' }];
    for (let r = 1; r <= t.rounds; r++) {
      ph.push({ n: t.rounds > 1 ? `${t.name}, round ${r} of ${t.rounds}` : t.name, s: t.work, type: 'work' });
      if (t.rest && r < t.rounds) ph.push({ n: 'Rest', s: t.rest, type: 'rest' });
    }
    return ph;
  }
  function startTimer(cfg) {
    if (timer && !confirm('A timer is already running. Replace it?')) return;
    timer = Object.assign({}, cfg, { idx: 0, paused: false, remainMs: 0, lastSec: null, total: cfg.phases.reduce((a, p) => a + p.s, 0), endsAt: Date.now() + cfg.phases[0].s * 1000 });
    beep(660, 120);
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { wake = w; }).catch(() => {}); } catch (e) { /* optional */ }
    render();
  }
  function timerLeftMs() {
    if (!timer) return 0;
    const cur = timer.paused ? timer.remainMs : Math.max(0, timer.endsAt - Date.now());
    let rest = 0; for (let i = timer.idx + 1; i < timer.phases.length; i++) rest += timer.phases[i].s * 1000;
    return cur + rest;
  }
  function finishTimer(completed) {
    const t = timer; const left = completed ? 0 : timerLeftMs();
    const elapsedS = Math.round((t.total * 1000 - left) / 1000);
    timer = null; if (wake) { try { wake.release(); } catch (e) { /* ignore */ } wake = null; }
    const mins = Math.round(elapsedS / 60);
    if (completed) beep(988, 500);
    if (mins >= 1 && (completed || confirm(`Log ${mins} min of "${t.title}"?`))) {
      if (t.kind === 'exercise') { logEx(t.met || 'Other', mins, `${t.title} (timer)`); toast(`Logged ${mins} min workout.`); }
      if (t.kind === 'habit') { setHabit(today(), t.habitId, mins); toast(`Logged ${mins} min.`); }
    } else if (completed) toast('Timer finished.');
    save(); render();
  }
  function tickTimer() {
    if (!timer || timer.paused) return;
    const now = Date.now();
    while (timer && now >= timer.endsAt) {
      timer.idx++;
      if (timer.idx >= timer.phases.length) { finishTimer(true); return; }
      timer.endsAt += timer.phases[timer.idx].s * 1000; timer.lastSec = null;
      beep(timer.phases[timer.idx].type === 'rest' ? 520 : 880, 250);
      render();
    }
    if (!timer) return;
    const left = Math.ceil((timer.endsAt - now) / 1000);
    if (left <= 3 && left >= 1 && timer.lastSec !== left) { timer.lastSec = left; beep(700, 90); }
    updateTimerUI();
  }
  function updateTimerUI() {
    if (!timer) return;
    const ph = timer.phases[timer.idx];
    const left = timer.paused ? timer.remainMs : Math.max(0, timer.endsAt - Date.now());
    const secs = Math.ceil(left / 1000), txt = `${pad(Math.floor(secs / 60))}:${pad(secs % 60)}`;
    const nx = timer.phases[timer.idx + 1];
    document.querySelectorAll('[data-tm="time"]').forEach((e) => { e.textContent = txt; });
    document.querySelectorAll('[data-tm="phase"]').forEach((e) => { e.textContent = ph.n; });
    document.querySelectorAll('[data-tm="bar"]').forEach((e) => { e.style.width = Math.min(100, Math.max(0, (1 - left / (ph.s * 1000)) * 100)) + '%'; });
    document.querySelectorAll('[data-tm="next"]').forEach((e) => { e.textContent = nx ? `Next: ${nx.n} (${nx.s >= 60 ? Math.round(nx.s / 6) / 10 + ' min' : nx.s + ' s'})` : 'Last phase'; });
    document.querySelectorAll('.card.timer').forEach((e) => { e.dataset.ph = ph.type; });
  }
  function timerCard(kinds) {
    if (!timer || (kinds && !kinds.includes(timer.kind))) return '';
    const ph = timer.phases[timer.idx];
    return `<div class="card timer" data-ph="${ph.type}"><div class="muted">${esc(timer.title)}</div><div class="tphase" data-tm="phase">${esc(ph.n)}</div><div class="tclock" data-tm="time">--:--</div>
      <div class="bar"><i data-tm="bar" style="width:0"></i></div><div class="muted" data-tm="next"></div>
      <div class="row" style="margin-top:10px"><button class="primary" data-act="tpause">${timer.paused ? ic('play', 16) + ' Resume' : ic('pause', 16) + ' Pause'}</button><button data-act="tskip">Skip</button><button class="danger" data-act="tstop">Stop</button></div></div>`;
  }
  function renderTimerBar() {
    const el = $('#tbar'); if (!el) return;
    const hasCard = !!document.querySelector('.card.timer');
    if (!timer || hasCard) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="mini">${ic('timer', 18)}<span>${esc(timer.title)}</span><b data-tm="time">--:--</b><button data-act="tpause" aria-label="Pause or resume">${ic(timer.paused ? 'play' : 'pause', 14)}</button><button data-act="tstop" aria-label="Stop">${ic('x', 14)}</button></div>`;
  }
  setInterval(tickTimer, 250);

  // ---------- routing / shell
  const ROUTES = [['today', 'home', 'Today'], ['diet', 'utensils', 'Diet'], ['water', 'droplet', 'Water'], ['meds', 'pill', 'Meds'], ['move', 'activity', 'Move'], ['mind', 'heart', 'Mind'], ['insights', 'chart', 'Insights']];
  const ui = { dietTab: 'plan', planDay: 0, logDate: today(), moveTab: 'ideas', exCat: 'All', openEx: null, wq: 1, moodSel: 0, editHabit: null, range: 7, jdraft: '', typing: false };
  const route = () => (location.hash.replace('#', '') || 'today');
  function render() {
    const r = route();
    $('#top').innerHTML = `<div class="tb"><span class="brand">Wellness</span><span><a href="#coach" class="${r === 'coach' ? 'on' : ''}" aria-label="AI coach">${ic('sparkles')}</a><a href="#me" class="${r === 'me' ? 'on' : ''}" aria-label="Profile and settings">${ic('user')}</a></span></div>`;
    $('#nav').innerHTML = ROUTES.map(([k, i, n]) => `<a href="#${k}" class="${k === r ? 'on' : ''}">${ic(i, 22)}${n}</a>`).join('');
    const v = { today: viewToday, diet: viewDiet, water: viewWater, meds: viewMeds, move: viewMove, mind: viewMind, insights: viewInsights, coach: viewCoach, me: viewMe }[r] || viewToday;
    const keep = window.scrollY;
    $('#view').innerHTML = v();
    try { window.scrollTo(0, keep); } catch (e) { /* jsdom */ }
    const chat = $('.chat'); if (chat) chat.scrollTop = chat.scrollHeight;
    renderTimerBar(); updateTimerUI();
  }
  window.addEventListener('hashchange', () => { try { window.scrollTo(0, 0); } catch (e) { /* jsdom */ } render(); });

  const needsProfile = () => (S.profile.weight && S.profile.height ? '' : '<div class="warn">Set up your profile in <a href="#me">Me</a> first.</div>');
  const todayHabits = () => S.mind.habits.filter((h) => !h.days || h.days.includes(new Date().getDay()));

  // ----- Today
  function viewToday() {
    const t = T(), d = today();
    const f = sumFood(dayFood(d)), w = waterToday(d), wg = waterGoal();
    const ex = S.exercise.log[d] || [];
    const exMin = ex.reduce((a, e) => a + e.mins, 0), exK = ex.reduce((a, e) => a + e.kcal, 0);
    const due = medsForDay(new Date()), taken = due.filter((x) => isTaken(d, x)).length;
    const hs = todayHabits(), hDone = hs.filter((h) => habitDone(d, h)).length;
    const moods = (S.mind.mood.log[d] || []);
    const hello = S.profile.name ? `Hello, ${esc(S.profile.name)}` : 'Hello';
    const kc = t ? pct(f.kcal, t.kcal) : 0, C = 2 * Math.PI * 30;
    return `<div class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</div><h1>${hello}</h1>
    ${needsProfile()}${timerCard(['exercise', 'habit'])}
    <div class="card row" style="flex-wrap:nowrap"><svg width="86" height="86" viewBox="0 0 76 76" role="img" aria-label="Calories eaten ${Math.round(f.kcal)}"><circle cx="38" cy="38" r="30" fill="none" stroke="var(--soft)" stroke-width="8"/><circle cx="38" cy="38" r="30" fill="none" stroke="var(--brand)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * kc / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 38 38)"/><text x="38" y="42" text-anchor="middle" font-size="13" fill="var(--ink)" font-family="Georgia,serif">${Math.round(f.kcal)}</text></svg>
      <div class="grow"><div class="row sp"><b class="serif">Calories</b><a href="#diet">Log food</a></div><div class="muted">of ${t ? t.kcal : '—'} kcal</div><div class="muted">Protein ${fmt(f.p)}${t ? '/' + t.protein : ''} g · Carbs ${fmt(f.c)}${t ? '/' + t.carbs : ''} g · Fat ${fmt(f.f)}${t ? '/' + t.fat : ''} g</div></div></div>
    <div class="grid2"><div class="card sage"><div class="muted">Water</div><div class="serif" style="font-size:1.3rem">${fmtG(toG(w))} <span class="muted">of ${fmtG(toG(wg))} glasses</span></div>${bar(w, wg, 'sage')}<button class="small sagebtn" data-act="wgl" data-g="1">${ic('plus', 14)} 1 glass</button></div>
    <div class="card clay"><div class="muted">Medication</div><div class="serif" style="font-size:1.3rem">${due.length ? `${taken} of ${due.length}` : 'None today'}</div>${bar(taken, due.length || 1)}<a href="#meds" style="color:inherit">Open</a></div></div>
    ${due.filter((x) => !isTaken(d, x)).slice(0, 3).map((x) => `<div class="card row sp"><span>${ic('pill', 18)} ${esc(x.med.name)} <span class="muted">${x.time}</span></span><button class="small primary" data-act="take" data-id="${x.med.id}" data-t="${x.time}">Taken</button></div>`).join('')}
    <div class="card"><div class="row sp"><b class="serif">Mind</b><a href="#mind">Open</a></div>
      ${hs.length ? hs.map((h) => `<div class="item"><span>${habitDone(d, h) ? ic('check', 18) : ic('clock', 18)} ${esc(h.name)} <span class="muted">${h.mins ? h.mins + ' min, ' : ''}${h.time}</span></span>${habitDone(d, h) ? '<span class="pill">Done</span>' : `<button class="small primary" data-act="habit-done" data-id="${h.id}">Done</button>`}</div>`).join('') : '<p class="muted">No habits set for today.</p>'}
      <div class="muted" style="margin-top:6px">${hs.length ? `${hDone} of ${hs.length} habits · ` : ''}${moods.length ? `Mood checked in ${moods.length}×` : 'No mood check-in yet'}</div></div>
    <div class="card"><div class="row sp"><b class="serif">Movement</b><a href="#move">Open</a></div><div><b>${exMin}</b> min · <b>${exK}</b> kcal burned today</div>${nextExercise()}</div>`;
  }
  function nextExercise() {
    const now = new Date(); const items = S.exercise.plan.filter((p) => p.day === now.getDay() && p.time >= hm(now)).sort((a, b) => a.time.localeCompare(b.time));
    return items.length ? `<div class="muted">Next: ${esc(items[0].type)} at ${items[0].time} (${items[0].mins} min)</div>` : '';
  }

  // ----- Diet
  function viewDiet() {
    const tabs = [['plan', 'Diet chart'], ['log', 'Food log'], ['prefs', 'Preferences']];
    return `<h1>Diet</h1><div class="tabs">${tabs.map(([k, n]) => `<button class="${ui.dietTab === k ? 'on' : ''}" data-act="dtab" data-v="${k}">${n}</button>`).join('')}</div>` + ({ plan: dietPlan, log: dietLog, prefs: dietPrefs }[ui.dietTab])();
  }
  function dietPlan() {
    const t = T();
    if (!t) return needsProfile();
    const head = `<div class="card"><div class="muted">Daily target about <b>${t.kcal} kcal</b> · P ${t.protein} g · C ${t.carbs} g · F ${t.fat} g. Built from your preferences (<a href="#" data-act="dtab" data-v="prefs">edit</a>).</div>
      <div class="row" style="margin-top:8px"><button class="primary" data-act="genplan">${S.plan ? 'Regenerate 7-day chart' : 'Generate 7-day chart'}</button>${S.plan ? '<button data-act="printplan">Print / PDF</button>' : ''}</div></div>`;
    if (!S.plan) return condBanners() + head + condDietCard();
    const day = S.plan.days[ui.planDay] || S.plan.days[0];
    let tot = { kcal: 0, p: 0, c: 0, f: 0 };
    const meals = day.meals.map((m, mi) => {
      const s = L.sumItems(m.items); tot = { kcal: tot.kcal + s.kcal, p: tot.p + s.p, c: tot.c + s.c, f: tot.f + s.f };
      return `<div class="meal"><div class="row sp"><b class="serif">${esc(m.label)}</b><span class="muted">${s.kcal} kcal · P ${fmt(s.p)} g</span></div>
        ${m.items.map((i) => { const f = FOODS[i.id]; return `<div class="muted">• ${esc(f.name)}: ${mult(i.mult) ? mult(i.mult) + ' × ' : ''}${esc(f.serving)}${i.fixed ? ' <span class="pill">for your condition</span>' : ''}</div>`; }).join('')}
        <div class="row" style="margin-top:6px"><button class="small" data-act="logmeal" data-di="${ui.planDay}" data-mi="${mi}">Log this meal</button></div></div>`;
    }).join('');
    return condBanners() + head + `<div class="tabs">${S.plan.days.map((_, i) => `<button class="${ui.planDay === i ? 'on' : ''}" data-act="pday" data-v="${i}">Day ${i + 1}</button>`).join('')}</div>
      <div class="card">${meals}<hr style="border:0;border-top:1px solid var(--line)"><div class="row sp"><b>Day total</b><span>${Math.round(tot.kcal)} kcal · P ${fmt(tot.p)} · C ${fmt(tot.c)} · F ${fmt(tot.f)} g</span></div>
      <div class="muted">Portions are rounded to quarter steps, so totals can differ from your target by a few percent. Values are approximate.</div>
      <button class="small" style="margin-top:8px" data-act="regenday">Regenerate this day only</button></div>
      ${S.plan.warnings && S.plan.warnings.length ? `<div class="warn">${S.plan.warnings.map(esc).join('<br>')}</div>` : ''}${condDietCard()}`;
  }
  function dietLog() {
    const d = ui.logDate, log = dayFood(d), s = sumFood(log), t = T();
    return `<div class="card"><div class="row sp"><button class="small" data-act="logday" data-v="-1" aria-label="Previous day">‹</button><b>${d === today() ? 'Today' : d}</b><button class="small" data-act="logday" data-v="1" ${d >= today() ? 'disabled' : ''} aria-label="Next day">›</button></div>
      <div class="row sp" style="margin-top:6px"><span class="big">${Math.round(s.kcal)}</span><span class="muted">${t ? 'of ' + t.kcal + ' kcal' : 'kcal'} · P ${fmt(s.p)} · C ${fmt(s.c)} · F ${fmt(s.f)}</span></div>${t ? bar(s.kcal, t.kcal) : ''}
      ${log.length ? log.map((e) => `<div class="item"><span>${esc(e.name)} <span class="muted">${esc(SLOT_LABEL[e.slot] || '')}${e.qty && e.qty !== 1 ? ' · ×' + e.qty : ''}</span></span><span>${Math.round(e.kcal)} kcal <button class="small danger" data-act="delfood" data-id="${e.id}" aria-label="Delete">${ic('x', 14)}</button></span></div>`).join('') : '<p class="muted">Nothing logged yet.</p>'}</div>
      <div class="card"><h2>Add food</h2><form data-form="addfood">
        <label>Search database</label><input list="flist" name="q" placeholder="Start typing, e.g. dal, idli" autocomplete="off"><datalist id="flist">${FOODS.map((f) => `<option value="${esc(f.name)}">`).join('')}</datalist>
        <div class="grid2"><div><label>Servings</label><input name="qty" type="number" step="0.25" min="0.25" value="1"></div>
        <div><label>Meal</label><select name="slot">${Object.entries(SLOT_LABEL).map(([k, v]) => `<option value="${k}" ${k === guessSlot() ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
        <button class="primary" style="margin-top:10px">Add</button></form>
        <h3>Or enter manually</h3><form data-form="addcustom"><input name="name" placeholder="Food name" required>
        <div class="grid2" style="margin-top:6px"><input name="kcal" type="number" step="any" placeholder="kcal" required><input name="p" type="number" step="any" placeholder="protein g"></div>
        <div class="grid2" style="margin-top:6px"><input name="c" type="number" step="any" placeholder="carbs g"><input name="f" type="number" step="any" placeholder="fat g"></div>
        <button style="margin-top:8px">Add custom</button></form></div>`;
  }
  const guessSlot = () => { const h = new Date().getHours(); return h < 11 ? 'b' : h < 16 ? 'l' : h < 19 ? 's' : 'd'; };
  function dietPrefs() {
    const p = S.prefs;
    return `<div class="card"><form data-form="prefs">
      <label>Eating pattern</label><select name="diet">${[['vegan', 'Vegan'], ['veg', 'Vegetarian (with dairy)'], ['egg', 'Eggetarian'], ['nonveg', 'Non-vegetarian']].map(([k, n]) => `<option value="${k}" ${p.diet === k ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <label>Preferred cuisines (none = all)</label><div>${CUISINES.map((c) => `<label class="chk"><input type="checkbox" name="cuisines" value="${c}" ${p.cuisines.includes(c) ? 'checked' : ''}>${c}</label>`).join('')}</div>
      <label>Allergies / intolerances (hard exclusions)</label><div>${ALLERGENS.map((a) => `<label class="chk"><input type="checkbox" name="allergens" value="${a}" ${p.allergens.includes(a) ? 'checked' : ''}>${a}</label>`).join('')}</div>
      <label>Health conditions (used to adjust your diet chart and exercise advice)</label><div>${COND.CONDITIONS.map((c) => `<label class="chk"><input type="checkbox" name="conditions" value="${c.id}" ${p.conditions.includes(c.id) ? 'checked' : ''}>${c.label}</label>`).join('')}</div>
      <label>Other condition or doctor's diet instructions (optional)</label><input name="conditionOther" value="${esc(p.conditionOther)}" placeholder="e.g. avoid grapefruit, low-potassium diet">
      <label>Foods to exclude due to a disease condition or medical restriction (words, comma separated)</label><input name="exclusions" value="${esc(p.exclusions)}" placeholder="e.g. paneer, rajma, fried">
      ${p.conditions.length ? `<div class="muted" style="margin-top:6px">Also avoided automatically for your conditions: ${autoExcluded().map(esc).join(', ') || 'nothing specific'}.</div>` : ''}
      <label>Meals per day</label><select name="meals">${[3, 4, 5].map((n) => `<option ${p.meals === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <div style="margin-top:8px"><label class="chk"><input type="checkbox" name="diabetic" ${p.diabetic ? 'checked' : ''}>Lower-GI choices (skip white rice, poha, dosa, parathas)</label><br>
      <label class="chk"><input type="checkbox" name="highProtein" ${p.highProtein ? 'checked' : ''}>Favour high-protein foods</label></div>
      <button class="primary" style="margin-top:10px">Save preferences</button></form>
      <p class="muted">Condition-based adjustments follow general dietary guidance and are not a prescription. They cannot replace your doctor or dietitian, so please review the chart with them, especially if you take medication, are pregnant, or have kidney, heart or liver disease.</p></div>`;
  }
  function autoExcluded() {
    const r = COND.rules(S.prefs);
    return FOODS.filter((f) => ((r.excludeHG && f.hg) || r.exclude.has(f.name)) && !COND.ADD_ONLY.includes(f.name)).map((f) => f.name);
  }
  function condBanners() { return COND.rules(S.prefs).banners.map((b) => `<div class="warn">${esc(b)}</div>`).join(''); }
  function condDietCard() {
    const act = COND.active(S.prefs); if (!act.length && !S.prefs.conditionOther) return '';
    return `<div class="card"><b class="serif">Guidance for your conditions</b>${act.map((c) => `<h3>${esc(c.label)}</h3><ul class="tips">${c.diet.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}${S.prefs.conditionOther ? `<h3>Your doctor's instructions</h3><div class="muted">${esc(S.prefs.conditionOther)} (kept for reference. Please apply these yourself, as the generator cannot interpret free text.)</div>` : ''}<div class="muted" style="margin-top:8px">General guidance only. Confirm with your doctor or dietitian.</div></div>`;
  }

  // ----- Water (glasses)
  function viewWater() {
    const d = today(), w = waterToday(d), wg = waterGoal(), log = S.water.log[d] || [], r = S.water.remind;
    const gNow = toG(w), gGoal = toG(wg), n = Math.max(1, Math.ceil(gGoal));
    const glasses = [...Array(n)].map((_, i) => `<div class="gl" title="Glass ${i + 1}"><i style="height:${Math.round(Math.min(1, Math.max(0, gNow - i)) * 100)}%"></i></div>`).join('');
    const left = Math.max(0, gGoal - gNow);
    const fluid = (S.prefs.conditions || []).includes('kidney') ? '<div class="warn">You listed kidney disease. Some kidney conditions need a fluid limit, so check your daily water goal with your doctor before using it.</div>' : '';
    return `<h1>Water</h1>${fluid}<div class="card water" style="text-align:center"><div class="big">${fmtG(gNow)} <span class="muted" style="font-size:1rem">of ${fmtG(gGoal)} glasses</span></div>
      <div class="muted">${w} ml of ${wg} ml · 1 glass = ${glassMl()} ml</div>${bar(w, wg)}<div class="glasses">${glasses}</div>
      <div class="muted">${left > 0 ? `${fmtG(left)} glass${left > 1 ? 'es' : ''} to go` : 'Goal reached. Nice work.'}</div>
      <div class="row" style="justify-content:center;margin-top:12px">${[[0.5, '½'], [1, '1'], [1.5, '1½'], [2, '2']].map(([g, l]) => `<button class="${g === 1 ? 'primary' : ''}" data-act="wgl" data-g="${g}">+ ${l} glass</button>`).join('')}</div>
      <div class="stepper" style="justify-content:center;margin-top:12px"><button data-act="wq-" aria-label="Less">${ic('minus', 16)}</button><b>${fmtG(ui.wq)} glass</b><button data-act="wq+" aria-label="More">${ic('plus', 16)}</button><button class="primary" data-act="wq-add">Add</button></div></div>
    ${log.length ? `<div class="card"><h2>Today</h2>${log.slice().reverse().map((e, ri) => `<div class="item"><span>${e.t} · ${fmtG(toG(e.ml))} glass <span class="muted">${e.ml} ml</span></span><button class="small danger" data-act="water-" data-i="${log.length - 1 - ri}" aria-label="Remove">${ic('x', 14)}</button></div>`).join('')}</div>` : ''}
    <div class="card"><h2>Reminders and settings</h2><form data-form="waterset">
      <label class="chk"><input type="checkbox" name="on" ${r.on ? 'checked' : ''}>Remind me to drink water</label>
      <div class="grid3"><div><label>From</label><input type="time" name="start" value="${r.start}"></div><div><label>Until</label><input type="time" name="end" value="${r.end}"></div><div><label>Every (min)</label><input type="number" name="every" min="15" step="5" value="${r.every}"></div></div>
      <div class="grid2"><div><label>Glass size (ml)</label><input type="number" name="glass" min="50" step="10" value="${glassMl()}"></div><div><label>Daily goal (glasses, 0 = auto)</label><input type="number" name="goalg" min="0" step="0.5" value="${S.water.goal ? Math.round(toG(S.water.goal) * 2) / 2 : 0}"></div></div>
      <div class="row" style="margin-top:10px"><button class="primary">Save</button><button type="button" data-act="water-ics">Export to calendar (.ics)</button></div></form>${reminderNote()}</div>`;
  }
  function reminderNote() {
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    return `<p class="muted">Notifications: <b>${perm}</b> ${perm !== 'granted' && perm !== 'unsupported' ? '<button class="small" data-act="perm">Enable</button>' : ''}<br>
    Reminders fire while the app is open or running in the background on your device. Browsers can pause background apps, so for must-not-miss alerts (like medication) also export to your calendar app with the .ics button. Calendar alarms are reliable.</p>`;
  }

  // ----- Meds
  function medsForDay(date) {
    const out = [];
    S.meds.forEach((m) => { if (!m.days || m.days.includes(date.getDay())) m.times.forEach((t) => out.push({ med: m, time: t })); });
    return out.sort((a, b) => a.time.localeCompare(b.time));
  }
  const isTaken = (d, x) => !!(S.medLog[d] || {})[`${x.med.id}@${x.time}`];
  function viewMeds() {
    const d = today(), due = medsForDay(new Date()), ms = S.medSettings;
    return `<h1>Medication</h1><div class="card"><h2>Today</h2>
      ${due.length ? due.map((x) => { const tk = isTaken(d, x); const late = !tk && x.time < hm(); return `<div class="item"><span class="grow">${tk ? ic('check', 18) : ic('clock', 18)} <b>${esc(x.med.name)}</b> ${esc(x.med.dose || '')}<br><span class="muted">${x.time}${late ? ' · overdue' : ''}${x.med.notes ? ' · ' + esc(x.med.notes) : ''}</span></span>
        ${tk ? `<button class="small" data-act="untake" data-id="${x.med.id}" data-t="${x.time}">Undo</button>` : `<button class="small primary" data-act="take" data-id="${x.med.id}" data-t="${x.time}">Taken</button>`}</div>`; }).join('') : '<p class="muted">No doses scheduled today.</p>'}</div>
    <div class="card"><h2>Reminder settings</h2><form data-form="medset">
      <label class="chk"><input type="checkbox" name="on" ${ms.on ? 'checked' : ''}>Remind me about doses</label>
      <div class="grid2"><div><label>Remind me</label><select name="lead">${[[0, 'At the dose time'], [5, '5 min before'], [10, '10 min before'], [15, '15 min before'], [30, '30 min before']].map(([v, n]) => `<option value="${v}" ${ms.lead === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div><label>If not marked taken</label><select name="repeat">${[[0, 'Do not repeat'], [5, 'Repeat every 5 min'], [10, 'Repeat every 10 min'], [15, 'Repeat every 15 min'], [30, 'Repeat every 30 min']].map(([v, n]) => `<option value="${v}" ${ms.repeat === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div class="muted">Repeats up to 3 times. Use the bell on each medicine below to switch its reminder on or off.</div>
      <div class="row" style="margin-top:10px"><button class="primary">Save</button>${S.meds.length ? '<button type="button" data-act="meds-ics">Export alarms (.ics)</button>' : ''}</div></form>${reminderNote()}</div>
    <div class="card"><h2>Add medication</h2><form data-form="addmed"><div class="grid2"><div><label>Name</label><input name="name" required></div><div><label>Dose</label><input name="dose" placeholder="e.g. 500 mg"></div></div>
      <label>Times (24 h, comma separated)</label><input name="times" placeholder="08:00, 20:00" required>
      <label>Days</label><div>${DAYS.map((n, i) => `<label class="chk"><input type="checkbox" name="days" value="${i}" checked>${n}</label>`).join('')}</div>
      <label>Notes (optional)</label><input name="notes" placeholder="after food">
      <label class="chk" style="margin-top:6px"><input type="checkbox" name="remind" checked>Remind me</label><br>
      <button class="primary" style="margin-top:6px">Add</button></form></div>
    <div class="card"><h2>My medications</h2>${S.meds.length ? S.meds.map((m) => `<div class="item"><span class="grow"><b>${esc(m.name)}</b> ${esc(m.dose || '')}<br><span class="muted">${m.times.join(', ')} · ${m.days && m.days.length < 7 ? m.days.map((x) => DAYS[x]).join(' ') : 'daily'}</span></span>
      <button class="small" data-act="medremind" data-id="${m.id}" aria-label="Toggle reminder" title="${m.remind !== false ? 'Reminder on' : 'Reminder off'}">${ic(m.remind !== false ? 'bell' : 'bellOff', 16)}</button><button class="small danger" data-act="delmed" data-id="${m.id}" aria-label="Delete">${ic('trash', 16)}</button></div>`).join('') : '<p class="muted">None added.</p>'}</div>
    <div class="warn">This tracker is a memory aid, not medical advice. Never change doses without your doctor.</div>`;
  }

  // ----- Move
  function viewMove() {
    const tabs = [['ideas', 'Suggestions'], ['log', 'Log'], ['plan', 'Weekly plan']];
    return `<h1>Movement</h1><div class="tabs">${tabs.map(([k, n]) => `<button class="${ui.moveTab === k ? 'on' : ''}" data-act="mtab" data-v="${k}">${n}</button>`).join('')}</div>${timerCard(['exercise'])}` + ({ ideas: moveIdeas, log: moveLog, plan: movePlan }[ui.moveTab])();
  }
  function moveIdeas() {
    const cats = ['All', ...new Set(EX.map((e) => e.cat))];
    const list = EX.filter((e) => ui.exCat === 'All' || e.cat === ui.exCat);
    const act = COND.active(S.prefs), pref = COND.exercisePrefer(S.prefs);
    const condCard = act.length ? `${condBanners()}<div class="card"><b class="serif">For your conditions</b>${act.map((c) => `<h3>${esc(c.label)}</h3><ul class="tips">${c.move.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}<div class="muted" style="margin-top:8px">Look for "Good fit" and "Check first" labels below. General guidance only. Confirm with your doctor.</div></div>` : '';
    const notesFor = (id) => COND.exerciseNotes(S.prefs, id);
    const badge = (id) => (notesFor(id).length ? '<span class="pill" style="background:var(--clay-soft);color:var(--clay-ink)">Check first</span>' : pref.has(id) ? '<span class="pill" style="background:var(--sage-soft);color:var(--sage-ink)">Good fit</span>' : '');
    const noteHtml = (id) => notesFor(id).map((n) => `<div class="warn" style="margin-top:8px"><b>${esc(n.label)}:</b> ${esc(n.text)}</div>`).join('');
    return `<div class="warn">General fitness guidance, not medical advice. Warm up first, move within comfort, and stop if you feel pain, dizziness or chest discomfort. Check with your doctor before starting if you have a health condition.</div>${condCard}
    <div class="card"><h2>Ready-made routines</h2>${ROUT.map((r) => `<div class="item"><div class="grow"><b>${esc(r.name)}</b> ${badge(r.id)}<div class="muted">${r.mins} min · ${r.level} · ${esc(r.desc)}</div>${noteHtml(r.id)}</div><button class="small primary" data-act="rstart" data-id="${r.id}">${ic('play', 14)} Start</button></div>`).join('')}</div>
    <div class="card"><h2>Interval timer</h2><form data-form="itimer"><div class="grid4"><div><label>Work (sec)</label><input name="work" type="number" min="5" value="40"></div><div><label>Rest (sec)</label><input name="rest" type="number" min="0" value="20"></div><div><label>Rounds</label><input name="rounds" type="number" min="1" max="30" value="4"></div><div><label>Counts as</label><select name="met">${Object.keys(L.MET).map((k) => `<option ${k === 'Strength training' ? 'selected' : ''}>${k}</option>`).join('')}</select></div></div>
      <div class="muted" style="margin-top:6px">How to use: pick one move, work for the work seconds, rest for the rest seconds, repeat for the rounds. A 5-second countdown, beeps for the last 3 seconds and a buzz at each change keep you on track. Logged automatically when you finish.</div><button class="primary" style="margin-top:8px">${ic('play', 14)} Start timer</button></form></div>
    <h2 style="margin-top:14px">Exercise guide</h2><div class="tabs">${cats.map((c) => `<button class="${ui.exCat === c ? 'on' : ''}" data-act="excat" data-v="${c}">${c}</button>`).join('')}</div>
    ${list.map((e) => { const open = ui.openEx === e.id; return `<div class="card"><div class="row sp" data-act="openex" data-id="${e.id}" style="cursor:pointer"><div class="grow"><b class="serif">${esc(e.name)}</b> ${badge(e.id)}<div class="muted">${e.cat} · ${e.level} · ${esc(e.reps)}</div></div><span>${ic(open ? 'minus' : 'plus', 18)}</span></div>
      ${open ? `${noteHtml(e.id)}<h3>How to do it</h3><ol class="steps">${e.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><h3>Tips</h3><ul class="tips">${e.tips.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <div class="muted">Suggested timer: ${e.t.work >= 120 ? Math.round(e.t.work / 60) + ' min' : e.t.work + ' s work'}${e.t.rest ? ' / ' + e.t.rest + ' s rest' : ''}${e.t.rounds > 1 ? ' × ' + e.t.rounds + ' rounds' : ''}</div>
        <button class="primary" style="margin-top:8px" data-act="exstart" data-id="${e.id}">${ic('play', 14)} Start timer</button>` : ''}</div>`; }).join('')}`;
  }
  function moveLog() {
    const d = today(), log = S.exercise.log[d] || [];
    const weekMin = [...Array(7)].reduce((a, _, i) => a + (S.exercise.log[addDays(d, -i)] || []).reduce((x, e) => x + e.mins, 0), 0);
    return `<div class="card"><div class="row sp"><b class="serif">Last 7 days</b><span class="muted">${weekMin} of 150 min suggested</span></div>${bar(weekMin, 150)}<div class="muted">See trends on the Insights tab.</div></div>
      <div class="card"><h2>Log a workout</h2><form data-form="addex"><div class="grid2"><div><label>Activity</label><select name="type">${Object.keys(L.MET).map((k) => `<option>${k}</option>`).join('')}</select></div><div><label>Minutes</label><input name="mins" type="number" min="1" value="30" required></div></div>
      <label>Notes (optional)</label><input name="notes"><button class="primary" style="margin-top:10px">Add</button></form>
      <p class="muted">Calories are estimated from MET values and your weight, so treat them as a rough guide.</p></div>
      <div class="card"><h2>Today</h2>${log.length ? log.map((e) => `<div class="item"><span>${esc(e.type)} · ${e.mins} min${e.notes ? ' <span class="muted">' + esc(e.notes) + '</span>' : ''}</span><span>${e.kcal} kcal <button class="small danger" data-act="delex" data-id="${e.id}" aria-label="Delete">${ic('x', 14)}</button></span></div>`).join('') : '<p class="muted">Nothing yet.</p>'}</div>`;
  }
  function movePlan() {
    const byDay = [1, 2, 3, 4, 5, 6, 0].map((dn) => ({ dn, items: S.exercise.plan.filter((p) => p.day === dn).sort((a, b) => a.time.localeCompare(b.time)) }));
    return `<div class="card"><h2>Schedule a workout</h2><form data-form="addplan"><div class="grid2"><div><label>Activity</label><select name="type">${Object.keys(L.MET).map((k) => `<option>${k}</option>`).join('')}</select></div><div><label>Minutes</label><input name="mins" type="number" value="30" min="5"></div></div>
      <label>Time</label><input name="time" type="time" value="07:00" required><label>Days</label><div>${DAYS.map((n, i) => `<label class="chk"><input type="checkbox" name="days" value="${i}" ${[1, 3, 5].includes(i) ? 'checked' : ''}>${n}</label>`).join('')}</div>
      <label class="chk" style="margin-top:8px"><input type="checkbox" name="remind" checked>Remind me</label><br><button class="primary" style="margin-top:6px">Add to plan</button></form></div>
      <div class="card"><h2>My week</h2>${byDay.map((x) => `<div class="item"><b>${DAYS[x.dn]}</b><span style="text-align:right">${x.items.length ? x.items.map((p) => `${p.time} ${esc(p.type)} ${p.mins}m <button class="small danger" data-act="delplan" data-id="${p.id}" aria-label="Delete">${ic('x', 12)}</button>`).join('<br>') : '<span class="muted">rest</span>'}</span></div>`).join('')}
      ${S.exercise.plan.length ? '<button style="margin-top:8px" data-act="ex-ics">Export to calendar (.ics)</button>' : ''}${reminderNote()}</div>`;
  }

  // ----- Mind
  function habitForm(h) {
    const nw = !h;
    return `<form data-form="habit" class="card" style="background:var(--bg)"><input type="hidden" name="id" value="${nw ? '' : h.id}">
      <div class="grid2"><div><label>Habit</label><input name="name" value="${nw ? '' : esc(h.name)}" placeholder="e.g. Gratitude walk" required></div><div><label>Minutes (0 = no timer)</label><input name="mins" type="number" min="0" value="${nw ? 15 : h.mins}"></div></div>
      <div class="grid2"><div><label>Reminder time</label><input name="time" type="time" value="${nw ? '08:00' : h.time}" required></div><div><label class="chk" style="margin-top:28px"><input type="checkbox" name="remind" ${nw || h.remind ? 'checked' : ''}>Remind me</label></div></div>
      <label>Days</label><div>${DAYS.map((n, i) => `<label class="chk"><input type="checkbox" name="days" value="${i}" ${nw || !h.days || h.days.includes(i) ? 'checked' : ''}>${n}</label>`).join('')}</div>
      <div class="row" style="margin-top:8px"><button class="primary small">${nw ? 'Add habit' : 'Save'}</button>${nw ? '' : `<button type="button" class="small" data-act="habit-cancel">Cancel</button><button type="button" class="small danger" data-act="habit-del" data-id="${h.id}">Delete</button>`}</div></form>`;
  }
  function viewMind() {
    const d = today(), J = S.mind.journal, M = S.mind.mood;
    const moods = M.log[d] || [], entries = J.entries[d] || [];
    const habits = S.mind.habits.map((h) => {
      if (ui.editHabit === h.id) return habitForm(h);
      const done = habitDone(d, h), st = habitStreak(h);
      return `<div class="item"><div class="grow"><b>${esc(h.name)}</b> <span class="muted">${h.mins ? h.mins + ' min · ' : ''}${h.time}${h.remind ? '' : ' · no reminder'}${h.days ? ' · ' + h.days.map((x) => DAYS[x]).join(' ') : ''}</span>
        <div class="muted">${st ? st + '-day streak' : 'No streak yet'}${done ? ` · ${habitMins(d, h)} min done today` : ''}</div></div>
        <div class="row" style="flex-wrap:nowrap">${done ? `<button class="small" data-act="habit-undo" data-id="${h.id}">Undo</button>` : `${h.mins ? `<button class="small" data-act="habit-start" data-id="${h.id}">${ic('play', 14)} Timer</button>` : ''}<button class="small primary" data-act="habit-done" data-id="${h.id}">Done</button>`}<button class="small" data-act="habit-edit" data-id="${h.id}" aria-label="Edit habit">${ic('edit', 14)}</button></div></div>`;
    }).join('');
    return `<h1>Mind</h1>${timerCard(['habit'])}
    <div class="card"><h2>Daily habits</h2>${habits || '<p class="muted">No habits yet.</p>'}
      <h3>Add a habit</h3>${ui.editHabit === 'new' ? habitForm(null) : '<button class="small" data-act="habit-new">' + ic('plus', 14) + ' New habit</button>'}</div>
    <div class="card"><h2>Mood check-in</h2><div class="moods">${MOODS.map((m) => `<button type="button" class="${ui.moodSel === m.s ? 'on' : ''}" data-act="mood-pick" data-v="${m.s}">${ic('m' + m.s, 26)}${m.n}</button>`).join('')}</div>
      <form data-form="mood"><label>What fits? (optional)</label><div>${TAGS.map((t) => `<label class="chk"><input type="checkbox" name="tags" value="${t}">${t}</label>`).join('')}</div>
      <label>Note (optional)</label><input name="note" placeholder="A few words"><button class="primary" style="margin-top:10px">Save mood</button></form>
      ${moods.length ? `<h3>Today</h3>${moods.map((m) => `<div class="item"><span>${ic('m' + m.s, 18)} ${m.t} · ${MOODS[m.s - 1].n}${m.tags && m.tags.length ? ' <span class="muted">' + m.tags.map(esc).join(', ') + '</span>' : ''}${m.note ? '<br><span class="muted">' + esc(m.note) + '</span>' : ''}</span><button class="small danger" data-act="mood-del" data-id="${m.id}" aria-label="Delete">${ic('x', 14)}</button></div>`).join('')}` : ''}
      <h3>Mood reminders</h3><form data-form="moodset"><label class="chk"><input type="checkbox" name="on" ${M.remind ? 'checked' : ''}>Remind me to check in</label>
      <label>Times (24 h, comma separated)</label><input name="times" value="${M.times.join(', ')}"><button class="small" style="margin-top:8px">Save reminder times</button></form></div>
    <div class="card"><h2>Journal</h2><div class="muted" style="margin-bottom:6px">Prompt for today: ${esc(PROMPTS[new Date().getDate() % PROMPTS.length])}</div>
      <form data-form="journal"><textarea name="jtext" placeholder="Write freely. Only you can see this.">${esc(ui.jdraft)}</textarea><button class="primary" style="margin-top:8px">Save entry</button></form>
      ${entries.length ? `<h3>Today</h3>${entries.map((e) => `<div class="item"><span class="grow" style="white-space:pre-wrap"><span class="muted">${e.t}</span><br>${esc(e.text)}</span><button class="small danger" data-act="journal-del" data-id="${e.id}" aria-label="Delete">${ic('x', 14)}</button></div>`).join('')}` : ''}
      <h3>Journal reminder</h3><form data-form="journalset" class="row"><label class="chk"><input type="checkbox" name="on" ${J.remind ? 'checked' : ''}>Remind me daily at</label><input type="time" name="time" value="${J.time}" style="width:auto"><button class="small">Save</button></form>
      ${recentJournal()}</div>
    <div class="card"><div class="row sp"><b class="serif">Calendar alarms</b><button class="small" data-act="mind-ics">Export all (.ics)</button></div><div class="muted">Habits, journal and mood reminders as repeating calendar events for reliable alerts. ${reminderNote()}</div></div>
    <div class="warn">This is a self-care tracker, not a substitute for professional care. If you are struggling, talk to someone you trust or a mental health professional. In India, Tele-MANAS (14416) offers free 24x7 support.</div>`;
  }
  function recentJournal() {
    const days = Object.keys(S.mind.journal.entries).filter((d) => d !== today() && S.mind.journal.entries[d].length).sort().reverse().slice(0, 5);
    if (!days.length) return '';
    return `<h3>Earlier entries</h3>${days.map((d) => `<div class="item"><span class="grow"><b>${d}</b><br><span class="muted" style="white-space:pre-wrap">${esc(S.mind.journal.entries[d].map((e) => e.text).join('\n— ').slice(0, 220))}</span></span></div>`).join('')}`;
  }

  // ----- Insights (dashboard)
  const rangeDays = (n) => [...Array(n)].map((_, i) => addDays(today(), i - (n - 1)));
  const dayLabels = (days) => days.map((d, i) => (days.length <= 7 ? DAYS[new Date(d + 'T12:00').getDay()][0] : i % 5 === 0 ? String(+d.slice(8)) : ''));
  function chart(vals, labs, target, cls) {
    const mx = Math.max(target || 0, ...vals, 1) * 1.12;
    return `<div class="chart"><div class="plot">${target ? `<i class="tl" style="bottom:${(target / mx * 100).toFixed(1)}%"></i>` : ''}${vals.map((v) => `<b class="${cls}" style="height:${v > 0 ? Math.max(3, v / mx * 100).toFixed(1) : 0}%" title="${Math.round(v)}"></b>`).join('')}</div><div class="xl">${labs.map((l) => `<span>${l}</span>`).join('')}</div></div>`;
  }
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  function insightsData(n) {
    const days = rangeDays(n), t = T(), wg = waterGoal();
    const kc = days.map((d) => sumFood(dayFood(d)).kcal), logged = kc.filter((v) => v > 0);
    const wm = days.map((d) => waterToday(d)), em = days.map((d) => (S.exercise.log[d] || []).reduce((a, e) => a + e.mins, 0));
    const macro = days.reduce((a, d) => { const s = sumFood(dayFood(d)); return { p: a.p + s.p, c: a.c + s.c, f: a.f + s.f }; }, { p: 0, c: 0, f: 0 });
    const mk = macro.p * 4 + macro.c * 4 + macro.f * 9;
    const moodAll = days.flatMap((d) => (S.mind.mood.log[d] || []).map((m) => m.s));
    const nowM = nowMin();
    let dueN = 0, takenN = 0;
    days.forEach((d) => { const isT = d === today(); medsForDay(new Date(d + 'T12:00')).forEach((x) => { if (isT && minsOf(x.time) > nowM) return; dueN++; if (isTaken(d, x)) takenN++; }); });
    const habitDays = S.mind.habits.map((h) => ({ h, n: days.filter((d) => habitDone(d, h)).length }));
    return {
      days, kc, wm, em, t, wg,
      avgK: logged.length ? Math.round(sum(logged) / logged.length) : 0, loggedDays: logged.length,
      onTarget: t ? kc.filter((v) => v > 0 && Math.abs(v - t.kcal) <= t.kcal * 0.1).length : 0,
      waterHit: wm.filter((v) => v >= wg).length, waterDays: wm.filter((v) => v > 0).length,
      avgW: wm.filter((v) => v > 0).length ? Math.round(sum(wm) / wm.filter((v) => v > 0).length) : 0,
      activeDays: em.filter((v) => v > 0).length, exTotal: sum(em), exWeek: Math.round(sum(em) / n * 7),
      macroPct: mk ? { p: Math.round(macro.p * 4 / mk * 100), c: Math.round(macro.c * 4 / mk * 100), f: Math.round(macro.f * 9 / mk * 100) } : null,
      moodN: moodAll.length, moodAvg: moodAll.length ? Math.round(sum(moodAll) / moodAll.length * 10) / 10 : 0,
      dueN, takenN, medPct: dueN ? Math.round(takenN / dueN * 100) : null, habitDays,
    };
  }
  function weightSpark() {
    const w = S.weights.slice(-14); if (w.length < 2) return '<p class="muted">Add at least two weigh-ins in Me to see a trend.</p>';
    const mn = Math.min(...w.map((x) => x.kg)), mx = Math.max(...w.map((x) => x.kg)), rg = Math.max(mx - mn, 0.5);
    const pts = w.map((x, i) => `${(i / (w.length - 1) * 280 + 10).toFixed(1)},${(50 - (x.kg - mn) / rg * 40).toFixed(1)}`).join(' ');
    const ch = Math.round((w[w.length - 1].kg - w[0].kg) * 10) / 10;
    return `<svg viewBox="0 0 300 60" width="100%" height="60" role="img" aria-label="Weight trend"><polyline points="${pts}" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="muted">${w[0].kg} kg to ${w[w.length - 1].kg} kg (${ch > 0 ? '+' : ''}${ch} kg over ${w.length} weigh-ins)</div>`;
  }
  function viewInsights() {
    const n = ui.range, D = insightsData(n), t = D.t, labs = dayLabels(D.days), wgG = toG(D.wg);
    const tabs = [[7, 'Last 7 days'], [30, 'Last 30 days']];
    return `<h1>Insights</h1><div class="tabs">${tabs.map(([k, l]) => `<button class="${ui.range === k ? 'on' : ''}" data-act="range" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="grid4" style="margin-bottom:10px">
      <div class="tile"><div class="muted">Avg calories</div><div class="big">${D.avgK || '—'}</div><div class="muted">${t ? 'goal ' + t.kcal : ''}${D.loggedDays ? ` · ${D.loggedDays} days logged` : ''}</div></div>
      <div class="tile"><div class="muted">Water goal met</div><div class="big">${D.waterHit}/${n}</div><div class="muted">days${D.avgW ? ` · avg ${fmtG(toG(D.avgW))} glasses` : ''}</div></div>
      <div class="tile"><div class="muted">Active minutes</div><div class="big">${D.exTotal}</div><div class="muted">${D.activeDays} active days · ${D.exWeek}/wk</div></div>
      <div class="tile"><div class="muted">Mood average</div><div class="big">${D.moodN ? D.moodAvg + '/5' : '—'}</div><div class="muted">${D.moodN} check-ins</div></div></div>
    <div class="card"><div class="row sp"><b class="serif">Calories</b><span class="muted">${t ? 'dashed line = ' + t.kcal + ' kcal goal' : ''}</span></div>${chart(D.kc, labs, t ? t.kcal : 0, '')}
      <div class="muted">${D.loggedDays ? `On target (±10%) on ${D.onTarget} of ${D.loggedDays} logged days.` : 'Log meals to see your calorie trend.'}</div>
      ${D.macroPct ? `<div class="stack" role="img" aria-label="Macro split"><i style="width:${D.macroPct.p}%;background:var(--sage)"></i><i style="width:${D.macroPct.c}%;background:var(--brand)"></i><i style="width:${D.macroPct.f}%;background:#C8A24A"></i></div><div class="muted">Protein ${D.macroPct.p}% · Carbs ${D.macroPct.c}% · Fat ${D.macroPct.f}% of calories</div>` : ''}</div>
    <div class="card"><div class="row sp"><b class="serif">Water (glasses)</b><span class="muted">dashed line = ${fmtG(wgG)} glasses</span></div>${chart(D.wm.map((v) => v / glassMl()), labs, wgG, 'w')}
      <div class="muted">Goal reached on ${D.waterHit} of ${n} days.</div></div>
    <div class="card"><div class="row sp"><b class="serif">Exercise (minutes)</b><span class="muted">dashed line = 30 min</span></div>${chart(D.em, labs, 30, 's')}
      <div class="muted">${D.activeDays} active days, ${D.exTotal} min total (about ${D.exWeek} min per week; 150 suggested).</div></div>
    <div class="grid2">
      <div class="card"><b class="serif">Medication</b><div class="big">${D.medPct === null ? '—' : D.medPct + '%'}</div><div class="muted">${D.dueN ? `${D.takenN} of ${D.dueN} doses taken (current list)` : 'No doses scheduled'}</div></div>
      <div class="card"><b class="serif">Habits</b>${D.habitDays.length ? D.habitDays.map((x) => `<div class="muted">${esc(x.h.name)}: ${x.n}/${n} days</div>`).join('') : '<div class="muted">None set</div>'}</div></div>
    <div class="card"><b class="serif">Weight</b>${weightSpark()}</div>`;
  }

  // ----- Coach
  const PERSONAS = {
    dietician: { name: 'AI Dietician', quick: ['Review what I ate today', 'Suggest a high-protein dinner for tonight', 'How can I improve my diet this week?', 'Make a 1-day meal plan with my preferences'] },
    fitness: { name: 'AI Fitness Coach', quick: ['Build me a 4-week beginner routine', 'How active was I this week?', 'Suggest a 20-minute home workout', 'How should I warm up and stretch?'] },
  };
  function viewCoach() {
    const c = S.coach, p = PERSONAS[c.persona], chat = c.chats[c.persona];
    return `<h1>AI Coach</h1><div class="tabs">${Object.entries(PERSONAS).map(([k, v]) => `<button class="${c.persona === k ? 'on' : ''}" data-act="persona" data-v="${k}">${v.name}</button>`).join('')}</div>
      ${!c.apiKey ? '<div class="warn">Add your Anthropic API key in <a href="#me">Me, AI settings</a> to chat. It is stored only on this device.</div>' : ''}
      <div class="card"><div class="chat">${chat.length ? chat.map((m) => `<div class="msg ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? esc(m.content) : md(m.content)}</div>`).join('') : `<div class="muted">Ask the ${p.name} anything. It can see your profile, targets, food log, workouts and mood summary${c.shareMeds ? ' and medications' : ''}.</div>`}${ui.typing ? '<div class="msg a muted">Thinking…</div>' : ''}</div>
      <div class="row" style="margin-bottom:8px">${p.quick.map((q) => `<button class="small" data-act="quick" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <form data-form="chat" class="row" style="flex-wrap:nowrap"><textarea name="msg" placeholder="Type a message" style="min-height:44px;height:44px" required></textarea><button class="primary" aria-label="Send">${ic('send', 18)}</button></form>
      <div class="row sp" style="margin-top:8px"><span class="muted">AI guidance is general information, not medical advice.</span>${chat.length ? '<button class="small" data-act="clearchat">Clear</button>' : ''}</div></div>`;
  }
  function md(s) {
    let h = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>');
    const lines = h.split('\n'); let out = '', list = null;
    const close = () => { if (list) { out += `</${list}>`; list = null; } };
    for (const ln of lines) {
      let m;
      if ((m = ln.match(/^\s*[-*•]\s+(.*)/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += `<li>${m[1]}</li>`; }
      else if ((m = ln.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += `<li>${m[1]}</li>`; }
      else { close(); if (ln.trim()) out += `<p>${ln}</p>`; }
    }
    close(); return out;
  }
  function systemPrompt() {
    const p = S.profile, t = T(), d = today(), c = S.coach;
    const f = sumFood(dayFood(d));
    const foods = dayFood(d).map((e) => `${e.name} (${Math.round(e.kcal)} kcal)`).join('; ') || 'nothing logged yet';
    const week = [...Array(7)].map((_, i) => addDays(d, -i));
    const avgK = Math.round(week.reduce((a, ds) => a + sumFood(dayFood(ds)).kcal, 0) / 7);
    const exWeek = week.map((ds) => (S.exercise.log[ds] || []).map((e) => `${ds.slice(5)} ${e.type} ${e.mins}m`).join(', ')).filter(Boolean).join(' | ') || 'none logged';
    const mood = week.flatMap((ds) => (S.mind.mood.log[ds] || []).map((m) => m.s)); const moodAvg = mood.length ? (sum(mood) / mood.length).toFixed(1) : 'no data';
    const role = c.persona === 'dietician'
      ? 'You are a warm, practical registered-dietitian-style assistant. Default to Indian foods and household measures (katori, roti, cup) unless the user says otherwise.'
      : 'You are a supportive, evidence-based personal fitness coach. Prefer home-friendly, progressive plans; always include warm-up and cool-down for routines.';
    return `${role}
Be concise (under about 250 words unless asked for a full plan), use short lists, and ask one clarifying question when key info is missing. You give general wellness guidance, not diagnosis. For medical conditions, pregnancy, injuries, eating-disorder signs, or medication questions, advise seeing a doctor and never suggest changing medication.
USER: ${p.name || 'user'}, ${p.sex}, ${p.age} y, ${p.height} cm, ${p.weight} kg, activity ${p.activity}, goal ${p.goal}${t ? `, BMI ${t.bmi}` : ''}.
TARGETS: ${t ? `${t.kcal} kcal, protein ${t.protein} g, carbs ${t.carbs} g, fat ${t.fat} g, water ${waterGoal()} ml` : 'not set'}.
DIET PREFERENCES: ${S.prefs.diet}; cuisines: ${S.prefs.cuisines.join(', ') || 'any'}; allergies: ${S.prefs.allergens.join(', ') || 'none'}; medical exclusions: ${S.prefs.exclusions || 'none'}${S.prefs.diabetic ? '; prefers lower-GI foods' : ''}.
TODAY (${d}): eaten ${Math.round(f.kcal)} kcal (P ${fmt(f.p)}, C ${fmt(f.c)}, F ${fmt(f.f)}): ${foods}. Water ${waterToday(d)} ml. 7-day avg intake ${avgK} kcal.
WORKOUTS (7 days): ${exWeek}. Average self-reported mood last 7 days (1-5): ${moodAvg}.${c.shareConditions ? `\nHEALTH CONDITIONS (user chose to share): ${COND.active(S.prefs).map((x) => x.label).join('; ') || 'none listed'}${S.prefs.conditionOther ? '; other: ' + S.prefs.conditionOther : ''}.` : ''}${c.shareMeds ? `\nMEDICATIONS (user chose to share): ${S.meds.map((m) => `${m.name} ${m.dose || ''}`).join('; ') || 'none'}.` : ''}`;
  }
  async function sendChat(text) {
    const c = S.coach; if (ui.typing) return;
    if (!c.apiKey) { toast('Add your API key in Me, AI settings first.'); return; }
    const chat = c.chats[c.persona]; chat.push({ role: 'user', content: text }); ui.typing = true; save(); render();
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': c.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: c.model, max_tokens: 1200, system: systemPrompt(), messages: chat.slice(-20).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error((data.error && data.error.message) || `HTTP ${res.status}`);
      chat.push({ role: 'assistant', content: (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n') || '(no reply)' });
    } catch (e) { chat.pop(); toast('Coach error: ' + e.message, 8000); }
    ui.typing = false; save(); render();
  }

  // ----- Me / settings
  function viewMe() {
    const p = S.profile, t = T(), c = S.coach;
    const sel = (name, opts, val) => `<select name="${name}">${opts.map(([k, n]) => `<option value="${k}" ${val === k ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    const wl = S.weights.slice(-6).reverse();
    return `<h1>Me</h1><div class="card"><h2>Profile</h2><form data-form="profile">
      <label>Name</label><input name="name" value="${esc(p.name)}">
      <div class="grid3"><div><label>Sex</label>${sel('sex', [['female', 'Female'], ['male', 'Male']], p.sex)}</div><div><label>Age</label><input name="age" type="number" min="10" max="100" value="${p.age}"></div><div><label>Height (cm)</label><input name="height" type="number" step="0.5" value="${p.height}"></div></div>
      <div class="grid2"><div><label>Weight (kg)</label><input name="weight" type="number" step="0.1" value="${p.weight}"></div><div><label>Goal</label>${sel('goal', [['lose', 'Lose weight (−500 kcal)'], ['maintain', 'Maintain'], ['gain', 'Gain muscle (+300 kcal)']], p.goal)}</div></div>
      <label>Activity level</label>${sel('activity', [['sedentary', 'Sedentary (desk job, little exercise)'], ['light', 'Light (1–3 days/week)'], ['moderate', 'Moderate (3–5 days/week)'], ['active', 'Active (6–7 days/week)'], ['very', 'Very active (physical job + training)']], p.activity)}
      <button class="primary" style="margin-top:10px">Save profile</button></form></div>
    ${t ? `<div class="card"><h2>Your targets</h2><div class="grid2"><div>BMR <b>${t.bmr}</b> kcal</div><div>Maintenance <b>${t.tdee}</b> kcal</div><div>Daily goal <b>${t.kcal}</b> kcal</div><div>BMI <b>${t.bmi}</b></div><div>Protein <b>${t.protein}</b> g</div><div>Carbs <b>${t.carbs}</b> g · Fat <b>${t.fat}</b> g</div></div>
      <p class="muted">Mifflin-St Jeor equation with an activity multiplier; calorie goal never goes below ${p.sex === 'male' ? 1500 : 1200} kcal. Estimates only.</p></div>` : ''}
    <div class="card"><h2>Weight log</h2><form data-form="weight" class="row" style="flex-wrap:nowrap"><input name="kg" type="number" step="0.1" placeholder="kg today" required><button class="primary">Add</button></form>${wl.map((w) => `<div class="item"><span>${w.d}</span><span>${w.kg} kg</span></div>`).join('')}</div>
    <div class="card"><h2>AI settings</h2><form data-form="ai"><label>Anthropic API key</label><input name="apiKey" type="password" value="${esc(c.apiKey)}" placeholder="sk-ant-…" autocomplete="off">
      <label>Model</label><input name="model" value="${esc(c.model)}">
      <label class="chk" style="margin-top:8px"><input type="checkbox" name="shareConditions" ${c.shareConditions ? 'checked' : ''}>Share my health conditions with the coach (off by default)</label><br>
      <label class="chk"><input type="checkbox" name="shareMeds" ${c.shareMeds ? 'checked' : ''}>Share my medication list with the coach (off by default)</label>
      <p class="muted">Your key and health data stay on this device. Chat messages and the summary above (profile, targets, food, workouts, average mood) are sent directly from your browser to Anthropic to generate replies. Journal text is never sent. Health conditions and medications are sent only if you tick the boxes above. Use a key with a spend limit.</p><button class="primary">Save</button></form></div>
    <div class="card"><h2>Notifications and data</h2>${reminderNote()}<div class="row"><button data-act="export">Export backup (JSON)</button><label class="btn" style="margin:0">Import backup<input type="file" id="imp" accept="application/json" hidden></label><button class="danger" data-act="wipe">Erase all data</button></div></div>`;
  }

  // ---------- actions
  const A = {
    dtab: (el) => { ui.dietTab = el.dataset.v; render(); },
    mtab: (el) => { ui.moveTab = el.dataset.v; render(); },
    excat: (el) => { ui.exCat = el.dataset.v; render(); },
    openex: (el) => { ui.openEx = ui.openEx === el.dataset.id ? null : el.dataset.id; render(); },
    range: (el) => { ui.range = +el.dataset.v; render(); },
    pday: (el) => { ui.planDay = +el.dataset.v; render(); },
    logday: (el) => { ui.logDate = addDays(ui.logDate, +el.dataset.v); if (ui.logDate > today()) ui.logDate = today(); render(); },
    genplan: () => { const t = T(); if (!t) return toast('Complete your profile first.'); S.plan = L.generatePlan(t, S.prefs); ui.planDay = 0; save(); render(); },
    regenday: () => { const one = L.generatePlan(T(), S.prefs, { days: 1 }); S.plan.days[ui.planDay] = one.days[0]; save(); render(); },
    printplan: () => window.print(),
    logmeal: (el) => {
      const m = S.plan.days[+el.dataset.di].meals[+el.dataset.mi]; const d = today();
      m.items.forEach((i) => addFood(d, FOODS[i.id], i.mult, m.slot));
      save(); toast(`${m.label} logged for today.`); render();
    },
    delfood: (el) => { S.foodLog[ui.logDate] = dayFood(ui.logDate).filter((e) => e.id !== el.dataset.id); save(); render(); },
    wgl: (el) => addWater(Math.round(+el.dataset.g * glassMl())),
    'wq-': () => { ui.wq = Math.max(0.5, ui.wq - 0.5); render(); },
    'wq+': () => { ui.wq = Math.min(8, ui.wq + 0.5); render(); },
    'wq-add': () => addWater(Math.round(ui.wq * glassMl())),
    'water-': (el) => { (S.water.log[today()] || []).splice(+el.dataset.i, 1); save(); render(); },
    take: (el) => { const d = today(); (S.medLog[d] = S.medLog[d] || {})[`${el.dataset.id}@${el.dataset.t}`] = hm(); save(); render(); },
    untake: (el) => { delete (S.medLog[today()] || {})[`${el.dataset.id}@${el.dataset.t}`]; save(); render(); },
    medremind: (el) => { const m = S.meds.find((x) => x.id === el.dataset.id); if (m) { m.remind = m.remind === false; save(); toast(`Reminder ${m.remind ? 'on' : 'off'} for ${m.name}.`); render(); } },
    delmed: (el) => { if (confirm('Delete this medication?')) { S.meds = S.meds.filter((m) => m.id !== el.dataset.id); save(); render(); } },
    delex: (el) => { S.exercise.log[today()] = (S.exercise.log[today()] || []).filter((e) => e.id !== el.dataset.id); save(); render(); },
    delplan: (el) => { S.exercise.plan = S.exercise.plan.filter((p) => p.id !== el.dataset.id); save(); render(); },
    exstart: (el) => { const e = EX.find((x) => x.id === el.dataset.id); if (e) startTimer({ kind: 'exercise', title: e.name, met: e.met, phases: buildPhases({ name: e.name, work: e.t.work, rest: e.t.rest, rounds: e.t.rounds }) }); },
    rstart: (el) => { const r = ROUT.find((x) => x.id === el.dataset.id); if (r) startTimer({ kind: 'exercise', title: r.name, met: r.met, phases: [{ n: 'Get ready', s: 5, type: 'prep' }, ...r.phases.map((p) => ({ n: p.n, s: p.s, type: p.type }))] }); },
    tpause: () => { if (!timer) return; if (timer.paused) { timer.endsAt = Date.now() + timer.remainMs; timer.paused = false; } else { timer.remainMs = Math.max(0, timer.endsAt - Date.now()); timer.paused = true; } render(); },
    tskip: () => { if (!timer) return; timer.paused = false; timer.endsAt = Date.now(); tickTimer(); if (timer) render(); },
    tstop: () => { if (timer) finishTimer(false); },
    'habit-done': (el) => { const h = S.mind.habits.find((x) => x.id === el.dataset.id); if (h) { setHabit(today(), h.id, h.mins || 1); save(); render(); } },
    'habit-undo': (el) => { delete (S.mind.habitLog[today()] || {})[el.dataset.id]; save(); render(); },
    'habit-start': (el) => { const h = S.mind.habits.find((x) => x.id === el.dataset.id); if (h && h.mins) startTimer({ kind: 'habit', habitId: h.id, title: h.name, phases: [{ n: h.name, s: h.mins * 60, type: 'work' }] }); },
    'habit-edit': (el) => { ui.editHabit = el.dataset.id; render(); },
    'habit-new': () => { ui.editHabit = 'new'; render(); },
    'habit-cancel': () => { ui.editHabit = null; render(); },
    'habit-del': (el) => { if (confirm('Delete this habit and its history?')) { S.mind.habits = S.mind.habits.filter((h) => h.id !== el.dataset.id); ui.editHabit = null; save(); render(); } },
    'mood-pick': (el) => { ui.moodSel = +el.dataset.v; render(); },
    'mood-del': (el) => { S.mind.mood.log[today()] = (S.mind.mood.log[today()] || []).filter((m) => m.id !== el.dataset.id); save(); render(); },
    'journal-del': (el) => { if (confirm('Delete this journal entry?')) { S.mind.journal.entries[today()] = (S.mind.journal.entries[today()] || []).filter((e) => e.id !== el.dataset.id); save(); render(); } },
    persona: (el) => { S.coach.persona = el.dataset.v; save(); render(); },
    quick: (el) => sendChat(el.dataset.q),
    clearchat: () => { S.coach.chats[S.coach.persona] = []; save(); render(); },
    perm: async () => { if ('Notification' in window) { await Notification.requestPermission(); render(); } },
    'water-ics': () => {
      const r = S.water.remind, ev = []; const [sh, sm] = r.start.split(':').map(Number), [eh, em] = r.end.split(':').map(Number);
      for (let m = sh * 60 + sm; m <= eh * 60 + em; m += r.every) ev.push({ summary: 'Drink water', time: `${pad(Math.floor(m / 60))}:${pad(m % 60)}`, durationMin: 5 });
      download('water-reminders.ics', L.makeICS(ev), 'text/calendar');
    },
    'meds-ics': () => {
      const ev = []; S.meds.filter((m) => m.remind !== false).forEach((m) => m.times.forEach((t) => ev.push({ summary: `Medication: ${m.name} ${m.dose || ''}`.trim(), desc: m.notes || '', time: t, days: m.days, durationMin: 10 })));
      download('medication-reminders.ics', L.makeICS(ev), 'text/calendar');
    },
    'ex-ics': () => download('workout-plan.ics', L.makeICS(S.exercise.plan.map((p) => ({ summary: `Workout: ${p.type} (${p.mins} min)`, time: p.time, days: [p.day], durationMin: p.mins }))), 'text/calendar'),
    'mind-ics': () => {
      const M = S.mind, ev = [];
      M.habits.filter((h) => h.remind).forEach((h) => ev.push({ summary: `${h.name}${h.mins ? ` (${h.mins} min)` : ''}`, time: h.time, days: h.days, durationMin: h.mins || 10 }));
      if (M.journal.remind) ev.push({ summary: 'Journal time', time: M.journal.time, durationMin: 15 });
      if (M.mood.remind) M.mood.times.forEach((t) => ev.push({ summary: 'Mood check-in', time: t, durationMin: 5 }));
      download('mind-reminders.ics', L.makeICS(ev), 'text/calendar');
    },
    export: () => download(`wellness-backup-${today()}.json`, JSON.stringify(S, null, 1), 'application/json'),
    wipe: () => { if (confirm('Erase ALL data on this device? This cannot be undone.')) { localStorage.removeItem(KEY); S = defaults(); render(); } },
  };
  function addFood(d, f, qty, slot) {
    (S.foodLog[d] = S.foodLog[d] || []).push({ id: uid(), name: f.name, slot, qty, kcal: f.kcal * qty, p: f.p * qty, c: f.c * qty, f: f.f * qty });
  }
  function addWater(ml) {
    const d = today(); (S.water.log[d] = S.water.log[d] || []).push({ t: hm(), ml }); save(); render();
    if (waterToday(d) >= waterGoal() && waterToday(d) - ml < waterGoal()) toast('Daily water goal reached. Nice work!');
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    if (el.tagName === 'A') e.preventDefault();
    if (e.target.closest('button') && el !== e.target.closest('button') && el.tagName !== 'BUTTON') { const b = e.target.closest('button'); if (b.dataset.act) return A[b.dataset.act] && A[b.dataset.act](b); }
    const fn = A[el.dataset.act]; if (fn) fn(el);
  });
  document.addEventListener('keydown', (e) => { if (e.target.name === 'msg' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.form.requestSubmit(); } });
  document.addEventListener('input', (e) => { if (e.target.name === 'jtext') ui.jdraft = e.target.value; });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'imp' && e.target.files[0]) {
      e.target.files[0].text().then((txt) => {
        try { const j = JSON.parse(txt); if (!j.profile) throw new Error('not a backup'); localStorage.setItem(KEY, JSON.stringify(j)); S = load(); toast('Backup imported.'); render(); } catch (err) { toast('Import failed: ' + err.message); }
      });
    }
  });
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-form]'); if (!form) return;
    e.preventDefault();
    const fd = new FormData(form), g = (k) => fd.get(k), all = (k) => fd.getAll(k);
    switch (form.dataset.form) {
      case 'profile': {
        const p = S.profile; p.name = g('name').trim(); p.sex = g('sex'); p.age = +g('age'); p.height = +g('height'); p.weight = +g('weight'); p.goal = g('goal'); p.activity = g('activity');
        if (!(p.age > 0 && p.height > 50 && p.weight > 20)) { toast('Please enter realistic age, height and weight.'); return; }
        save(); toast('Profile saved.'); render(); break;
      }
      case 'weight': { const kg = +g('kg'); if (kg > 20) { S.weights.push({ d: today(), kg }); S.profile.weight = kg; save(); render(); } break; }
      case 'prefs':
        Object.assign(S.prefs, { diet: g('diet'), cuisines: all('cuisines'), allergens: all('allergens'), exclusions: g('exclusions').trim(), conditions: all('conditions'), conditionOther: g('conditionOther').trim(), meals: +g('meals'), diabetic: !!g('diabetic'), highProtein: !!g('highProtein') });
        S.plan = null; save(); toast('Preferences saved. Generate a fresh chart.'); ui.dietTab = 'plan'; render(); break;
      case 'addfood': {
        const f = FOODS.find((x) => x.name.toLowerCase() === g('q').trim().toLowerCase()); if (!f) { toast('Pick a food from the list, or use manual entry.'); return; }
        addFood(ui.logDate, f, Math.max(0.25, +g('qty') || 1), g('slot')); save(); render(); break;
      }
      case 'addcustom':
        (S.foodLog[ui.logDate] = S.foodLog[ui.logDate] || []).push({ id: uid(), name: g('name').trim(), slot: guessSlot(), qty: 1, kcal: +g('kcal') || 0, p: +g('p') || 0, c: +g('c') || 0, f: +g('f') || 0 });
        save(); render(); break;
      case 'waterset': {
        const r = S.water.remind; r.on = !!g('on'); r.start = g('start'); r.end = g('end'); r.every = Math.max(15, +g('every') || 90);
        S.water.glass = Math.max(50, +g('glass') || 250); const gg = +g('goalg') || 0; S.water.goal = gg > 0 ? Math.round(gg * S.water.glass) : 0;
        if (r.on) askPerm(); save(); toast('Water settings saved.'); render(); break;
      }
      case 'medset': { Object.assign(S.medSettings, { on: !!g('on'), lead: +g('lead'), repeat: +g('repeat') }); if (S.medSettings.on) askPerm(); save(); toast('Medication reminder settings saved.'); render(); break; }
      case 'addmed': {
        const times = parseTimes(g('times')); if (!times) { toast('Times must look like 08:00, 20:30'); return; }
        const days = all('days').map(Number); if (!days.length) { toast('Pick at least one day.'); return; }
        S.meds.push({ id: uid(), name: g('name').trim(), dose: g('dose').trim(), times, days: days.length === 7 ? null : days, notes: g('notes').trim(), remind: !!g('remind') });
        if (g('remind')) askPerm(); save(); render(); break;
      }
      case 'addex': {
        const mins = +g('mins'); if (!(mins > 0)) return;
        logEx(g('type'), mins, g('notes').trim()); save(); render(); break;
      }
      case 'addplan': {
        const days = all('days').map(Number); if (!days.length) { toast('Pick at least one day.'); return; }
        days.forEach((day) => S.exercise.plan.push({ id: uid(), type: g('type'), mins: +g('mins') || 30, time: g('time'), day, remind: !!g('remind') }));
        if (g('remind')) askPerm(); save(); render(); break;
      }
      case 'itimer': {
        const work = Math.max(5, +g('work') || 40), rest = Math.max(0, +g('rest') || 0), rounds = Math.min(30, Math.max(1, +g('rounds') || 1));
        startTimer({ kind: 'exercise', title: `Interval: ${work}s work / ${rest}s rest × ${rounds}`, met: g('met'), phases: buildPhases({ name: 'Work', work, rest, rounds }) }); break;
      }
      case 'habit': {
        const days = all('days').map(Number); if (!days.length) { toast('Pick at least one day.'); return; }
        const rec = { name: g('name').trim(), mins: Math.max(0, +g('mins') || 0), time: g('time'), days: days.length === 7 ? null : days, remind: !!g('remind') };
        if (g('id')) Object.assign(S.mind.habits.find((h) => h.id === g('id')) || {}, rec); else S.mind.habits.push(Object.assign({ id: uid() }, rec));
        if (rec.remind) askPerm(); ui.editHabit = null; save(); toast('Habit saved.'); render(); break;
      }
      case 'mood': {
        if (!ui.moodSel) { toast('Pick how you feel first.'); return; }
        (S.mind.mood.log[today()] = S.mind.mood.log[today()] || []).push({ id: uid(), t: hm(), s: ui.moodSel, tags: all('tags'), note: g('note').trim() });
        ui.moodSel = 0; save(); toast('Mood saved.'); render(); break;
      }
      case 'moodset': {
        const times = parseTimes(g('times')); if (!times) { toast('Times must look like 10:00, 15:00'); return; }
        S.mind.mood.remind = !!g('on'); S.mind.mood.times = times; if (S.mind.mood.remind) askPerm(); save(); toast('Mood reminders saved.'); render(); break;
      }
      case 'journal': {
        const text = g('jtext').trim(); if (!text) { toast('Write something first.'); return; }
        (S.mind.journal.entries[today()] = S.mind.journal.entries[today()] || []).push({ id: uid(), t: hm(), text });
        ui.jdraft = ''; save(); toast('Journal entry saved.'); render(); break;
      }
      case 'journalset': { S.mind.journal.remind = !!g('on'); S.mind.journal.time = g('time') || '21:30'; if (S.mind.journal.remind) askPerm(); save(); toast('Journal reminder saved.'); render(); break; }
      case 'ai': Object.assign(S.coach, { apiKey: g('apiKey').trim(), model: g('model').trim() || 'claude-sonnet-5-5', shareMeds: !!g('shareMeds'), shareConditions: !!g('shareConditions') }); save(); toast('AI settings saved.'); break;
      case 'chat': { const text = g('msg').trim(); if (text) sendChat(text); break; }
    }
  });
  function askPerm() { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(render); }

  // ---------- reminder engine (runs while the app is open / alive)
  function once(key) {
    const k = `${today()}|${key}`; if (S.notified[k]) return false; S.notified[k] = 1;
    const cut = addDays(today(), -2); Object.keys(S.notified).forEach((x) => { if (x.slice(0, 10) < cut) delete S.notified[x]; });
    return true;
  }
  function tick() {
    const now = new Date(), d = dstr(now), nm = nowMin(now), dow = now.getDay();
    const ms = S.medSettings;
    if (ms.on) medsForDay(now).forEach((x) => {
      if (x.med.remind === false || isTaken(d, x)) return;
      const diff = nm - (minsOf(x.time) - ms.lead);
      if (diff < 0 || diff > 120) return;
      const n = ms.repeat > 0 ? Math.floor(diff / ms.repeat) : 0;
      if (n > 3) return;
      if (once(`med:${x.med.id}:${x.time}:${n}`)) notify(n ? 'Medication reminder' : 'Medication time', `${x.med.name} ${x.med.dose || ''} (${x.time})${n ? ' is still pending' : ''}`.replace(/\s+/g, ' '), `med-${x.med.id}-${x.time}`);
    });
    if (S.exercise.remind) S.exercise.plan.forEach((p) => {
      if (!p.remind || p.day !== dow) return;
      const diff = nm - minsOf(p.time);
      if (diff >= 0 && diff <= 30 && once(`ex:${p.id}`)) notify('Workout time', `${p.type} · ${p.mins} min`, `ex-${p.id}`);
    });
    S.mind.habits.forEach((h) => {
      if (!h.remind || (h.days && !h.days.includes(dow)) || habitDone(d, h)) return;
      const diff = nm - minsOf(h.time);
      if (diff >= 0 && diff <= 45 && once(`habit:${h.id}`)) notify(h.name, h.mins ? `${h.mins} minutes for you. Start when you're ready.` : 'Time for your habit.', `habit-${h.id}`);
    });
    const J = S.mind.journal;
    if (J.remind && !(J.entries[d] || []).length) { const diff = nm - minsOf(J.time); if (diff >= 0 && diff <= 90 && once('journal')) notify('Journal time', 'A few quiet minutes to write today down.', 'journal'); }
    const M = S.mind.mood;
    if (M.remind) M.times.forEach((t) => {
      const diff = nm - minsOf(t); if (diff < 0 || diff > 30) return;
      if ((M.log[d] || []).some((m) => minsOf(m.t) >= minsOf(t))) return;
      if (once(`mood:${t}`)) notify('Mood check-in', 'How are you feeling right now?', `mood-${t}`);
    });
    const r = S.water.remind;
    if (r.on && hm(now) >= r.start && hm(now) <= r.end && waterToday(d) < waterGoal()) {
      const t = now.getTime(), logs = S.water.log[d] || [];
      const lastDrink = logs.length ? new Date(`${d}T${logs[logs.length - 1].t}:00`).getTime() : 0;
      if (t - (r.lastRemindAt || 0) >= r.every * 60000 && t - lastDrink >= (r.every * 60000) / 2) {
        r.lastRemindAt = t; notify('Time for water', `${fmtG(toG(waterToday(d)))} of ${fmtG(toG(waterGoal()))} glasses so far`, 'water');
      }
    }
    save();
  }
  setInterval(tick, 20000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return; tick();
    const a = document.activeElement; if (!(a && ['TEXTAREA', 'INPUT'].includes(a.tagName))) render();
  });

  // ---------- boot
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const firstRun = !localStorage.getItem(KEY);
  render(); setTimeout(tick, 1500);
  if (firstRun && !S.profile.name) location.hash = '#me';
})();
