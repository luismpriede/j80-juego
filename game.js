/* Regata del Viento — interfaz, tablero y progresión. */
(function () {
  'use strict';

  const E = window.RegataEngine;
  const LEVELS = window.REGATA_LEVELS;
  const STORAGE_KEY = 'j80.regataDelViento.v3';
  const TIER_LABEL = {
    principiante: 'Principiante',
    intermedio: 'Intermedio',
    avanzado: 'Avanzado',
    experto: 'Experto'
  };
  const TIER_ORDER = ['principiante', 'intermedio', 'avanzado', 'experto'];

  const CHEAT_SEQUENCE = [
    'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowLeft',
    'KeyA', 'KeyB', 'KeyA', 'KeyB'
  ];

  const MOB_DEATHS = [
    'José Güicho ha muerto ahogado.',
    'José Güicho ha sido devorado por los tiburones.',
    'José Güicho ha sido capturado por las sirenas.',
    'José Güicho ha muerto de hipotermia en el agua.',
    'José Güicho se ha convertido en leyenda del mar.'
  ];

  // Apariciones puntuales: no todos los niveles tienen delfín.
  const DOLPHIN_LEVELS = {
    4: 3, 9: 2,
    16: 4, 21: 3,
    28: 2, 33: 4,
    40: 3, 44: 2
  };
  const RACE_GATES = {    11: {
      key: 'intermedio', next: 11, label: 'Paso a intermedio',
      title: 'Regata de ascenso · Intermedio',
      board: { w: 9, h: 7 },
      start: { x: 0, y: 2, heading: 2 },
      ai: { x: 0, y: 4, heading: 2 },
      target: { x: 8, y: 3 },
      windFrom: 0, windSpeed: 12,
      par: 8, maxTurns: 14,
      islands: [{ x: 3, y: 2 }, { x: 5, y: 4 }],
      briefing: 'Regata de ascenso: tú y un J/80 rival salís a la misma distancia, pero desde cuadrículas distintas. Hay dos islas en la ruta: busca el hueco y llega antes a la boya.'
    },
    23: {
      key: 'avanzado', next: 23, label: 'Paso a avanzado',
      title: 'Regata de ascenso · Avanzado',
      board: { w: 10, h: 8 },
      start: { x: 0, y: 2, heading: 2 },
      ai: { x: 0, y: 4, heading: 2 },
      target: { x: 9, y: 3 },
      windFrom: 0, windSpeed: 14,
      par: 9, maxTurns: 17,
      islands: [{ x: 2, y: 1 }, { x: 2, y: 4 }, { x: 4, y: 3 }, { x: 6, y: 1 }, { x: 6, y: 5 }],
      briefing: 'Regata de ascenso: el rival sale desde otra cuadrícula a la misma distancia. Cinco islas forman una ruta de eses; no vayas en línea recta.'
    },
    35: {
      key: 'experto', next: 35, label: 'Paso a experto',
      title: 'Regata de ascenso · Experto',
      board: { w: 11, h: 8 },
      start: { x: 0, y: 2, heading: 2 },
      ai: { x: 0, y: 4, heading: 2 },
      target: { x: 10, y: 3 },
      windFrom: 0, windSpeed: 16,
      par: 10, maxTurns: 21,
      islands: [
        { x: 2, y: 1 }, { x: 2, y: 4 }, { x: 3, y: 3 }, { x: 4, y: 2 },
        { x: 4, y: 5 }, { x: 5, y: 3 }, { x: 6, y: 1 }, { x: 6, y: 5 },
        { x: 7, y: 3 }, { x: 8, y: 2 }, { x: 8, y: 4 }
      ],
      briefing: 'Regata de ascenso: tú y el J/80 rival a la misma distancia. Once islas cierran la ruta en zigzag; el primero que toque la boya gana el paso a experto.'
    }
  };
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;

  function byId(id) { return document.getElementById(id); }
  const el = {
    board: byId('board'),
    wrap: byId('board-wrap'),
    tier: byId('tier-label'),
    levelTitle: byId('level-title'),
    windLabel: byId('wind-label'),
    windForecast: byId('wind-forecast'),
    apparentArrow: byId('apparent-arrow'),
    trueArrow: byId('true-arrow'),
    headingArrow: byId('heading-arrow'),
    windArc: byId('wind-arc'),
    windSector: byId('wind-sector'),
    windArcLabel: byId('wind-arc-label'),
    windWidget: document.querySelector('.wind-widget'),
    apparentLabel: byId('apparent-label'),
    trueLabel: byId('true-label'),
    trueTo: byId('true-to'),
    trueArrowIcon: byId('true-arrow-icon'),
    vanePos: byId('vane-pos'),
    vaneDelta: byId('vane-delta'),
    windShift: byId('wind-shift'),
    chasePanel: byId('chase-panel'),
    chaseSeconds: byId('chase-seconds'),
    chaseBarFill: byId('chase-bar-fill'),
    racePanel: byId('race-panel'),
    racePlayerDist: byId('race-player-dist'),
    raceAiDist: byId('race-ai-dist'),
    mobPanel: byId('mob-panel'),
    mobCell: byId('mob-cell'),
    coord: byId('coord-now'),
    heading: byId('heading-now'),
    pos: byId('pos-now'),
    turn: byId('turn-now'),
    target: byId('target-now'),
    trueNow: byId('true-now'),
    mainState: byId('main-state'),
    jibState: byId('jib-state'),
    spiState: byId('spi-state'),
    speedState: byId('speed-state'),
    missionTitle: byId('mission-title'),
    missionText: byId('mission-text'),
    missionNow: byId('mission-now'),
    parBadge: byId('par-badge'),
    parText: byId('par-text'),
    timerRow: byId('timer-row'),
    timerToggle: byId('timer-toggle'),
    timerDisplay: byId('timer-display'),
    tutorial: byId('tutorial'),
    form: byId('orders'),
    maniobra: byId('maniobra'),
    rumbo: byId('rumbo'),
    ajuste: byId('ajuste'),
    vela: byId('vela'),
    foque: byId('foque'),
    spi: byId('spi'),
    spiFieldText: byId('spi-field-text'),
    mainRig: byId('main-rig'),
    jibRig: byId('jib-rig'),
    btnMain: byId('btn-main'),
    btnJib: byId('btn-jib'),
    rigNote: byId('rig-note'),
    go: byId('btn-go'),
    preview: byId('preview'),
    previewIcon: byId('preview-icon'),
    previewText: byId('preview-text'),
    log: byId('log'),
    hint: byId('btn-hint'),
    restart: byId('btn-restart'),
    map: byId('btn-map'),
    help: byId('btn-help'),
    practice: byId('btn-practice'),
    modalPractice: byId('modal-practice'),
    j80: byId('btn-j80'),
    modalJ80: byId('modal-j80'),
    j80Name: byId('j80-part-name'),
    j80Desc: byId('j80-part-desc'),
    j80Chips: byId('j80-chips'),
    practiceBoard: byId('practice-board'),
    practiceWind: byId('practice-wind'),
    practiceCount: byId('practice-count'),
    practiceSetup: byId('practice-setup'),
    practicePlay: byId('practice-play'),
    practiceHint: byId('practice-board-hint'),
    practiceWindLabel: byId('practice-wind-label'),
    practiceMessage: byId('practice-message'),
    practiceManiobra: byId('practice-maniobra'),
    practiceRumbo: byId('practice-rumbo'),
    practiceAjuste: byId('practice-ajuste'),
    practiceVela: byId('practice-vela'),
    practiceFoque: byId('practice-foque'),
    practiceSpi: byId('practice-spi'),
    practiceGo: byId('practice-go'),
    practiceStart: byId('practice-start'),
    practiceClear: byId('practice-clear'),
    practiceEdit: byId('practice-edit'),
    practiceReset: byId('practice-reset'),
    school: byId('btn-school'),
    modalSchool: byId('modal-school'),
    modalTheory: byId('modal-theory'),
    modalKnots: byId('modal-knots'),
    theoryProgress: byId('theory-progress'),
    theoryScore: byId('theory-score'),
    theoryQuestion: byId('theory-question'),
    theoryOptions: byId('theory-options'),
    theoryFeedback: byId('theory-feedback'),
    theoryNext: byId('theory-next'),
    knotMissions: byId('knot-missions'),
    knotProgress: byId('knot-progress'),
    knotsScore: byId('knots-score'),
    knotTitle: byId('knot-title'),
    knotScene: byId('knot-scene'),
    knotScenario: byId('knot-scenario'),
    knotChoice: byId('knot-choice'),
    knotOrder: byId('knot-order'),
    knotFeedback: byId('knot-feedback'),
    knotNext: byId('knot-next'),
    schoolKnotsCount: byId('school-knots-count'),
    modalTiller: byId('modal-tiller'),
    tillerProgress: byId('tiller-progress'),
    tillerQuestion: byId('tiller-question'),
    tillerFeedback: byId('tiller-feedback'),
    tillerNext: byId('tiller-next'),
    tillerSkip: byId('tiller-skip'),
    tillerBoat: byId('tiller-boat'),
    tillerTarget: byId('tiller-target'),
    tillerArc: byId('tiller-arc'),
    modalHelp: byId('modal-help'),
    modalMap: byId('modal-map'),
    mapBody: byId('map-body'),
    freeMode: byId('free-mode'),
    resetProgress: byId('btn-reset-progress'),
    modalResult: byId('modal-result'),
    resultBody: byId('result-body'),
    progressNote: byId('progress-note'),
    toast: byId('toast')
  };

  if (!E || !LEVELS || !LEVELS.length) {
    document.body.innerHTML = '<p style="padding:2rem;color:#fff">No se pudo cargar el juego. Comprueba que engine.js y levels.js están junto a index.html.</p>';
    return;
  }

  const canvas = el.board;
  const ctx = canvas.getContext('2d');
  const view = {
    cw: 0, ch: 0, dpr: 1, cell: 0, ox: 0, oy: 0, bw: 0, bh: 0,
    padL: 30, padB: 26, padT: 12, padR: 14, dirty: true
  };

  let state = null;
  let anim = null;
  let preview = null;
  let practice = null;
  let practiceStarted = false;
  let practicePaint = null;
  let practiceRaf = 0;
  let progress = loadProgress();
  let toastTimer = null;
  let hintBusy = false;
  let winTimer = null;
  let lastFrame = 0;
  let tillerIndex = 0;
  let tillerScore = 0;
  let tillerAnswered = false;
  let tillerFinished = false;
  let theoryIndex = 0;
  let theoryScore = 0;
  let theoryAnswered = false;
  let knotIndex = 0;
  let knotChosen = false;
  let knotStepOrder = [];
  let knotStepData = [];
  let knotStage = 0;

  /* ----------------------------- progreso ----------------------------- */

  function defaultProgress() {
    return {
      unlocked: 1,
      stars: {},
      best: {},
      lastLevel: 1,
      free: false,
      tutorialSeen: false,
      tillerSeen: false,
      timers: {},
      knots: {},
      races: { intermedio: false, avanzado: false, experto: false },
      mobLevels: []
    };
  }

  function loadProgress() {
    const base = defaultProgress();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return base;
      const mobLevels = [];
      const seenMob = new Set();
      function addMob(levelId, turn) {
        const id = Number(levelId);
        const t = Number(turn);
        if (!(id >= 1 && id <= LEVELS.length) || RACE_GATES[id]) return;
        if (!(t >= 2 && t <= 4) || seenMob.has(id)) return;
        seenMob.add(id);
        mobLevels.push({ levelId: id, turn: t });
      }
      if (Array.isArray(saved.mobLevels)) {
        for (const entry of saved.mobLevels) {
          if (entry && typeof entry === 'object') addMob(entry.levelId, entry.turn);
        }
      }
      if (!mobLevels.length && saved.mobLevel) addMob(saved.mobLevel, saved.mobTurn);
      return {
        unlocked: Math.max(1, Math.min(LEVELS.length, Number(saved.unlocked) || 1)),
        stars: saved.stars && typeof saved.stars === 'object' ? saved.stars : {},
        best: saved.best && typeof saved.best === 'object' ? saved.best : {},
        lastLevel: Math.max(1, Math.min(LEVELS.length, Number(saved.lastLevel) || 1)),
        free: !!saved.free,
        tutorialSeen: !!saved.tutorialSeen,
        tillerSeen: !!saved.tillerSeen,
        timers: saved.timers && typeof saved.timers === 'object' ? saved.timers : {},
        knots: saved.knots && typeof saved.knots === 'object' ? saved.knots : {},
        races: Object.assign({ intermedio: false, avanzado: false, experto: false },
          saved.races && typeof saved.races === 'object' ? saved.races : {}),
        mobLevels: mobLevels
      };
    } catch (err) {
      return base;
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (err) {
      /* file:// o modo privado: seguimos en memoria */
    }
  }

  function ensureMobAssignment() {
    if (!Array.isArray(progress.mobLevels)) progress.mobLevels = [];
    const ranges = [[2, 10], [12, 22], [24, 34], [36, 45]];
    let changed = false;
    for (const [from, to] of ranges) {
      const exists = progress.mobLevels.some((m) =>
        m && m.levelId >= from && m.levelId <= to);
      if (exists) continue;
      const candidates = LEVELS.filter((l) =>
        l.id >= from && l.id <= to && !RACE_GATES[l.id]);
      if (!candidates.length) continue;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      progress.mobLevels.push({
        levelId: chosen.id,
        turn: 2 + Math.floor(Math.random() * 3)
      });
      changed = true;
    }
    if (changed) saveProgress();
  }

  function totalStars() {
    return LEVELS.reduce((sum, l) => sum + (Number(progress.stars[l.id]) || 0), 0);
  }

  function isUnlocked(id) {
    return progress.free || id <= progress.unlocked || !!progress.stars[id];
  }

  /* ------------------------------ utilidades --------------------------- */

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function showToast(text) {
    el.toast.textContent = text;
    el.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 3400);
  }

  function addLog(type, text) {
    if (!state) return;
    state.log.push({ type: type || 'info', text: String(text) });
    if (state.log.length > 80) state.log.shift();
    renderLog();
  }

  function renderLog() {
    el.log.innerHTML = '';
    for (const entry of state.log) {
      const li = document.createElement('li');
      li.className = entry.type;
      li.textContent = entry.text;
      el.log.appendChild(li);
    }
    el.log.scrollTop = el.log.scrollHeight;
  }

  function coastPoint() {
    return E.coordLabel(state.boat.x, state.boat.y);
  }

  function posText(info) {
    if (info.pos.key === 'proa') return 'Proa al viento';
    if (info.pos.key === 'popa') return 'Popa cerrada';
    return info.pos.label + ' · ' + info.tackLabel;
  }

  function sailsReady() {
    if (!state || !state.boat) return false;
    return state.boat.mainUp !== false &&
      (state.boat.jibUp !== false || !!state.boat.spi);
  }

  function updateRigUI() {
    if (!state) return;
    const boat = state.boat;
    const mainUp = boat.mainUp !== false;
    const jibUp = boat.jibUp !== false;
    const spiUp = !!boat.spi;
    if (el.mainRig) el.mainRig.textContent = mainUp ? 'Izada' : 'Arriada';
    if (el.jibRig) el.jibRig.textContent = jibUp ? 'Izado' : 'Arriado';
    if (el.btnMain) {
      el.btnMain.classList.toggle('on', mainUp);
      el.btnMain.setAttribute('aria-pressed', String(mainUp));
    }
    if (el.btnJib) {
      el.btnJib.classList.toggle('on', jibUp);
      el.btnJib.setAttribute('aria-pressed', String(jibUp));
    }
    if (el.rigNote) {
      if (!mainUp) el.rigNote.textContent = 'Iza la mayor para navegar';
      else if (!jibUp && !spiUp) el.rigNote.textContent = 'Iza el foque o el spi';
      else if (spiUp) el.rigNote.textContent = 'Spi izado · foque guardado';
      else el.rigNote.textContent = 'Aparejo listo para navegar';
    }
  }

  function toggleMain() {
    if (!state || state.status !== 'playing' || state.animating) return;
    if (state.boat.spi && state.boat.mainUp) {
      showToast('Arria el spi antes de arriar la mayor.');
      return;
    }
    state.boat.mainUp = !state.boat.mainUp;
    if (!state.boat.mainUp) state.boat.trim = 'larga';
    updateUI();
    updatePreview();
  }

  function toggleJib() {
    if (!state || state.status !== 'playing' || state.animating) return;
    if (state.boat.spi) {
      showToast('Arria el spi antes de izar el foque.');
      return;
    }
    state.boat.jibUp = !state.boat.jibUp;
    updateUI();
    updatePreview();
  }

  function nextShift() {
    if (!state || !state.level.windShifts) return null;
    const applied = state.windShiftAppliedThrough || 0;
    const list = state.level.windShifts
      .filter((s) => s.turn > state.boat.turn && s.turn > applied)
      .sort((a, b) => a.turn - b.turn);
    return list[0] || null;
  }

  /* ------------------------------ interfaz ----------------------------- */

  /* ------------------------------ persecución --------------------------- */

  function startChase() {
    if (!state || state.status !== 'playing' || (state.chase && state.chase.active)) return;
    const board = state.level.board;
    const corners = [
      { x: 0, y: 0 }, { x: board.w - 1, y: 0 },
      { x: 0, y: board.h - 1 }, { x: board.w - 1, y: board.h - 1 }
    ];
    let start = corners[0];
    let best = -1;
    for (const corner of corners) {
      const d = Math.hypot(corner.x - state.boat.x, corner.y - state.boat.y);
      if (d > best) { best = d; start = corner; }
    }
    state.chase = {
      active: true,
      remaining: 35,
      duration: 35,
      last: performance.now(),
      startX: start.x,
      startY: start.y
    };
    addLog('warn', 'Tienes 35 segundos para llegar a la boya antes de que te alcancen.');
    updateChaseUI();
    updateUI();
    showToast('¡Policía a la vista! Llega a la boya en 35 segundos.');
  }

  function updateChaseUI() {
    if (!el.chasePanel) return;
    if (!state || !state.chase || !state.chase.active) {
      el.chasePanel.hidden = true;
      return;
    }
    const c = state.chase;
    el.chasePanel.hidden = false;
    const sec = Math.max(0, Math.ceil(c.remaining));
    if (el.chaseSeconds.textContent !== String(sec)) el.chaseSeconds.textContent = String(sec);
    const pct = Math.max(0, Math.min(100, (c.remaining / c.duration) * 100));
    el.chaseBarFill.style.width = pct.toFixed(1) + '%';
  }

  function stopChase() {
    if (!state || !state.chase) return;
    state.chase.active = false;
    updateChaseUI();
  }

  function failChase() {
    if (!state || !state.chase || !state.chase.active || state.status !== 'playing') return;
    state.chase.active = false;
    state.status = 'lost';
    updateChaseUI();
    addLog('lose', 'El tiempo de escape se ha agotado: la policía te ha alcanzado.');
    showResult({ win: false, reason: 'policia' });
    updateUI();
  }

  function tickChase(now) {
    if (!state || !state.chase || !state.chase.active) return;
    const c = state.chase;
    if (!c.last) c.last = now;
    const dt = Math.min(0.25, Math.max(0, (now - c.last) / 1000));
    c.last = now;
    const paused = state.animating || document.hidden || !!document.querySelector('dialog[open]');
    if (!paused) c.remaining -= dt;
    if (c.remaining <= 0) {
      c.remaining = 0;
      failChase();
    } else {
      updateChaseUI();
    }
  }

  /* ------------------------------- cronómetro --------------------------- */

  function timerLimit(level) {
    return Math.max(45, Math.round(level.par * 9));
  }

  function startTimer() {
    if (!state || state.status !== 'playing' || state.race) return;
    const seconds = timerLimit(state.level);
    state.timer = {
      active: true,
      remaining: seconds,
      duration: seconds,
      last: performance.now()
    };
    updateTimerUI();
  }

  function stopTimer() {
    if (state) state.timer = null;
    updateTimerUI();
  }

  function updateTimerUI() {
    if (!el.timerRow) return;
    const race = !!(state && state.race);
    const enabled = !!(state && progress.timers[state.level.id]);
    el.timerRow.hidden = race;
    el.timerToggle.checked = enabled;
    el.timerToggle.disabled = race || !state || state.status !== 'playing';
    el.timerRow.classList.toggle('off', !enabled);
    if (!enabled || !state || !state.timer) {
      el.timerDisplay.hidden = true;
      return;
    }
    const total = Math.max(0, Math.ceil(state.timer.remaining));
    const mm = String(Math.floor(total / 60)).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    el.timerDisplay.hidden = false;
    el.timerDisplay.textContent = mm + ':' + ss;
    el.timerDisplay.classList.toggle('urgent', total <= 10);
  }

  function failTimer() {
    if (!state || !state.timer || !state.timer.active || state.status !== 'playing') return;
    state.timer.active = false;
    state.status = 'lost';
    addLog('lose', 'El cronómetro ha llegado a cero. La singladura se cancela.');
    showResult({ win: false, reason: 'tiempo' });
    updateUI();
  }

  function tickTimer(now) {
    if (!state || !state.timer || !state.timer.active || state.status !== 'playing') return;
    const timer = state.timer;
    if (!timer.last) timer.last = now;
    const dt = Math.min(0.25, Math.max(0, (now - timer.last) / 1000));
    timer.last = now;
    const paused = state.animating || document.hidden ||
      !!document.querySelector('dialog[open]') ||
      !!(state.chase && state.chase.active);
    if (!paused) timer.remaining -= dt;
    if (timer.remaining <= 0) {
      timer.remaining = 0;
      updateTimerUI();
      failTimer();
    } else {
      updateTimerUI();
    }
  }

  /* ------------------------------- regata ------------------------------- */

  function hoistWorkingSails(boat) {
    boat.mainUp = true;
    boat.jibUp = true;
    boat.spi = false;
    boat.trim = 'larga';
    boat.jib = 'largado';
    return boat;
  }

  function findRacePath(level, from, target) {
    const w = level.board.w;
    const h = level.board.h;
    const blocked = new Set((level.islands || []).map((p) => p.x + ',' + p.y));
    const sx = Math.round(from.x);
    const sy = Math.round(from.y);
    const tx = Math.round(target.x);
    const ty = Math.round(target.y);
    const startKey = sx + ',' + sy;
    const queue = [{ x: sx, y: sy }];
    const seen = new Set([startKey]);
    const prev = new Map();
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let found = null;
    while (queue.length) {
      const cur = queue.shift();
      if (cur.x === tx && cur.y === ty) { found = cur; break; }
      for (const d of dirs) {
        const nx = cur.x + d[0];
        const ny = cur.y + d[1];
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const k = nx + ',' + ny;
        if (seen.has(k) || blocked.has(k)) continue;
        seen.add(k);
        prev.set(k, cur);
        queue.push({ x: nx, y: ny });
      }
    }
    if (!found) return [{ x: sx, y: sy }, { x: tx, y: ty }];
    const path = [];
    let cur = found;
    while (cur) {
      path.unshift({ x: cur.x, y: cur.y });
      cur = prev.get(cur.x + ',' + cur.y);
    }
    return path;
  }

  function startRace(gate) {
    if (!gate) return;
    const level = {
      id: 'race-' + gate.key,
      tier: 'race',
      name: gate.title,
      board: gate.board,
      start: Object.assign({}, gate.start),
      target: Object.assign({}, gate.target),
      windFrom: gate.windFrom,
      windSpeed: gate.windSpeed,
      islands: (gate.islands || []).map((p) => ({ x: p.x, y: p.y })),
      swimmer: null,
      windShifts: [],
      par: gate.par,
      maxTurns: gate.maxTurns,
      briefing: gate.briefing,
      tip: 'El rival avanza una casilla después de cada orden tuya. No falles el rumbo.',
      recipe: []
    };
    state = {
      level: level,
      boat: E.createBoat(level),
      trail: [{ x: level.start.x, y: level.start.y }],
      log: [],
      status: 'playing',
      animating: false,
      hints: 0,
      chase: null,
      escaped: false,
      timer: null,
      race: {
        gate: gate,
        ai: { x: gate.ai.x, y: gate.ai.y, heading: gate.ai.heading },
        aiPath: findRacePath(level, gate.ai, level.target),
        aiStep: 0,
        finished: false
      },
      mob: null,
      windShiftAppliedThrough: 0
    };
    if (gate.key === 'avanzado') {
      state.mob = {
        levelId: 'race-23',
        atTurn: 2,
        spawned: false,
        active: false,
        rescued: false,
        cell: null,
        name: 'José Güicho',
        race: true
      };
    }
    hoistWorkingSails(state.boat);
    anim = null;
    preview = null;
    if (winTimer) { clearTimeout(winTimer); winTimer = null; }
    setOrder({ maniobra: 'ninguna', rumbo: 'mantener', ajuste: 'mantener', vela: 'mantener', foque: 'mantener', spi: false });
    addLog('race', 'Regata de ascenso: ' + gate.label + '. Tú y el J/80 rival salís a la misma distancia.');
    addLog('info', level.briefing);
    addLog('info', 'Viento real del ' + E.COMPASS[level.windFrom] + ' a ' + level.windSpeed +
      ' kn. Boya en ' + E.coordLabel(level.target.x, level.target.y) + '.');
    view.dirty = true;
    updateUI();
    updatePreview();
    closeDialog(el.modalResult);
    closeDialog(el.modalSchool);
    closeDialog(el.modalTheory);
    closeDialog(el.modalKnots);
    closeDialog(el.modalMap);
    el.log.scrollTop = el.log.scrollHeight;
  }

  function updateRaceUI() {
    if (!el.racePanel) return;
    if (!state || !state.race || state.race.finished) {
      el.racePanel.hidden = true;
      return;
    }
    const race = state.race;
    el.racePanel.hidden = false;
    const target = state.level.target;
    const pd = Math.hypot(target.x - state.boat.x, target.y - state.boat.y);
    const ad = Math.hypot(target.x - race.ai.x, target.y - race.ai.y);
    el.racePlayerDist.textContent = pd.toFixed(1).replace('.', ',') + ' casillas';
    el.raceAiDist.textContent = ad.toFixed(1).replace('.', ',') + ' casillas';
  }

  function updateMobUI() {
    if (!el.mobPanel) return;
    if (!state || state.status !== 'playing' || !state.mob || !state.mob.spawned ||
        state.mob.rescued || !state.mob.active) {
      el.mobPanel.hidden = true;
      return;
    }
    el.mobPanel.hidden = false;
    el.mobCell.textContent = state.mob.cell
      ? E.coordLabel(state.mob.cell.x, state.mob.cell.y)
      : '—';
  }

  function finishRaceTurn(result) {
    const race = state.race;
    if (!race || race.finished) return;

    const mob = state.mob;
    if (mob && !mob.spawned && result.outcome === 'playing' &&
        result.resolved && result.resolved.moved >= 1 &&
        state.boat.turn >= mob.atTurn) {
      const from = race.lastFrom || result.resolved.state;
      if (!E.sameCell(state.boat, from)) {
        mob.spawned = true;
        mob.active = true;
        mob.cell = { x: Math.round(from.x), y: Math.round(from.y) };
        addLog('warn', '¡José Güicho al agua! Vuelve a ' +
          E.coordLabel(mob.cell.x, mob.cell.y) + ' para rescatarlo.');
        showToast('¡José Güicho al agua! Rescátalo o gana sin él.');
        updateMobUI();
      }
    }
    if (mob && mob.active && mob.cell && E.sameCell(state.boat, mob.cell)) {
      mob.active = false;
      mob.rescued = true;
      addLog('good', '¡Rescate completado! José Güicho está a salvo.');
      showToast('¡José Güicho a salvo! Ahora gana la regata.');
      updateMobUI();
    }

    if (result.outcome === 'win') {
      raceWin();
      return;
    }
    if (result.outcome === 'isla') {
      raceLose('isla');
      return;
    }
    const ai = race.ai;
    const target = state.level.target;
    const path = race.aiPath || [];
    if (path.length > 1 && race.aiStep < path.length - 1) {
      race.aiStep += 1;
      const next = path[race.aiStep];
      ai.x = next.x;
      ai.y = next.y;
      const ahead = path[race.aiStep + 1] || target;
      const dx = ahead.x - ai.x;
      const dy = ahead.y - ai.y;
      const angle = Math.atan2(dx, dy) * 180 / Math.PI;
      ai.heading = ((Math.round(angle / 22.5) % 16) + 16) % 16;
    }
    if (Math.hypot(target.x - ai.x, target.y - ai.y) < 0.5) {
      raceLose('rival');
      return;
    }
    if (state.boat.turn >= state.level.maxTurns) {
      raceLose('limite');
      return;
    }
    updateRaceUI();
  }

  function raceWin() {
    const race = state.race;
    if (!race || race.finished) return;
    race.finished = true;
    state.status = 'won';
    progress.races[race.gate.key] = true;
    saveProgress();
    updateRaceUI();
    showRaceResult(race.gate, true);
    updateUI();
  }

  function raceLose(reason) {
    const race = state.race;
    if (!race || race.finished) return;
    race.finished = true;
    state.status = 'lost';
    updateRaceUI();
    showRaceResult(race.gate, false, reason);
    updateUI();
  }

  function showRaceResult(gate, win, reason) {
    let title;
    let text;
    if (win) {
      title = '¡Regata ganada!';
      text = 'Has llegado antes que el J/80 rival y te has ganado el paso a <b>' +
        gate.label.replace('Paso a ', '') + '</b>. Se desbloquea el nivel ' + gate.next + '.';
    } else if (reason === 'limite') {
      title = 'Se acabó la regata';
      text = 'Se agotaron las órdenes antes de llegar a la boya. El rival sigue en regata: reintenta con un rumbo más directo.';
    } else if (reason === 'isla') {
      title = '¡Has encallado!';
      text = 'Una isla te ha cortado la regata. Esquívala en la siguiente salida y busca el hueco antes que el rival.';
    } else {
      title = 'El rival ha llegado antes';
      text = 'El J/80 rival ha tocado la boya primero. Ajusta tu ruta y vuelve a intentarlo: sales a la misma distancia.';
    }
    const continueBtn = win
      ? '<button class="btn primary" data-act="race-next" data-level="' + gate.next + '">Continuar al nivel ' + gate.next + '</button>'
      : '';
    const retryBtn = '<button class="btn ' + (win ? 'secondary' : 'primary') + '" data-act="race-retry" data-race="' +
      gate.key + '">' + (win ? 'Repetir regata' : 'Reintentar regata') + '</button>';
    let mobHtml = '';
    if (state.mob && state.mob.spawned) {
      mobHtml = state.mob.rescued
        ? '<div class="result-mob good">Has rescatado a José Güicho y has terminado la regata con él a bordo.</div>'
        : '<div class="result-mob bad">José Güicho así lo hubiera querido, por el bien del equipo.</div>';
    }
    el.resultBody.innerHTML =
      '<p class="result-kicker">Regata de ascenso</p>' +
      '<h2 class="result-title">' + title + '</h2>' +
      '<p class="result-text">' + text + '</p>' +
      mobHtml +
      '<div class="result-actions">' + continueBtn + retryBtn +
      '<button class="btn secondary" data-act="map">Mapa</button></div>';
    openDialog(el.modalResult);
  }

  /* ------------------------------- atajos ------------------------------- */

  let cheatBuffer = [];

  function cheatAdvance() {
    if (!state || state.animating) return;
    let target;
    if (state.race) {
      progress.races[state.race.gate.key] = true;
      target = state.race.gate.next;
    } else {
      const current = Number(state.level.id);
      if (!Number.isFinite(current)) return;
      if (current >= LEVELS.length) {
        showToast('Ya estás en el último nivel.');
        return;
      }
      target = current + 1;
      const gate = RACE_GATES[target];
      if (gate) progress.races[gate.key] = true;
    }
    progress.unlocked = Math.max(progress.unlocked, target);
    progress.lastLevel = target;
    saveProgress();
    startLevel(target, { cheat: true });
  }

  function handleCheatKey(ev) {
    if (ev.repeat) return;
    const token = ev.key && ev.key.indexOf('Arrow') === 0 ? ev.key : ev.code;
    cheatBuffer.push(token);
    if (cheatBuffer.length > CHEAT_SEQUENCE.length) cheatBuffer.shift();
    if (cheatBuffer.length === CHEAT_SEQUENCE.length &&
        cheatBuffer.every((key, i) => key === CHEAT_SEQUENCE[i])) {
      ev.preventDefault();
      cheatBuffer = [];
      cheatAdvance();
    }
  }

  function updateWindDial(info, app) {
    const rad = Math.PI / 180;
    el.apparentArrow.setAttribute('transform', 'rotate(' + app.fromAngle + ' 50 50)');
    el.trueArrow.setAttribute('transform', 'rotate(' + info.windAngle + ' 50 50)');
    el.headingArrow.setAttribute('transform', 'rotate(' + info.headingAngle + ' 50 50)');
    el.headingArrow.style.opacity = sailsReady() ? '1' : '0';

    const delta = E.angleDelta(info.windAngle, app.fromAngle);
    if (info.bsp > 0.1 && Math.abs(delta) > 0.6) {
      const r = 34;
      const sx = 50 + r * Math.sin(info.windAngle * rad);
      const sy = 50 - r * Math.cos(info.windAngle * rad);
      const ex = 50 + r * Math.sin(app.fromAngle * rad);
      const ey = 50 - r * Math.cos(app.fromAngle * rad);
      const sweep = delta > 0 ? 1 : 0;
      const large = Math.abs(delta) > 180 ? 1 : 0;
      const arc = 'M ' + sx.toFixed(2) + ' ' + sy.toFixed(2) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' ' + sweep + ' ' +
        ex.toFixed(2) + ' ' + ey.toFixed(2);
      el.windArc.setAttribute('d', arc);
      el.windSector.setAttribute('d',
        'M 50 50 L ' + sx.toFixed(2) + ' ' + sy.toFixed(2) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' ' + sweep + ' ' +
        ex.toFixed(2) + ' ' + ey.toFixed(2) + ' Z');
      const mid = info.windAngle + delta / 2;
      const lr = 44;
      el.windArcLabel.setAttribute('x', 50 + lr * Math.sin(mid * rad));
      el.windArcLabel.setAttribute('y', 50 - lr * Math.cos(mid * rad));
      el.windArcLabel.textContent = Math.round(Math.abs(delta)) + '°';
      el.windArc.style.display = '';
      el.windSector.style.display = '';
      el.windArcLabel.style.display = '';
    } else {
      el.windArc.style.display = 'none';
      el.windSector.style.display = 'none';
      el.windArcLabel.style.display = 'none';
    }
  }

  function renderWindInfo(info, app) {
    el.windLabel.textContent = 'del ' + app.fromName;
    el.windForecast.textContent = app.speed.toFixed(1).replace('.', ',') + ' kn · real del ' +
      info.windName + ' ' + info.windSpeed + ' kn';
    el.windForecast.title = 'Veleta (aparente): ' + app.fromName + ' a ' + app.speed +
      ' kn · Viento real: ' + info.windName + ' a ' + info.windSpeed + ' kn';
    updateWindDial(info, app);
    el.apparentLabel.textContent = app.fromName + ' · ' +
      app.speed.toFixed(1).replace('.', ',') + ' kn';
    el.trueLabel.textContent = info.windName + ' · ' + info.windSpeed + ' kn';
    el.trueTo.textContent = 'el ' + E.COMPASS[(info.wind + 8) % 16];
    el.trueArrowIcon.style.transform = 'rotate(' + (info.wind * 22.5) + 'deg)';
    el.vanePos.textContent = info.bsp < 0.1 ? '—' : app.pos.label;
    if (info.bsp < 0.1) {
      el.vaneDelta.textContent = 'parado: coinciden';
      el.vaneDelta.title = 'Con el barco parado, el viento aparente es igual al real.';
    } else {
      const dAngle = Math.round(app.deltaAngle);
      const dSpeed = app.deltaSpeed;
      let label;
      if (dAngle >= 2) {
        label = 'se adelanta ' + dAngle + '°';
        if (Math.abs(dSpeed) >= 0.5) {
          label += ' · ' + (dSpeed > 0 ? '+' : '') + dSpeed.toFixed(1).replace('.', ',') + ' kn';
        }
      } else if (dSpeed <= -0.5) {
        label = 'aparente ' + dSpeed.toFixed(1).replace('.', ',') + ' kn';
      } else if (dSpeed >= 0.5) {
        label = 'aparente +' + dSpeed.toFixed(1).replace('.', ',') + ' kn';
      } else {
        label = 'casi coincide';
      }
      el.vaneDelta.textContent = label;
      el.vaneDelta.title = 'La veleta marca ' + app.fromAngle.toFixed(1) +
        '° a ' + app.speed + ' kn; el viento real ' + info.windAngle.toFixed(1) +
        '° a ' + info.windSpeed + ' kn.';
    }
  }

  function announceWindShift(result, oldHeading) {
    if (!result || !result.windShift) return;
    const shiftBoat = Object.assign({}, result.boat, { heading: oldHeading });
    const info = E.boatInfo(state.level, shiftBoat);
    renderWindInfo(info, info.apparent);
    const windName = E.COMPASS[result.windShift.to];
    el.windShift.hidden = false;
    el.windShift.textContent = '¡Role de viento! Del ' + windName;
    el.windWidget.classList.remove('flash');
    void el.windWidget.offsetWidth;
    el.windWidget.classList.add('flash');
    setTimeout(() => el.windWidget.classList.remove('flash'), 1000);
    addLog('wind', '¡Role de viento! Ahora sopla del ' + windName + ', ' + result.windSpeed + ' kn.');
    showToast('¡Role de viento! Ahora del ' + windName + ' a ' + result.windSpeed + ' kn.');
  }

  function applyWindForNextTurn() {
    if (!state || state.status !== 'playing' || state.race) return false;
    const nextTurn = state.boat.turn + 1;
    if ((state.windShiftAppliedThrough || 0) >= nextTurn) return false;
    const shift = (state.level.windShifts || []).find((s) => s.turn === nextTurn);
    if (!shift) return false;
    state.windShiftAppliedThrough = nextTurn;
    const newWind = E.normIdx(shift.to);
    const newSpeed = shift.speed == null ? state.boat.windSpeed : shift.speed;
    const changed = newWind !== state.boat.wind || newSpeed !== state.boat.windSpeed;
    state.boat.wind = newWind;
    state.boat.windSpeed = newSpeed;
    if (changed) {
      announceWindShift({ windShift: shift, windSpeed: newSpeed, boat: state.boat },
        state.boat.heading);
    }
    return changed;
  }

  function updateUI() {
    if (!state) return;
    const level = state.level;
    const boat = state.boat;
    const info = E.boatInfo(level, boat);
    const tierName = TIER_LABEL[level.tier] || level.tier;

    el.tier.textContent = 'Nivel ' + level.id + ' · ' + tierName;
    el.levelTitle.textContent = level.name;
    el.missionTitle.textContent = 'Llega a la boya ' + E.coordLabel(level.target.x, level.target.y);
    const briefingText = (level.briefing || '').replace(/^Viento real del [^.]*\.\s*/, '');
    el.missionText.textContent = briefingText || level.briefing;
    el.missionNow.textContent = 'Ahora: viento real del ' + info.windName + ' a ' +
      info.windSpeed + ' kn · sopla hacia el ' + E.COMPASS[(info.wind + 8) % 16];
    el.parBadge.textContent = 'par ' + level.par;
    el.parText.textContent = '★★★ en ' + level.par + ' órdenes o menos · límite ' + level.maxTurns;
    el.progressNote.textContent = 'Nivel ' + level.id + ' de ' + LEVELS.length +
      ' · ' + totalStars() + '/' + (LEVELS.length * 3) + ' estrellas';

    if (state.race) {
      el.tier.textContent = 'REGATA DE ASCENSO · ' + state.race.gate.label.toUpperCase();
      el.levelTitle.textContent = state.race.gate.title;
      el.missionTitle.textContent = 'Llega antes que el rival a la boya ' +
        E.coordLabel(level.target.x, level.target.y);
      el.missionText.textContent = level.briefing;
      el.parBadge.textContent = 'duelo';
      const obstacles = (level.islands && level.islands.length)
        ? level.islands.length + ' islas · '
        : '';
      el.parText.textContent = 'Tú vs. J/80 rival · ' + obstacles + 'sin estrellas · límite ' + level.maxTurns;
      el.progressNote.textContent = 'Regata de ascenso · ' + state.race.gate.label;
    }
    updateRaceUI();
    updateMobUI();

    el.coord.textContent = info.coord;
    el.heading.textContent = info.headingName + ' · ' + Math.round(info.headingAngle) + '°';
    el.pos.textContent = posText(info);
    el.turn.textContent = boat.turn + ' / ' + level.maxTurns;
    el.target.textContent = E.coordLabel(level.target.x, level.target.y);
    el.trueNow.textContent = info.windName + ' · ' + info.windSpeed + ' kn';

    el.mainState.textContent = !info.mainUp ? 'Arriada' : (info.trim === 'larga' ? 'Larga' : 'Cazada');
    el.mainState.classList.toggle('on', info.mainUp && info.trim === 'larga');
    el.jibState.textContent = !info.jibUp ? 'Arriado' : (info.jib === 'largado' ? 'Largado' : 'Cazado');
    el.spiState.textContent = info.spi ? 'Izado' : 'Arriado';
    el.spiState.classList.toggle('on', info.spi);
    el.speedState.textContent = info.bsp.toFixed(1).replace('.', ',') + ' kn';
    if (!state.animating) {
      el.spi.checked = info.spi;
      el.spiFieldText.textContent = info.spi ? 'Izado' : 'Arriado';
    }
    updateRigUI();

    const app = info.apparent;
    renderWindInfo(info, app);

    const shift = nextShift();
    if (shift) {
      el.windShift.hidden = false;
      el.windShift.textContent = 'Role en orden ' + shift.turn + ' → del ' + E.COMPASS[shift.to];
    } else {
      el.windShift.hidden = true;
      el.windShift.textContent = '';
    }

    const isPlaying = state.status === 'playing' && !state.animating;
    el.go.disabled = !isPlaying;
    el.hint.disabled = !isPlaying || hintBusy;
    el.restart.disabled = state.animating;
    if (state.animating) el.restart.textContent = 'Reiniciar';
    else if (state.status === 'won' && level.id < LEVELS.length) el.restart.textContent = 'Siguiente nivel';
    else if (state.status === 'won') el.restart.textContent = 'Repetir';
    else if (state.status === 'lost') el.restart.textContent = 'Reintentar';
    else el.restart.textContent = 'Reiniciar';

    el.tutorial.hidden = !(level.id === 1 && !progress.tutorialSeen && state.status === 'playing' && boat.turn === 0);
    el.go.querySelector('span').textContent = state.animating
      ? 'Navegando…'
      : state.status === 'won'
        ? '¡Boya alcanzada!'
        : state.status === 'lost'
          ? 'Singladura terminada'
          : 'Ejecutar orden';
    updateChaseUI();
    updateTimerUI();
  }

  function readOrder() {
    return {
      maniobra: el.maniobra.value,
      rumbo: el.rumbo.value,
      ajuste: el.ajuste.value,
      vela: el.vela.value,
      foque: el.foque.value,
      spi: el.spi.checked
    };
  }

  function setOrder(order) {
    if (!order) return;
    el.maniobra.value = order.maniobra || 'ninguna';
    el.rumbo.value = order.rumbo || 'mantener';
    el.ajuste.value = order.ajuste || 'mantener';
    el.vela.value = order.vela || 'mantener';
    el.foque.value = order.foque || 'mantener';
    el.spi.checked = !!order.spi;
    el.spiFieldText.textContent = el.spi.checked ? 'Izado' : 'Arriado';
    if (el.spi.checked && state && state.boat) {
      state.boat.spi = true;
      state.boat.jibUp = false;
      state.boat.trim = 'cazada';
      el.vela.value = 'cazar';
    }
  }

  function computePreview() {
    if (!state || state.status !== 'playing') return null;
    const level = state.level;
    const boat = state.boat;
    const turn = boat.turn + 1;
    let wind = boat.wind;
    let windSpeed = boat.windSpeed;
    let shift = null;
    const shiftApplied = state.windShiftAppliedThrough || 0;
    for (const s of level.windShifts || []) {
      if (s.turn === turn && s.turn > shiftApplied) {
        wind = s.to;
        if (s.speed != null) windSpeed = s.speed;
        shift = s;
      }
    }
    const order = readOrder();
    const res = E.resolveOrder(level,
      Object.assign({}, boat, { wind: wind, windSpeed: windSpeed }), order);
    const swimmerActive = E.swimmersOf(level).length > 0 &&
      !(state.chase && state.chase.active);
    const nextSwimmers = swimmerActive ? E.swimmersAt(level, turn) : [];
    const swimmerDanger = nextSwimmers.find((swimmer) =>
      swimmer.cell && E.sameCell(res.state, swimmer.cell));
    return {
      res: res,
      wind: wind,
      windSpeed: windSpeed,
      shift: shift,
      order: order,
      swimmerDanger: !!swimmerDanger,
      swimmerCell: swimmerDanger ? swimmerDanger.cell : null,
      mobActive: !!(state.mob && state.mob.active),
      mobCell: state.mob ? state.mob.cell : null,
      lastOrder: turn >= level.maxTurns
    };
  }

  function updatePreview() {
    if (state && state.status === 'playing' && state.boat) {
      if (!state.boat.mainUp) {
        preview = null;
        el.preview.className = 'preview warn';
        el.previewIcon.textContent = '⛵';
        el.previewText.innerHTML = '<b>Aparejo arriado.</b> Pulsa <b>Mayor</b> para izar la vela principal; después, <b>Foque</b> o <b>Spi</b> para darle empuje.';
        return;
      }
      if (!state.boat.jibUp && !state.boat.spi && !el.spi.checked) {
        preview = null;
        el.preview.className = 'preview warn';
        el.previewIcon.textContent = '⛵';
        el.previewText.innerHTML = '<b>Falta el foque.</b> Iza el <b>Foque</b> o prepara el <b>Spi</b> (con el foque arriado) para navegar.';
        return;
      }
      if (el.spi.checked && state.boat.jibUp) {
        preview = null;
        el.preview.className = 'preview bad';
        el.previewIcon.textContent = '×';
        el.previewText.innerHTML = '<b>Antes de izar el spi, arria el foque.</b> La mayor se queda izada y cazada.';
        return;
      }
    }
    preview = computePreview();
    el.preview.className = 'preview';
    if (!preview) {
      if (state.status === 'won') {
        el.preview.classList.add('good');
        el.previewIcon.textContent = '★';
        el.previewText.innerHTML = '<b>¡Boya alcanzada!</b> Consulta las estrellas y pulsa ' +
          (state.level.id < LEVELS.length ? '«Siguiente nivel»' : '«Repetir»') + ' para continuar.';
      } else if (state.status === 'lost') {
        el.preview.classList.add('bad');
        el.previewIcon.textContent = '×';
        el.previewText.innerHTML = '<b>Singladura terminada.</b> Pulsa «Reintentar» para probar otra ruta.';
      } else {
        el.previewIcon.textContent = '·';
        el.previewText.textContent = 'La singladura ha terminado.';
      }
      return;
    }
    const res = preview.res;
    const info = res.after;
    const shiftNote = preview.shift
      ? ' El viento rolará al ' + E.COMPASS[preview.wind] + ' a ' + preview.windSpeed +
        ' kn antes de esta orden.'
      : '';
    const danger = preview.swimmerDanger;
    const dangerText = danger && preview.swimmerCell
      ? ' ¡Cuidado: uno de los nadadores estará en ' + E.coordLabel(preview.swimmerCell.x, preview.swimmerCell.y) + '!'
      : '';
    const winning = E.sameCell(res.state, state.level.target);

    if (res.reason === 'popa') {
      el.preview.classList.add('bad');
      el.previewIcon.textContent = '!';
      const first = res.messages.find((m) => m.type === 'warn' || m.type === 'bad');
      el.previewText.innerHTML = '<b>Popa cerrada:</b> ' +
        (first ? first.text.replace(/^Popa cerrada:\s*/i, '') : 'no se navega así.') +
        ' La orden no mueve el barco; orza hacia la aleta.';
      return;
    }

    if (!res.ok) {
      el.preview.classList.add('bad');
      el.previewIcon.textContent = '×';
      const first = res.messages.find((m) => m.type === 'bad');
      el.previewText.textContent = (first ? first.text : 'Orden imposible.') +
        ' La orden consume el turno.' + dangerText;
      return;
    }

    if (res.stalled) {
      el.preview.classList.add('bad');
      el.previewIcon.textContent = '!';
      el.previewText.innerHTML = '<b>Proa al viento:</b> el barco quedará en facha y no avanzará.' +
        ' Ordena <b>arribar</b>.' + dangerText + shiftNote;
      return;
    }

    const hasBlock = !!res.blocked;
    const islandHit = res.blocked === 'isla';
    const slow = res.speed < 1;
    el.preview.classList.add(danger || islandHit ? 'bad' : (hasBlock || slow ? 'warn' : 'good'));
    el.previewIcon.textContent = danger ? '!' : (islandHit ? '×' : (hasBlock ? '⚠' : '↗'));

    const bits = [];
    bits.push('<b>' + info.headingName + '</b> (' + Math.round(info.headingAngle) + '°) · ' +
      posText(info) + ' · mayor <b>' + (info.trim === 'larga' ? 'larga' : 'cazada') +
      '</b>, foque <b>' + (!info.jibUp ? 'arriado' : (info.jib === 'largado' ? 'largado' : 'cazado')) +
      '</b>, spi <b>' + (info.spi ? 'izado' : 'arriado') + '</b>.');
    bits.push('La veleta marcará <b>' + info.apparent.fromName + '</b> a ' +
      info.apparent.speed.toFixed(1).replace('.', ',') + ' kn y sugerirá <b>' +
      info.apparent.pos.label + '</b>; el real es <b>' + info.windName + '</b> a ' +
      info.windSpeed + ' kn.');
    if (hasBlock) {
      bits.push(res.blocked === 'isla'
        ? 'Hay una <b>isla</b> en la casilla a la que llegarías: <b>encallarás y perderás</b> la singladura.'
        : 'El <b>borde del tablero</b> corta el rumbo: el barco se detendrá.');
    } else {
      const dist = res.moved === 1.5
        ? '1,5 casillas (spi lleno)'
        : (res.moved === 1 ? '1 casilla' : 'media casilla (velas mal trimadas o sin spi)');
      bits.push('Avance previsto: <b>' + dist + '</b> al ' + info.headingName + '.');
      const dest = E.coordLabel(res.state.x, res.state.y);
      if (winning) {
        bits.push('¡Llegarás a la <b>boya</b>!');
      } else {
        bits.push('Quedarás en <b>' + dest + '</b>.');
      }
    }
    if (danger && preview.swimmerCell) {
      bits.push('<b>¡Cuidado!</b> Uno de los nadadores estará en <b>' +
        E.coordLabel(preview.swimmerCell.x, preview.swimmerCell.y) +
        '</b>: si ejecutas, empezará la persecución y tendrás <b>35 s</b> para llegar a la boya.');
    }
    if (preview.mobActive && preview.mobCell) {
      bits.push('<b>¡José Güicho está en el agua!</b> Vuelve a <b>' +
        E.coordLabel(preview.mobCell.x, preview.mobCell.y) +
        '</b> para rescatarlo; si no, la boya sigue contando.');
      if (E.sameCell(res.state, preview.mobCell)) {
        bits.push('<b>¡Llegarás a José Güicho y lo rescatarás!</b>');
      }
    }
    if (preview.lastOrder && !winning && !(state.chase && state.chase.active)) {
      bits.push('<b>Última orden:</b> si no llegas ahora, se acaba el tiempo.');
    }
    if (shiftNote) bits.push(shiftNote.trim());
    el.previewText.innerHTML = bits.join(' ');
  }

  /* ------------------------------- estados ----------------------------- */

  function startLevel(id, opts = {}) {
    if (!Number.isFinite(id)) return;
    const idx = clamp(Math.round(id), 1, LEVELS.length);
    const raceGate = RACE_GATES[idx];
    if (raceGate && !progress.free && !progress.races[raceGate.key] && !opts.cheat) {
      startRace(raceGate);
      return;
    }
    const rawLevel = LEVELS[idx - 1];
    let level = rawLevel;
    let mob = null;
    const mobEntry = (progress.mobLevels || []).find((m) => m.levelId === rawLevel.id);
    if (mobEntry) {
      level = Object.assign({}, rawLevel, {
        maxTurns: rawLevel.maxTurns + 6,
        par: rawLevel.par + 3
      });
      mob = {
        levelId: rawLevel.id,
        atTurn: mobEntry.turn || 2,
        spawned: false,
        active: false,
        rescued: false,
        cell: null,
        name: 'José Güicho',
        death: MOB_DEATHS[Math.floor(Math.random() * MOB_DEATHS.length)]
      };
    }
    state = {
      level: level,
      boat: E.createBoat(level),
      trail: [{ x: level.start.x, y: level.start.y }],
      log: [],
      status: 'playing',
      animating: false,
      hints: 0,
      chase: null,
      escaped: false,
      timer: null,
      race: null,
      mob: mob,
      dolphin: DOLPHIN_LEVELS[Number(level.id)]
        ? { atTurn: DOLPHIN_LEVELS[Number(level.id)], started: false, done: false }
        : null,
      windShiftAppliedThrough: 0
    };
    hoistWorkingSails(state.boat);
    anim = null;
    preview = null;
    if (winTimer) { clearTimeout(winTimer); winTimer = null; }
    if (progress.timers[level.id]) startTimer();
    setOrder({ maniobra: 'ninguna', rumbo: 'mantener', ajuste: 'mantener', vela: 'mantener', foque: 'mantener', spi: false });
    addLog('info', level.briefing);
    addLog('info', 'Viento real del ' + E.COMPASS[level.windFrom] + ' a ' + level.windSpeed +
      ' kn. Boya en ' + E.coordLabel(level.target.x, level.target.y) + '.');
    addLog('wind', 'La veleta marca el viento aparente: se adelanta cuando el barco navega. El rumbo se mide con el viento real.');
    if (level.windShifts && level.windShifts.length) {
      const parts = level.windShifts
        .slice()
        .sort((a, b) => a.turn - b.turn)
        .map((s) => 'orden ' + s.turn + ' → del ' + E.COMPASS[s.to]);
      addLog('wind', 'Parte meteorológico: ' + parts.join('; ') + '.');
    }
    const swimmerCount = E.swimmersOf(level).length;
    if (swimmerCount === 1) {
      addLog('warn', 'Un nadador patrulla cerca de la ruta. Se mueve al final de cada orden; si lo tocas, la policía te perseguirá 35 segundos.');
    } else if (swimmerCount > 1) {
      addLog('warn', 'Hay ' + swimmerCount + ' nadadores patrullando. Se mueven al final de cada orden; si tocas a uno, la policía te perseguirá 35 segundos.');
    }
    applyWindForNextTurn();
    progress.lastLevel = idx;
    saveProgress();
    view.dirty = true;
    updateUI();
    updatePreview();
    closeDialog(el.modalResult);
    closeDialog(el.modalMap);
    closeDialog(el.modalHelp);
    closeDialog(el.modalJ80);
    closeDialog(el.modalTiller);
    closeDialog(el.modalSchool);
    closeDialog(el.modalTheory);
    closeDialog(el.modalKnots);
    el.log.scrollTop = el.log.scrollHeight;

    if (level.id === 2 && !progress.tillerSeen && !opts.cheat) {
      openTiller();
    }
  }

  /* ------------------------------- ejecutar ---------------------------- */

  function orderLabel(order) {
    return E.orderLabel(order);
  }

  function playOrder(ev) {
    if (ev) ev.preventDefault();
    if (!state || state.status !== 'playing' || state.animating) return;
    if (document.querySelector('dialog[open]')) return;

    if (!state.boat.mainUp) {
      showToast('La vela mayor está arriada: ízala antes de ejecutar.');
      return;
    }
    if (!state.boat.jibUp && !state.boat.spi && !el.spi.checked) {
      showToast('Iza el foque (o el spi) antes de ejecutar.');
      return;
    }
    if (el.spi.checked && state.boat.jibUp) {
      showToast('Arria el foque antes de izar el spi.');
      return;
    }
    const plannedTrim = el.vela.value === 'cazar'
      ? 'cazada'
      : (el.vela.value === 'largar' ? 'larga' : state.boat.trim);
    if (el.spi.checked && plannedTrim !== 'cazada') {
      showToast('Con spi, la mayor debe ir cazada. Elige Cazar en Vela mayor.');
      return;
    }

    const order = readOrder();
    const inChase = !!(state.chase && state.chase.active);
    const engineLevel = inChase
      ? Object.assign({}, state.level, { swimmer: null, swimmers: [] })
      : state.level;
    const result = E.applyTurn(engineLevel, state.boat, order);

    // En el móvil, lleva la vista al tablero para ver la maniobra.
    if (window.matchMedia('(max-width: 720px)').matches) {
      const tablero = document.querySelector('.chart-card');
      if (tablero) tablero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const oldBoat = state.boat;
    if (state.race) {
      state.race.lastFrom = { x: oldBoat.x, y: oldBoat.y };
    }
    const oldSwimmers = !inChase ? E.swimmersAt(state.level, oldBoat.turn) : [];
    const newSwimmers = !inChase
      ? (result.swimmers || E.swimmersAt(state.level, result.turn))
      : [];
    const moved = Math.hypot(result.boat.x - oldBoat.x, result.boat.y - oldBoat.y) > 0.001;
    const swimMoved = oldSwimmers.some((swimmer, i) => {
      const next = newSwimmers[i];
      return next && swimmer.cell &&
        (swimmer.cell.x !== next.cell.x || swimmer.cell.y !== next.cell.y);
    });
    const swimPairs = oldSwimmers.map((swimmer, i) => ({
      from: swimmer.cell || swimmer.from,
      to: (newSwimmers[i] && newSwimmers[i].cell) || swimmer.cell || swimmer.from
    }));

    state.animating = true;
    addLog('order', 'Orden: ' + orderLabel(order));
    progress.tutorialSeen = true;
    saveProgress();
    updateUI();

    anim = {
      started: performance.now(),
      duration: REDUCED ? 1 : (moved ? 430 : 300) + (swimMoved ? 90 : 0),
      from: { x: oldBoat.x, y: oldBoat.y, heading: oldBoat.heading },
      to: { x: result.boat.x, y: result.boat.y, heading: result.boat.heading },
      swims: swimPairs,
      result: result
    };
    el.preview.className = 'preview';
    el.previewIcon.textContent = '…';
    el.previewText.textContent = 'Ejecutando la orden…';
  }

  function finishAnimation() {
    if (!anim) return;
    const result = anim.result;
    const from = anim.from;
    anim = null;
    state.boat = result.boat;
    state.trail.push({ x: result.boat.x, y: result.boat.y });
    if (state.trail.length > 60) state.trail.shift();
    for (const m of result.messages) {
      if (result.windShift && m.type === 'wind' && m.text.indexOf('Role de viento') >= 0) continue;
      addLog(m.type, m.text);
    }
    state.animating = false;

    if (state.race) {
      finishRaceTurn(result);
      updateUI();
      updatePreview();
      return;
    }

    const mob = state.mob;
    const movedThisTurn = from &&
      Math.hypot(state.boat.x - from.x, state.boat.y - from.y) > 0.001;
    if (mob && !mob.spawned && movedThisTurn && state.boat.turn >= mob.atTurn &&
        result.outcome !== 'win') {
      const mobCell = { x: Math.round(from.x), y: Math.round(from.y) };
      if (!E.sameCell(state.boat, mobCell)) {
        mob.spawned = true;
        mob.active = true;
        mob.cell = mobCell;
        addLog('warn', '¡José Güicho al agua! Vuelve a ' +
          E.coordLabel(mob.cell.x, mob.cell.y) + ' para rescatarlo.');
        showToast('¡José Güicho al agua! Rescátalo en ' + E.coordLabel(mob.cell.x, mob.cell.y) + '.');
        updateMobUI();
      }
    }
    if (mob && mob.active && mob.cell && E.sameCell(state.boat, mob.cell)) {
      mob.active = false;
      mob.rescued = true;
      addLog('good', '¡Rescate completado! José Güicho está a salvo.');
      showToast('¡José Güicho a salvo! Ahora llega a la boya.');
      updateMobUI();
    }
    if (!state.race && result.outcome !== 'win' && result.outcome !== 'isla' &&
        (state.boat.turn < state.level.maxTurns || result.outcome === 'nadador' ||
         (state.chase && state.chase.active))) {
      applyWindForNextTurn();
    }

    if (result.outcome === 'win') {
      if (state.chase && state.chase.active) {
        state.escaped = true;
        stopChase();
      }
      state.status = 'won';
      handleWin(result);
    } else if (result.outcome === 'isla') {
      stopChase();
      state.status = 'lost';
      showResult({ win: false, reason: 'isla', result: result });
    } else if (result.outcome === 'nadador') {
      startChase(result);
    } else if (state.boat.turn >= state.level.maxTurns &&
               !(state.chase && state.chase.active)) {
      state.status = 'lost';
      addLog('lose', 'Se agotaron las órdenes: la boya sigue esperando. Reinicia la singladura.');
      showResult({ win: false, reason: 'limite', result: result });
    }

    updateUI();
    updatePreview();
  }

  function handleWin(result) {
    const level = state.level;
    const turns = state.boat.turn;
    const stars = E.levelStars(turns, level.par, level.maxTurns);
    const prev = Number(progress.stars[level.id]) || 0;
    if (stars > prev) progress.stars[level.id] = stars;
    const prevBest = Number(progress.best[level.id]) || Infinity;
    if (turns < prevBest) progress.best[level.id] = turns;
    progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, level.id + 1));
    saveProgress();
    updateUI();
    winTimer = setTimeout(() => {
      winTimer = null;
      showResult({ win: true, stars: stars, turns: turns, result: result });
    }, REDUCED ? 80 : 620);
  }

  /* ------------------------------- modales ----------------------------- */

  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
  }

  function showResult(payload) {
    const level = state.level;
    const win = payload.win;
    const stars = payload.stars || 0;
    const next = level.id < LEVELS.length ? LEVELS[level.id] : null;
    let kicker = win ? 'Singladura completada' : 'Singladura fallida';
    let title = win ? '¡Boya alcanzada!' : 'Vuelve a intentarlo';
    let text = '';
    let starHtml = '';
    let mobHtml = '';

    if (win) {
      starHtml = '<div class="result-stars" aria-label="' + stars + ' de 3 estrellas">' +
        [0, 1, 2].map((i) => '<span class="' + (i < stars ? '' : 'off') + '">★</span>').join('') +
        '</div>';
      if (state.mob && state.mob.spawned) {
        mobHtml = state.mob.rescued
          ? '<div class="result-mob good">Has rescatado a José Güicho. Está a salvo.</div>'
          : '<div class="result-mob bad">' + state.mob.death +
            ' La singladura se ha completado igualmente.</div>';
      }
      if (state.escaped) {
        kicker = 'Persecución superada';
        title = '¡Escapaste!';
        text = 'Llegaste a la boya en <b>' + payload.turns + '</b> órdenes y despistaste a la policía. ' +
          'La par era <b>' + level.par + '</b>. ' +
          (stars === 3 ? '¡Ruta perfecta incluso con la policía detrás!' : 'Puedes repetir el nivel para afinar la maniobra.');
      } else {
        text = 'Llegaste en <b>' + payload.turns + '</b> órdenes. La par es <b>' + level.par + '</b>. ' +
          (stars === 3 ? '¡Ruta perfecta, patrón!' : 'Puedes repetir el nivel para afinar la maniobra.');
      }
      if (next) {
        text += ' Se ha desbloqueado el nivel ' + next.id + ': ' + next.name + '.';
      } else {
        text += ' Has completado las 45 singladuras. ¡Enhorabuena!';
      }
    } else if (payload.reason === 'isla') {
      kicker = 'Naufragio';
      title = '¡Has encallado!';
      text = 'El barco ha chocado contra una isla. La singladura se cancela: pulsa <b>Reintentar</b> para empezar el nivel desde el principio.';
    } else if (payload.reason === 'policia') {
      kicker = 'Persecución';
      title = 'Te ha alcanzado la policía';
      text = 'Se agotaron los <b>35 segundos</b> de escape antes de llegar a la boya. Reintenta y busca un rumbo más directo.';
    } else if (payload.reason === 'tiempo') {
      kicker = 'Cronómetro';
      title = 'Se acabó el tiempo';
      text = 'El cronómetro llegó a cero antes de alcanzar la boya. Reintenta con el tiempo justo o desactívalo para practicar sin presión.';
    } else if (payload.reason === 'nadador') {
      kicker = 'Obstáculo';
      title = '¡Nadador a la vista!';
      text = 'El barco ha tocado al nadador. La policía te persigue: llega a la boya antes de que te alcance.';
    } else {
      kicker = 'Sin órdenes';
      title = 'Se acabó el tiempo';
      text = 'Has agotado las ' + level.maxTurns + ' órdenes sin alcanzar la boya. Prueba otra ruta: la pista te propone una orden válida.';
    }

    const nextBtn = win && next
      ? '<button class="btn primary" data-act="next">Siguiente nivel</button>'
      : '';
    const mapBtn = '<button class="btn secondary" data-act="map">Mapa</button>';
    const retryBtn = '<button class="btn ' + (win ? 'secondary' : 'primary') + '" data-act="retry">' +
      (win ? 'Repetir' : 'Reintentar') + '</button>';
    const theoryHtml = win ? resultTheoryBlock(level.id) : '';

    el.resultBody.innerHTML =
      '<p class="result-kicker">' + kicker + '</p>' +
      starHtml +
      '<h2 class="result-title">' + title + '</h2>' +
      '<p class="result-text">' + text + '</p>' +
      mobHtml +
      theoryHtml +
      '<div class="result-actions">' +
      (win ? nextBtn : '') + retryBtn + mapBtn +
      '</div>';

    openDialog(el.modalResult);
  }

  function renderMap() {
    el.mapBody.innerHTML = '';
    el.freeMode.checked = !!progress.free;
    for (const tier of TIER_ORDER) {
      const list = LEVELS.filter((l) => l.tier === tier);
      if (!list.length) continue;
      const section = document.createElement('section');
      section.className = 'map-tier';
      const h = document.createElement('h3');
      h.textContent = TIER_LABEL[tier];
      const span = document.createElement('span');
      span.textContent = list[0].id + '–' + list[list.length - 1].id;
      h.appendChild(span);
      section.appendChild(h);
      const grid = document.createElement('div');
      grid.className = 'map-grid';
      for (const level of list) {
        const unlocked = isUnlocked(level.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'level-btn' +
          (state && state.level.id === level.id ? ' current' : '') +
          (progress.stars[level.id] ? ' done' : '');
        btn.disabled = !unlocked;
        btn.dataset.id = String(level.id);
        const num = document.createElement('span');
        num.className = 'num';
        num.textContent = unlocked ? 'NIVEL ' + level.id : 'BLOQUEADO';
        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = unlocked ? level.name : 'Completa el anterior';
        const stars = document.createElement('span');
        stars.className = 'stars';
        const st = Number(progress.stars[level.id]) || 0;
        stars.textContent = unlocked ? ('★'.repeat(st) + '☆'.repeat(3 - st)) : '· · ·';
        btn.append(num, name, stars);
        const raceGate = RACE_GATES[level.id];
        if (raceGate && !progress.free && !progress.races[raceGate.key]) {
          btn.classList.add('race-pending');
          const tag = document.createElement('span');
          tag.className = 'race-tag';
          tag.textContent = 'VS';
          btn.appendChild(tag);
        }
        const mobEntry = (progress.mobLevels || []).find((m) => m.levelId === level.id);
        if (mobEntry) {
          btn.classList.add('mob-pending');
          btn.title = 'Nivel con MOB: José Güicho puede caer al agua.';
          const tag = document.createElement('span');
          tag.className = 'mob-tag';
          tag.textContent = 'MOB';
          btn.appendChild(tag);
        }
        btn.addEventListener('click', () => {
          closeDialog(el.modalMap);
          startLevel(level.id);
        });
        grid.appendChild(btn);
      }
      section.appendChild(grid);
      el.mapBody.appendChild(section);
      const nextGate = RACE_GATES[list[list.length - 1].id + 1];
      if (nextGate) appendRaceCard(nextGate);
    }
  }

  function appendRaceCard(gate) {
    const won = !!progress.races[gate.key];
    const available = progress.free || isUnlocked(gate.next) || won;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'race-card' + (won ? ' won' : '') + (!available ? ' locked' : '');
    card.disabled = !available;
    card.dataset.race = gate.key;

    const vs = document.createElement('span');
    vs.className = 'race-card-vs';
    vs.textContent = 'VS';

    const copy = document.createElement('span');
    copy.className = 'race-card-copy';
    const kicker = document.createElement('span');
    kicker.className = 'race-card-kicker';
    kicker.textContent = 'Regata de ascenso';
    const title = document.createElement('strong');
    title.textContent = gate.label;
    const desc = document.createElement('span');
    desc.className = 'race-card-desc';
    const obstacles = (gate.islands && gate.islands.length)
      ? gate.islands.length + ' islas · '
      : 'sin islas · ';
    desc.textContent = 'Duelo contra el J/80 rival · ' + obstacles +
      'desbloquea el nivel ' + gate.next;
    copy.append(kicker, title, desc);

    const status = document.createElement('span');
    status.className = 'race-card-status';
    if (won) status.textContent = 'Superada · repetir';
    else if (progress.free) status.textContent = 'Modo libre · jugar';
    else if (available) status.textContent = 'Pendiente · jugar';
    else status.textContent = 'Completa el nivel ' + (gate.next - 1);

    card.append(vs, copy, status);
    if (available) {
      card.addEventListener('click', () => {
        closeDialog(el.modalMap);
        startRace(gate);
      });
    }
    el.mapBody.appendChild(card);
  }

  /* ------------------------------- pistas ------------------------------ */

  function recipeHint(level, boat) {
    if (!level.recipe || !level.recipe.length || boat.turn >= level.recipe.length) return null;
    let sim = E.createBoat(level);
    for (let i = 0; i < boat.turn; i++) {
      const out = E.applyTurn(level, sim, level.recipe[i]);
      if (out.outcome !== 'playing' && i < boat.turn - 1) return null;
      sim = out.boat;
    }
    if (sim.turn !== boat.turn) return null;
    if (Math.abs(sim.x - boat.x) > 1e-6 || Math.abs(sim.y - boat.y) > 1e-6) return null;
    if (sim.heading !== boat.heading || sim.trim !== boat.trim) return null;
    if (sim.jib !== boat.jib || !!sim.spi !== !!boat.spi) return null;
    if (sim.tack !== boat.tack || sim.wind !== boat.wind) return null;
    if (sim.windSpeed !== boat.windSpeed) return null;
    return level.recipe[boat.turn] || null;
  }

  function giveHint() {
    if (!state || state.status !== 'playing' || state.animating || hintBusy) return;
    hintBusy = true;
    el.hint.disabled = true;
    el.hint.textContent = 'Pensando…';
    setTimeout(() => {
      try {
        const mobPending = !!(state.mob && state.mob.active && state.mob.cell);
        const hintLevel = mobPending
          ? Object.assign({}, state.level, { target: state.mob.cell, recipe: [] })
          : state.level;
        const direct = mobPending ? null : recipeHint(state.level, state.boat);
        const hint = direct ? { order: direct } : E.suggestOrder(hintLevel, state.boat);
        if (hint && hint.order) {
          setOrder(hint.order);
          updatePreview();
          showToast(mobPending
            ? 'Pista de rescate: vuelve a la persona antes de buscar la boya.'
            : (direct
              ? 'Pista del plan de navegación: revisa la orden y el resultado previsto.'
              : 'Pista aplicada: revisa la orden y el resultado previsto.'));
          state.hints += 1;
        } else {
          showToast('No encuentro una jugada segura desde aquí. Prueba a reiniciar la singladura.');
        }
      } catch (err) {
        showToast('No se pudo calcular la pista.');
      } finally {
        hintBusy = false;
        el.hint.textContent = 'Pista';
        updateUI();
      }
    }, 30);
  }

  /* --------------------------- canvas: tamaño -------------------------- */

  function layout() {
    if (!state) return;
    const rect = el.wrap.getBoundingClientRect();
    const cw = Math.max(1, Math.floor(rect.width));
    const ch = Math.max(1, Math.floor(rect.height));
    if (cw === view.cw && ch === view.ch && !view.dirty) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
    }
    view.cw = cw;
    view.ch = ch;
    view.dpr = dpr;
    view.padL = cw < 520 ? 24 : 31;
    view.padB = cw < 520 ? 22 : 28;
    view.padT = 12;
    view.padR = 14;
    const availW = Math.max(10, cw - view.padL - view.padR);
    const availH = Math.max(10, ch - view.padT - view.padB);
    const board = state.level.board;
    view.cell = Math.min(availW / board.w, availH / board.h);
    view.bw = view.cell * board.w;
    view.bh = view.cell * board.h;
    view.ox = view.padL + (availW - view.bw) / 2;
    view.oy = view.padT + (availH - view.bh) / 2;
    view.dirty = false;
  }

  function screen(x, y) {
    return {
      x: view.ox + (x + 0.5) * view.cell,
      y: view.oy + (state.level.board.h - y - 0.5) * view.cell
    };
  }

  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  /* ---------------------------- canvas: dibujo ------------------------- */

  function drawWater(t) {
    const board = state.level.board;
    ctx.save();
    roundRectPath(view.ox, view.oy, view.bw, view.bh, 10);
    ctx.clip();

    const g = ctx.createLinearGradient(view.ox, view.oy, view.ox + view.bw, view.oy + view.bh);
    g.addColorStop(0, '#12627f');
    g.addColorStop(0.48, '#0d4d6a');
    g.addColorStop(1, '#08384f');
    ctx.fillStyle = g;
    ctx.fillRect(view.ox, view.oy, view.bw, view.bh);

    const glow = ctx.createRadialGradient(
      view.ox + view.bw * 0.52, view.oy + view.bh * 0.38, 4,
      view.ox + view.bw * 0.52, view.oy + view.bh * 0.38, Math.max(view.bw, view.bh) * 0.7
    );
    glow.addColorStop(0, 'rgba(86, 181, 224, 0.23)');
    glow.addColorStop(0.6, 'rgba(32, 116, 155, 0.08)');
    glow.addColorStop(1, 'rgba(0, 12, 24, 0.2)');
    ctx.fillStyle = glow;
    ctx.fillRect(view.ox, view.oy, view.bw, view.bh);

    // tablero de casillas
    for (let y = 0; y < board.h; y++) {
      for (let x = 0; x < board.w; x++) {
        if ((x + y) % 2 === 0) continue;
        ctx.fillStyle = 'rgba(200, 235, 255, 0.022)';
        ctx.fillRect(view.ox + x * view.cell, view.oy + (board.h - 1 - y) * view.cell,
          view.cell, view.cell);
      }
    }

    // ondas de agua
    ctx.lineWidth = 1.15;
    const waveCount = Math.max(10, Math.round(view.bh / 38));
    for (let i = 0; i < waveCount; i++) {
      const baseY = view.oy + ((i * 37 + t * 5.5) % (view.bh + 40)) - 20;
      ctx.beginPath();
      for (let x = -12; x <= view.bw + 12; x += 14) {
        const yy = baseY + Math.sin(x * 0.035 + t * 0.8 + i * 1.7) * 3.2;
        if (x === -12) ctx.moveTo(view.ox + x, yy);
        else ctx.lineTo(view.ox + x, yy);
      }
      ctx.strokeStyle = 'rgba(150, 219, 247, 0.09)';
      ctx.stroke();
    }

    // textura de viento: dos capas para que se note el flujo
    const windBoat = anim ? anim.result.boat : state.boat;
    const down = (E.angleOf(windBoat.wind) + 180) * Math.PI / 180;
    const wx = Math.sin(down);
    const wy = -Math.cos(down);
    const spacing = Math.max(56, view.cell * 2.7);
    const drift = (t * 10) % 30;
    for (let gy = view.oy + spacing * 0.45; gy < view.oy + view.bh; gy += spacing) {
      for (let gx = view.ox + spacing * 0.4; gx < view.ox + view.bw; gx += spacing) {
        const px = gx + wx * drift;
        const py = gy + wy * drift;
        const half = Math.min(18, view.cell * 0.62);
        // estela ancha, muy tenue
        ctx.beginPath();
        ctx.moveTo(px - wx * half * 1.15, py - wy * half * 1.15);
        ctx.quadraticCurveTo(px - wy * 4, py + wx * 4, px + wx * half, py + wy * half);
        ctx.strokeStyle = 'rgba(125, 205, 240, 0.055)';
        ctx.lineWidth = 3;
        ctx.stroke();
        // línea nítida con punta de flecha
        ctx.beginPath();
        ctx.moveTo(px - wx * half, py - wy * half);
        ctx.quadraticCurveTo(px - wy * 2.5, py + wx * 2.5, px + wx * half, py + wy * half);
        ctx.strokeStyle = 'rgba(196, 235, 253, 0.14)';
        ctx.lineWidth = 1.15;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px + wx * half, py + wy * half);
        ctx.lineTo(px + wx * half - wx * 5 - wy * 3.6, py + wy * half - wy * 5 + wx * 3.6);
        ctx.strokeStyle = 'rgba(196, 235, 253, 0.16)';
        ctx.stroke();
      }
    }

    // rejilla
    ctx.strokeStyle = 'rgba(225, 242, 252, 0.15)';
    ctx.lineWidth = 1;
    for (let x = 1; x < board.w; x++) {
      const px = view.ox + x * view.cell;
      ctx.beginPath();
      ctx.moveTo(px, view.oy);
      ctx.lineTo(px, view.oy + view.bh);
      ctx.stroke();
    }
    for (let y = 1; y < board.h; y++) {
      const py = view.oy + y * view.cell;
      ctx.beginPath();
      ctx.moveTo(view.ox, py);
      ctx.lineTo(view.ox + view.bw, py);
      ctx.stroke();
    }

    // sombra interior
    const edge = ctx.createRadialGradient(
      view.ox + view.bw / 2, view.oy + view.bh / 2, Math.min(view.bw, view.bh) * 0.2,
      view.ox + view.bw / 2, view.oy + view.bh / 2, Math.max(view.bw, view.bh) * 0.72
    );
    edge.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edge.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
    ctx.fillStyle = edge;
    ctx.fillRect(view.ox, view.oy, view.bw, view.bh);

    ctx.restore();
    ctx.strokeStyle = 'rgba(228, 199, 124, 0.38)';
    ctx.lineWidth = 1.2;
    roundRectPath(view.ox, view.oy, view.bw, view.bh, 10);
    ctx.stroke();
  }

  function drawLabels() {
    const board = state.level.board;
    const fs = clamp(view.cell * 0.26, 8, 11);
    ctx.save();
    ctx.font = '600 ' + fs + 'px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(247, 239, 220, 0.58)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let x = 0; x < board.w; x++) {
      const px = view.ox + (x + 0.5) * view.cell;
      ctx.fillText(E.colLetter(x), px, view.oy + view.bh + (view.padB * 0.5));
      ctx.fillStyle = 'rgba(247, 239, 220, 0.3)';
      ctx.fillText(E.colLetter(x), px, view.oy - 7);
      ctx.fillStyle = 'rgba(247, 239, 220, 0.58)';
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < board.h; y++) {
      const py = view.oy + (board.h - y - 0.5) * view.cell;
      ctx.fillText(String(y + 1), view.ox - 8, py);
    }
    ctx.restore();
  }

  function drawNorth() {
    const x = view.ox + view.bw - 18;
    const y = view.oy + 18;
    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, TAU);
    ctx.fillStyle = 'rgba(3, 22, 29, 0.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(247, 239, 220, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(247, 239, 220, 0.7)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.lineTo(x, y - 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y - 7);
    ctx.lineTo(x - 3, y - 2);
    ctx.lineTo(x + 3, y - 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(247, 239, 220, 0.75)';
    ctx.fill();
    ctx.font = '600 7px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(247, 239, 220, 0.72)';
    ctx.fillText('N', x, y + 15);
    ctx.restore();
  }

  function drawTarget(t) {
    const target = state.level.target;
    const p = screen(target.x, target.y);
    const c = view.cell;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
    const won = state.status === 'won';
    const cellX = view.ox + target.x * c;
    const cellY = view.oy + (state.level.board.h - target.y - 1) * c;

    ctx.save();
    ctx.fillStyle = won ? 'rgba(232, 191, 99, 0.22)' : 'rgba(223, 101, 82, 0.07)';
    ctx.fillRect(cellX + 1, cellY + 1, c - 2, c - 2);
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = won ? 'rgba(232, 191, 99, 0.8)' : 'rgba(223, 101, 82, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(cellX + 2.5, cellY + 2.5, c - 5, c - 5);

    ctx.setLineDash([]);
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, c * (0.28 + i * 0.14) + pulse * 3, 0, TAU);
      ctx.strokeStyle = 'rgba(255, 160, 136, ' + (0.34 - i * 0.12) + ')';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    const r = Math.max(4.5, c * 0.12);
    // sombra
    ctx.beginPath();
    ctx.ellipse(p.x + 1.5, p.y + r * 1.4, r * 1.05, r * 0.5, 0, 0, TAU);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.fill();
    // cuerpo de la boya
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, TAU);
    ctx.fillStyle = '#e36a55';
    ctx.fill();
    ctx.strokeStyle = '#ffd8c8';
    ctx.lineWidth = Math.max(1, r * 0.18);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 0.55, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = '#fff4e3';
    ctx.lineWidth = Math.max(1.2, r * 0.3);
    ctx.stroke();
    // mástil y bandera
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - r * 0.8);
    ctx.lineTo(p.x, p.y - r * 2.2);
    ctx.strokeStyle = '#f3e6cd';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - r * 2.2);
    ctx.lineTo(p.x + r * 1.15, p.y - r * 1.8);
    ctx.lineTo(p.x, p.y - r * 1.4);
    ctx.closePath();
    ctx.fillStyle = '#e8bf63';
    ctx.fill();

    ctx.font = '700 ' + clamp(c * 0.18, 7, 9) + 'px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = won ? 'rgba(255, 220, 140, 0.95)' : 'rgba(255, 178, 158, 0.85)';
    ctx.fillText('META', p.x, cellY - 5);
    ctx.restore();
  }

  function drawIslands(t) {
    if (!state.level.islands || !state.level.islands.length) return;
    const c = view.cell;
    for (const island of state.level.islands) {
      const p = screen(island.x, island.y);
      const h1 = hash2(island.x, island.y);
      const h2 = hash2(island.y + 3, island.x + 7);
      const r = c * (0.37 + h1 * 0.04);
      ctx.save();
      // sombra y espuma
      ctx.beginPath();
      ctx.ellipse(p.x + 1.6, p.y + 3.2, r * 1.06, r * 0.9, 0, 0, TAU);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.27)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 1.12, 0, TAU);
      ctx.strokeStyle = 'rgba(213, 244, 233, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // arena
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, TAU);
      ctx.fillStyle = '#ddc58d';
      ctx.fill();
      ctx.strokeStyle = '#b59a64';
      ctx.lineWidth = 1;
      ctx.stroke();
      // vegetación
      const blobs = [
        { dx: -r * 0.18, dy: r * 0.1, rr: r * 0.48, col: '#4e8a62' },
        { dx: r * 0.22, dy: -r * 0.05, rr: r * 0.4, col: '#3e7a55' },
        { dx: -r * 0.02, dy: -r * 0.3, rr: r * 0.34, col: '#5a9a6c' }
      ];
      for (const b of blobs) {
        ctx.beginPath();
        ctx.arc(p.x + b.dx, p.y + b.dy, b.rr * (0.92 + h2 * 0.1), 0, TAU);
        ctx.fillStyle = b.col;
        ctx.fill();
      }
      // palmera en islas grandes
      if (c > 34) {
        const bx = p.x + r * 0.28;
        const by = p.y + r * 0.16;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + r * 0.08, by - r * 0.48, bx + r * 0.22, by - r * 0.68);
        ctx.strokeStyle = '#4b3a22';
        ctx.lineWidth = Math.max(1.2, r * 0.08);
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const a = -0.7 + k * 0.55;
          ctx.beginPath();
          ctx.moveTo(bx + r * 0.22, by - r * 0.68);
          ctx.quadraticCurveTo(
            bx + r * 0.22 + Math.cos(a) * r * 0.45,
            by - r * 0.72 + Math.sin(a) * r * 0.2,
            bx + r * 0.22 + Math.cos(a) * r * 0.65,
            by - r * 0.64 + Math.sin(a) * r * 0.36
          );
          ctx.strokeStyle = '#346b4b';
          ctx.lineWidth = Math.max(1, r * 0.07);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  function drawTrail() {
    if (!state.trail || state.trail.length < 2) return;
    ctx.save();
    ctx.setLineDash([2, 5]);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = 'rgba(247, 239, 220, 0.25)';
    ctx.beginPath();
    state.trail.forEach((p, i) => {
      const s = screen(p.x, p.y);
      if (i === 0) ctx.moveTo(s.x, s.y);
      else ctx.lineTo(s.x, s.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(247, 239, 220, 0.3)';
    for (let i = 0; i < state.trail.length - 1; i++) {
      const s = screen(state.trail[i].x, state.trail[i].y);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.5, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSwimmerBody(cell, t, index, next) {
    if (!cell) return;
    const p = screen(cell.x, cell.y);
    const c = view.cell;
    const bob = Math.sin(t * 3.2 + cell.x + index) * c * 0.02;
    const cy = p.y + bob;
    const caps = ['#f39b3e', '#6fc2ff', '#ef8069', '#9bd17c'];
    const cap = caps[index % caps.length];
    ctx.save();
    // halo de aviso
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, c * 0.33, 0, TAU);
    ctx.strokeStyle = 'rgba(243, 155, 62, 0.33)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);
    // ondulación
    const ripple = 1 + 0.18 * Math.sin(t * 2.1 + cell.y + index);
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + c * 0.12, c * 0.2 * ripple, c * 0.08, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(213, 244, 233, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // brazos
    const swing = Math.sin(t * 4 + cell.x * 2 + index) * c * 0.08;
    ctx.strokeStyle = '#e8b98c';
    ctx.lineWidth = Math.max(1.5, c * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x - c * 0.04, cy);
    ctx.lineTo(p.x - c * 0.16, cy + swing);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p.x + c * 0.04, cy);
    ctx.lineTo(p.x + c * 0.16, cy - swing);
    ctx.stroke();
    // cabeza
    ctx.beginPath();
    ctx.arc(p.x, cy - c * 0.02, c * 0.075, 0, TAU);
    ctx.fillStyle = '#e8b98c';
    ctx.fill();
    // gorro
    ctx.beginPath();
    ctx.arc(p.x, cy - c * 0.045, c * 0.08, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = cap;
    ctx.lineWidth = Math.max(2, c * 0.055);
    ctx.stroke();
    // próxima posición de la patrulla
    if (next) {
      const np = screen(next.x, next.y);
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = 'rgba(243, 155, 62, 0.32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(np.x, np.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(np.x, np.y, c * 0.25, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawSwimmer(t) {
    const level = state.level;
    if (!E.swimmersOf(level).length) return;
    if (state.chase && state.chase.active) return;
    let cells;
    if (anim && anim.swims) {
      const k = easeInOut(clamp((performance.now() - anim.started) / anim.duration, 0, 1));
      cells = anim.swims.map((pair) => ({
        x: pair.from.x + (pair.to.x - pair.from.x) * k,
        y: pair.from.y + (pair.to.y - pair.from.y) * k
      }));
    } else {
      cells = E.swimmersAt(level, state.boat.turn).map((s) => s.cell).filter(Boolean);
    }
    const nextCells = !anim && state.status === 'playing'
      ? E.swimmersAt(level, state.boat.turn + 1)
      : [];
    cells.forEach((cell, i) => drawSwimmerBody(cell, t, i,
      nextCells[i] && nextCells[i].cell ? nextCells[i].cell : null));
  }

  function drawPreview() {
    if (!preview || !state || state.status !== 'playing' || state.animating) return;
    const res = preview.res;
    const c = view.cell;
    const start = screen(state.boat.x, state.boat.y);
    let color = 'rgba(159, 215, 177, 0.7)';
    let bad = false;
    if (!res.ok || res.stalled) { color = 'rgba(227, 122, 102, 0.75)'; bad = true; }
    else if (res.blocked) { color = 'rgba(232, 191, 99, 0.8)'; bad = true; }
    else if (res.speed < 1) { color = 'rgba(232, 191, 99, 0.78)'; }

    if (!res.ok) {
      const p = screen(state.boat.x, state.boat.y);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(p.x - 5, p.y - 5);
      ctx.lineTo(p.x + 5, p.y + 5);
      ctx.moveTo(p.x + 5, p.y - 5);
      ctx.lineTo(p.x - 5, p.y + 5);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const end = screen(res.state.x, res.state.y);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(end.x, end.y, Math.max(3, c * 0.13), 0, TAU);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (bad) {
      ctx.beginPath();
      ctx.moveTo(end.x - 4, end.y - 4);
      ctx.lineTo(end.x + 4, end.y + 4);
      ctx.moveTo(end.x + 4, end.y - 4);
      ctx.lineTo(end.x - 4, end.y + 4);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(end.x, end.y, 1.8, 0, TAU);
      ctx.fillStyle = color;
      ctx.fill();
    }
    if (E.sameCell(res.state, state.level.target)) {
      ctx.beginPath();
      ctx.arc(end.x, end.y, c * 0.42, 0, TAU);
      ctx.strokeStyle = 'rgba(232, 191, 99, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function boatRenderState() {
    if (!anim) {
      return { x: state.boat.x, y: state.boat.y, heading: state.boat.heading };
    }
    const k = easeInOut(clamp((performance.now() - anim.started) / anim.duration, 0, 1));
    const dh = E.deltaPoints(anim.from.heading, anim.to.heading);
    return {
      x: anim.from.x + (anim.to.x - anim.from.x) * k,
      y: anim.from.y + (anim.to.y - anim.from.y) * k,
      heading: anim.from.heading + dh * k
    };
  }

  function drawBoat(t) {
    const b = boatRenderState();
    const p = screen(b.x, b.y);
    const c = view.cell;
    const r = Math.max(8, c * 0.54);
    const rigged = sailsReady();
    const displayHeading = b.heading;
    const ang = (displayHeading * E.ANGLE) * Math.PI / 180;
    const renderBoat = anim ? anim.result.boat : state.boat;
    const info = E.boatInfo(state.level,
      Object.assign({}, renderBoat, { heading: E.normIdx(Math.round(displayHeading)) }));
    updateWindDial(info, info.apparent);
    const proa = info.pos.key === 'proa';
    const mainUp = state.boat.mainUp !== false;
    const jibUp = state.boat.jibUp !== false;
    const spiUp = !!state.boat.spi;
    const side = info.tack > 0 ? 1 : -1; // babor: velas a estribor; estribor: a babor
    const mainEase = (info.trim === 'larga' ? 0.78 : 0.3);
    const jibEase = (info.jib === 'largado' ? 0.62 : 0.34);
    const mastY = -r * 0.02;
    const mastTipX = side * r * 0.62;
    const mastTipY = mastY - r * 0.62;
    const mainEaseK = mainEase / 0.78;
    const boomEndX = side * r * (0.20 + 0.05 * mainEaseK);
    const boomEndY = mastY + r * (0.86 + 0.04 * mainEaseK);
    const jibBowY = -r * (0.86 + 0.06 * (jibEase / 0.62));

    ctx.save();
    // estela
    if (anim) {
      const k = clamp((performance.now() - anim.started) / anim.duration, 0, 1);
      const from = screen(anim.from.x, anim.from.y);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = 'rgba(220, 245, 238, ' + (0.24 * (1 - k)) + ')';
      ctx.lineWidth = Math.max(2, r * 0.28);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // halo
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 1.32, 0, TAU);
    ctx.fillStyle = proa ? 'rgba(227, 122, 102, 0.1)' : 'rgba(232, 191, 99, 0.1)';
    ctx.fill();

    // línea de rumbo
    if (rigged) {
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(p.x + Math.sin(ang) * r * 0.9, p.y - Math.cos(ang) * r * 0.9);
      ctx.lineTo(p.x + Math.sin(ang) * r * 1.55, p.y - Math.cos(ang) * r * 1.55);
      ctx.strokeStyle = 'rgba(232, 191, 99, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.translate(p.x, p.y);
    ctx.rotate(ang);

    // sombra del casco
    ctx.save();
    ctx.translate(2.2, 3.4);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.62, r * 1.06, 0, 0, TAU);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.fill();
    ctx.restore();

    // casco
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.12);
    ctx.bezierCurveTo(r * 0.46, -r * 0.56, r * 0.43, r * 0.55, 0, r * 0.88);
    ctx.bezierCurveTo(-r * 0.43, r * 0.55, -r * 0.46, -r * 0.56, 0, -r * 1.12);
    ctx.closePath();
    const hull = ctx.createLinearGradient(0, -r, 0, r);
    hull.addColorStop(0, '#fffdf4');
    hull.addColorStop(0.58, '#f0dfbd');
    hull.addColorStop(1, '#cbb17f');
    ctx.fillStyle = hull;
    ctx.fill();
    ctx.strokeStyle = '#263a30';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.stroke();

    // cubierta de madera
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.8);
    ctx.bezierCurveTo(r * 0.27, -r * 0.38, r * 0.25, r * 0.34, 0, r * 0.58);
    ctx.bezierCurveTo(-r * 0.25, r * 0.34, -r * 0.27, -r * 0.38, 0, -r * 0.8);
    ctx.closePath();
    ctx.fillStyle = '#b58d58';
    ctx.fill();
    ctx.strokeStyle = 'rgba(42, 59, 49, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // bañera, tambucho y caña
    roundRectPath(-r * 0.2, r * 0.36, r * 0.4, r * 0.34, r * 0.1);
    ctx.fillStyle = '#bda77f';
    ctx.fill();
    ctx.strokeStyle = 'rgba(55, 45, 30, 0.5)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    roundRectPath(-r * 0.15, r * 0.1, r * 0.3, r * 0.18, r * 0.05);
    ctx.fillStyle = 'rgba(120, 100, 66, 0.35)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, r * 0.68);
    ctx.lineTo(0, r * 0.93);
    ctx.strokeStyle = '#4b3a22';
    ctx.lineWidth = Math.max(1, r * 0.05);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, r * 0.95, Math.max(1, r * 0.045), 0, TAU);
    ctx.fillStyle = '#4b3a22';
    ctx.fill();

    // spi (solo en aleta): vela grande por delante de la proa
    if (spiUp) {
      const spiGrad = ctx.createLinearGradient(side * r * 0.15, -r * 1.25, side * r * 0.8, -r * 0.25);
      spiGrad.addColorStop(0, '#f8cf78');
      spiGrad.addColorStop(0.48, '#ef8069');
      spiGrad.addColorStop(1, '#d95353');
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.02);
      ctx.bezierCurveTo(side * r * 0.55, -r * 1.48, side * r * 1.02, -r * 1.13, side * r * 0.98, -r * 0.52);
      ctx.bezierCurveTo(side * r * 0.78, -r * 0.2, side * r * 0.35, -r * 0.3, 0, -r * 1.02);
      ctx.closePath();
      ctx.fillStyle = spiGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(132, 44, 40, 0.75)';
      ctx.lineWidth = Math.max(1, r * 0.045);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(side * r * 0.12, -r * 1.04);
      ctx.bezierCurveTo(side * r * 0.4, -r * 1.18, side * r * 0.72, -r * 0.85, side * r * 0.78, -r * 0.55);
      ctx.strokeStyle = 'rgba(255, 244, 220, 0.55)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(side * r * 0.28, -r * 1.14);
      ctx.quadraticCurveTo(side * r * 0.6, -r * 1.02, side * r * 0.86, -r * 0.7);
      ctx.strokeStyle = 'rgba(255, 244, 220, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // foque: luff sobre el mástil y curva desde la punta hacia la proa
    if (jibUp && !spiUp) {
    ctx.beginPath();
    ctx.moveTo(0, mastY);
    ctx.lineTo(mastTipX, mastTipY);
    ctx.quadraticCurveTo(side * r * 0.24, mastY - r * 0.82, 0, jibBowY);
    ctx.closePath();
    const jibGrad = ctx.createLinearGradient(0, -r, side * r * 0.4, 0);
    jibGrad.addColorStop(0, '#f4fcff');
    jibGrad.addColorStop(1, '#b9e2ee');
    ctx.fillStyle = jibGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(35, 94, 112, 0.95)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mastTipX * 0.62, mastTipY * 0.62);
    ctx.quadraticCurveTo(side * r * 0.12, -r * 0.56, 0, jibBowY * 0.9);
    ctx.strokeStyle = 'rgba(54, 103, 114, 0.35)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    }

    // mayor: luff sobre el mástil y curva desde la punta hasta la botavara
    if (mainUp) {
    ctx.beginPath();
    ctx.moveTo(0, mastY);
    ctx.lineTo(mastTipX, mastTipY);
    ctx.quadraticCurveTo(side * r * 0.55, mastY + r * 0.18, boomEndX, boomEndY);
    ctx.closePath();
    const mainGrad = ctx.createLinearGradient(0, -r, side * r * 0.65, r * 0.5);
    mainGrad.addColorStop(0, '#fff7d6');
    mainGrad.addColorStop(1, '#eccb77');
    ctx.fillStyle = mainGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(75, 54, 22, 0.95)';
    ctx.lineWidth = 1.15;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mastTipX * 0.55, mastTipY * 0.55);
    ctx.quadraticCurveTo(side * r * 0.42, mastY + r * 0.3, boomEndX * 0.88, boomEndY * 0.9);
    ctx.strokeStyle = 'rgba(78, 62, 36, 0.28)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    }

    // mástil, botavara y estay
    ctx.beginPath();
    ctx.moveTo(0, mastY);
    ctx.lineTo(mastTipX, mastTipY);
    ctx.strokeStyle = '#3b2c1b';
    ctx.lineWidth = Math.max(1, r * 0.06);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, mastY);
    ctx.lineTo(boomEndX, boomEndY);
    ctx.strokeStyle = '#5b4428';
    ctx.lineWidth = Math.max(1, r * 0.055);
    ctx.stroke();

    // veleta del mástil: apunta al viento aparente
    const rel = E.angleDelta(displayHeading * E.ANGLE, info.apparent.fromAngle) * Math.PI / 180;
    const vx = Math.sin(rel);
    const vy = -Math.cos(rel);
    const vaneLen = r * 0.52;
    ctx.save();
    ctx.translate(mastTipX, mastTipY);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vx * vaneLen, vy * vaneLen);
    ctx.strokeStyle = 'rgba(2, 18, 22, 0.5)';
    ctx.lineWidth = Math.max(2.4, r * 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vx * vaneLen, vy * vaneLen);
    ctx.strokeStyle = '#eafcf5';
    ctx.lineWidth = Math.max(1.1, r * 0.04);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(vx * vaneLen, vy * vaneLen);
    ctx.lineTo(vx * vaneLen - vx * 4 - vy * 3.6, vy * vaneLen - vy * 4 + vx * 3.6);
    ctx.lineTo(vx * vaneLen - vx * 5 + vy * 3.6, vy * vaneLen - vy * 5 - vx * 3.6);
    ctx.closePath();
    ctx.fillStyle = '#e36a55';
    ctx.fill();
    ctx.strokeStyle = '#fff7e8';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1.6, r * 0.06), 0, TAU);
    ctx.fillStyle = '#f8efdb';
    ctx.fill();
    ctx.strokeStyle = '#3b2c1b';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();

    // gallardete
    if (rigged) {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.96);
    ctx.lineTo(side * r * 0.28, -r * 0.86);
    ctx.lineTo(0, -r * 0.76);
    ctx.closePath();
    ctx.fillStyle = proa ? '#e36a55' : '#e8bf63';
    ctx.fill();
    }

    ctx.restore();

    // aviso de facha
    if (proa && rigged) {
      ctx.save();
      ctx.font = '700 ' + clamp(c * 0.17, 7, 9) + 'px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 160, 136, 0.95)';
      ctx.fillText('¡FACHA!', p.x, p.y - r * 1.5);
      ctx.restore();
    }
  }

  function drawPolice(t) {
    if (!state.chase || !state.chase.active) return;
    const c = state.chase;
    const progress = clamp(1 - c.remaining / c.duration, 0, 1);
    const boat = state.boat;
    const cellX = c.startX + (boat.x - c.startX) * progress;
    const cellY = c.startY + (boat.y - c.startY) * progress;
    const p = screen(cellX, cellY);
    const b = screen(boat.x, boat.y);
    const r = Math.max(6, view.cell * 0.32);
    const ang = Math.atan2(b.x - p.x, -(b.y - p.y));

    // línea de persecución
    const start = screen(c.startX, c.startY);
    ctx.save();
    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = 'rgba(111, 194, 255, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);

    // estela
    ctx.beginPath();
    ctx.moveTo(0, r * 0.9);
    ctx.lineTo(0, r * 1.9);
    ctx.strokeStyle = 'rgba(220, 245, 255, 0.25)';
    ctx.lineWidth = Math.max(1, r * 0.12);
    ctx.stroke();

    // casco
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.15);
    ctx.bezierCurveTo(r * 0.58, -r * 0.45, r * 0.5, r * 0.72, 0, r * 1.0);
    ctx.bezierCurveTo(-r * 0.5, r * 0.72, -r * 0.58, -r * 0.45, 0, -r * 1.15);
    ctx.closePath();
    ctx.fillStyle = '#eaf5ff';
    ctx.fill();
    ctx.strokeStyle = '#143a55';
    ctx.lineWidth = Math.max(1, r * 0.1);
    ctx.stroke();

    // cubierta y cabina
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.82);
    ctx.bezierCurveTo(r * 0.38, -r * 0.3, r * 0.34, r * 0.48, 0, r * 0.72);
    ctx.bezierCurveTo(-r * 0.34, r * 0.48, -r * 0.38, -r * 0.3, 0, -r * 0.82);
    ctx.closePath();
    ctx.fillStyle = '#23577d';
    ctx.fill();
    roundRectPath(-r * 0.18, -r * 0.15, r * 0.36, r * 0.34, r * 0.1);
    ctx.fillStyle = '#f5fbff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 58, 85, 0.6)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // luces de policía
    const pulse = 0.55 + 0.45 * Math.sin(t * 11);
    ctx.beginPath();
    ctx.arc(-r * 0.12, -r * 0.36, r * 0.12, 0, TAU);
    ctx.fillStyle = 'rgba(255, 92, 82, ' + (0.45 + 0.4 * pulse) + ')';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.12, -r * 0.36, r * 0.12, 0, TAU);
    ctx.fillStyle = 'rgba(111, 194, 255, ' + (0.9 - 0.42 * pulse) + ')';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.font = '700 ' + Math.max(7, Math.min(9, view.cell * 0.13)) + 'px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(219, 242, 255, 0.92)';
    ctx.fillText('POLICÍA', p.x, p.y - r * 1.45);
    ctx.restore();
  }

  function drawRival(t) {
    if (!state.race || state.race.finished) return;
    const ai = state.race.ai;
    const p = screen(ai.x, ai.y);
    const r = Math.max(7, view.cell * 0.37);
    const ang = (ai.heading * E.ANGLE) * Math.PI / 180;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);

    ctx.beginPath();
    ctx.moveTo(0, -r * 1.1);
    ctx.bezierCurveTo(r * 0.46, -r * 0.5, r * 0.44, r * 0.56, 0, r * 0.88);
    ctx.bezierCurveTo(-r * 0.44, r * 0.56, -r * 0.46, -r * 0.5, 0, -r * 1.1);
    ctx.closePath();
    ctx.fillStyle = '#e3f1fb';
    ctx.fill();
    ctx.strokeStyle = '#24445d';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.stroke();

    // vela mayor del rival
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.05);
    ctx.quadraticCurveTo(r * 0.8, r * 0.25, r * 0.42, r * 0.65);
    ctx.closePath();
    ctx.fillStyle = '#4f8fc4';
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 58, 84, 0.75)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // foque
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.95);
    ctx.lineTo(0, -r * 0.08);
    ctx.lineTo(-r * 0.34, -r * 0.38);
    ctx.closePath();
    ctx.fillStyle = '#cfeaff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 58, 84, 0.65)';
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.font = '700 ' + Math.max(7, Math.min(9, view.cell * 0.13)) + 'px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(198, 231, 255, 0.95)';
    ctx.fillText('RIVAL', p.x, p.y - r * 1.35);
    ctx.restore();
  }

  function drawMob(t) {
    if (!state.mob || !state.mob.active || !state.mob.cell) return;
    const cell = state.mob.cell;
    const p = screen(cell.x, cell.y);
    const c = view.cell;
    const bob = Math.sin(t * 3.6 + cell.x) * c * 0.025;
    const cy = p.y + bob;

    ctx.save();
    // halo de rescate
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, c * 0.36, 0, TAU);
    ctx.fillStyle = 'rgba(255, 138, 92, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 177, 112, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // aro salvavidas
    ctx.beginPath();
    ctx.arc(p.x, p.y + c * 0.12, c * 0.22, 0, TAU);
    ctx.strokeStyle = '#f4eee0';
    ctx.lineWidth = Math.max(2, c * 0.055);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y + c * 0.12, c * 0.22, 0.15, 1.15);
    ctx.strokeStyle = '#e65b48';
    ctx.lineWidth = Math.max(2, c * 0.055);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y + c * 0.12, c * 0.22, Math.PI + 0.15, Math.PI + 1.15);
    ctx.stroke();

    // cabeza y brazos
    const swing = Math.sin(t * 4.4 + cell.y) * c * 0.07;
    ctx.strokeStyle = '#e8b98c';
    ctx.lineWidth = Math.max(1.5, c * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x - c * 0.04, cy);
    ctx.lineTo(p.x - c * 0.18, cy + swing);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p.x + c * 0.04, cy);
    ctx.lineTo(p.x + c * 0.18, cy - swing);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, cy - c * 0.015, c * 0.085, 0, TAU);
    ctx.fillStyle = '#e8b98c';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, cy - c * 0.04, c * 0.09, Math.PI * 1.03, Math.PI * 1.97);
    ctx.strokeStyle = '#e8a13c';
    ctx.lineWidth = Math.max(2, c * 0.06);
    ctx.stroke();

    ctx.font = '700 ' + Math.max(7, Math.min(9, c * 0.13)) + 'px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = '#ffd3a6';
    ctx.fillText('JOSÉ', p.x, p.y - c * 0.4);
    ctx.restore();
  }

  function startDolphin(t) {
    const d = state.dolphin;
    if (!d || d.started) return;
    const w = state.level.board.w;
    const h = state.level.board.h;
    const leftToRight = Math.random() < 0.5;
    d.x0 = leftToRight ? -0.9 : w + 0.9;
    d.x1 = leftToRight ? w + 0.9 : -0.9;
    d.y0 = 1 + Math.random() * (h - 2);
    d.y1 = 1 + Math.random() * (h - 2);
    d.phase = Math.random() * TAU;
    d.amp = 0.35 + Math.random() * 0.55;
    d.angle = Math.atan2(d.y1 - d.y0, d.x1 - d.x0);
    d.started = true;
    d.collided = false;
    d.start = t;
    d.duration = 5.4;
    addLog('info', 'Un delfín cruza el tablero. A veces el mar regala estas cosas.');
    showToast('🐬 Un delfín cruza el tablero.');
  }

  function drawDolphin(t) {
    if (!state || !state.dolphin || state.race) return;
    const d = state.dolphin;
    if (!d.started) {
      if (state.status === 'playing' && state.boat.turn >= d.atTurn) startDolphin(t);
      return;
    }
    if (d.done) return;
    const p = (t - d.start) / d.duration;
    if (p >= 1) {
      d.done = true;
      return;
    }
    if (p < 0) return;
    const x = d.x0 + (d.x1 - d.x0) * p;
    const y = d.y0 + (d.y1 - d.y0) * p +
      Math.sin(p * Math.PI * 2 + d.phase) * d.amp;
    const pos = screen(x, y);
    const r = Math.max(5, view.cell * 0.36);
    const scale = r / 22;
    const swim = Math.sin(t * 2.6 + d.phase) * scale * 1.2;

    if (!d.collided && state.status === 'playing' &&
        E.sameCell(state.boat, { x: Math.round(x), y: Math.round(y) })) {
      d.collided = true;
      state.boat.turn = 0;
      addLog('good', '¡El delfín te ha dado buena suerte! Se reinicia el contador de órdenes.');
      showToast('🐬 ¡Buena suerte! El contador de órdenes vuelve a 0.');
      updateUI();
    }

    ctx.save();
    ctx.translate(pos.x, pos.y + swim);
    ctx.rotate(d.angle);

    // estela
    ctx.beginPath();
    ctx.arc(-r * 1.2, 0, r * 0.72, Math.PI * 0.55, Math.PI * 1.45);
    ctx.strokeStyle = 'rgba(226, 247, 246, 0.32)';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-r * 1.55, 0, r * 1.0, Math.PI * 0.6, Math.PI * 1.4);
    ctx.strokeStyle = 'rgba(226, 247, 246, 0.15)';
    ctx.stroke();

    ctx.scale(scale, scale);

    // cuerpo
    const body = ctx.createLinearGradient(0, -10, 0, 9);
    body.addColorStop(0, '#648fa5');
    body.addColorStop(0.58, '#87b3c2');
    body.addColorStop(1, '#d8e9eb');
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.bezierCurveTo(15, -7, 3, -9, -8, -4);
    ctx.bezierCurveTo(-14, -1, -16, 2, -17, 5);
    ctx.bezierCurveTo(-10, 9, 1, 9, 9, 5);
    ctx.bezierCurveTo(15, 3, 18, 1, 20, 0);
    ctx.closePath();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 65, 77, 0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // trompa alargada de delfín
    ctx.beginPath();
    ctx.moveTo(19, -2.1);
    ctx.quadraticCurveTo(24.5, -1.1, 28.5, 0);
    ctx.quadraticCurveTo(24.5, 1.1, 19, 2.1);
    ctx.closePath();
    ctx.fillStyle = '#7fa9b9';
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 65, 77, 0.5)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(24, 0.5);
    ctx.lineTo(20, 1.2);
    ctx.strokeStyle = 'rgba(24, 65, 77, 0.5)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // aleta dorsal
    ctx.beginPath();
    ctx.moveTo(-3, -6);
    ctx.quadraticCurveTo(-7, -17, -13, -13);
    ctx.quadraticCurveTo(-9, -6, -7, -4);
    ctx.closePath();
    ctx.fillStyle = '#4f7e95';
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 65, 77, 0.45)';
    ctx.stroke();

    // aleta pectoral
    ctx.beginPath();
    ctx.moveTo(4, 4);
    ctx.quadraticCurveTo(1, 12, -5, 9);
    ctx.quadraticCurveTo(-1, 5, 1, 3);
    ctx.closePath();
    ctx.fillStyle = '#5c8fa3';
    ctx.fill();

    // cola
    ctx.beginPath();
    ctx.moveTo(-16, 1);
    ctx.lineTo(-24, -5);
    ctx.lineTo(-21, 1);
    ctx.lineTo(-24, 7);
    ctx.closePath();
    ctx.fillStyle = '#4f7e95';
    ctx.fill();
    ctx.strokeStyle = 'rgba(24, 65, 77, 0.45)';
    ctx.stroke();

    // ojo y brillo
    ctx.beginPath();
    ctx.arc(13, -2, 1.5, 0, TAU);
    ctx.fillStyle = '#17323a';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(9, -4, 4.5, Math.PI * 1.1, Math.PI * 1.75);
    ctx.strokeStyle = 'rgba(235, 249, 247, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // salpicadura
    ctx.beginPath();
    ctx.arc(17, -1, 2.4, Math.PI * 0.2, Math.PI * 1.25);
    ctx.strokeStyle = 'rgba(235, 252, 249, 0.8)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function draw(now) {
    if (!state) return;
    const t = now / 1000;
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.clearRect(0, 0, view.cw, view.ch);

    drawWater(t);
    drawLabels();
    drawNorth();
    drawIslands(t);
    drawDolphin(t);
    drawTarget(t);
    drawTrail();
    drawSwimmer(t);
    drawPolice(t);
    drawRival(t);
    drawMob(t);
    drawPreview();
    drawBoat(t);
  }

  /* --------------------------- bucle principal ------------------------- */

  function frame(now) {
    if (!lastFrame) lastFrame = now;
    if (view.dirty) layout();
    if (anim && now - anim.started >= anim.duration) {
      finishAnimation();
    }
    tickChase(now);
    tickTimer(now);
    draw(now);
    lastFrame = now;
    requestAnimationFrame(frame);
  }

  /* ----------------------------- eventos ------------------------------- */

  /* ------------------------------- J/80 -------------------------------- */

  const J80_PARTS = [
    { key: 'proa', name: 'Proa', desc: 'La punta delantera del barco. Corta el agua y separa babor de estribor.' },
    { key: 'botalon', name: 'Botalón', desc: 'El palo corto que prolonga la proa. En él se amarra el spi cuando está izado; sin spi queda recogido.' },
    { key: 'popa', name: 'Popa', desc: 'La parte trasera del barco. Allí están la bañera, el timón y la salida de la estela.' },
    { key: 'babor', name: 'Babor', desc: 'El lado izquierdo mirando hacia la proa. Si el viento entra por babor, navegas por esa banda.' },
    { key: 'estribor', name: 'Estribor', desc: 'El lado derecho mirando hacia la proa. En regata, la banda de estribor tiene preferencia.' },
    { key: 'timon', name: 'Timón', desc: 'La pala móvil de popa que gobierna el rumbo del barco.' },
    { key: 'banera', name: 'Bañera', desc: 'El pozo abierto de popa donde se sienta la tripulación y se manejan las escotas.' },
    { key: 'mastil', name: 'Mástil', desc: 'El palo vertical que sostiene la vela mayor y el foque. En el J/80 el aparejo es fraccionado.' },
    { key: 'veleta', name: 'Veleta', desc: 'La flecha del mástil indica de dónde viene el viento aparente. Cuando el barco avanza, se adelanta hacia la proa respecto al viento real; por eso no sirve para medir el rumbo de la carta, solo para orientar las velas y la maniobra.' },
    { key: 'botavara', name: 'Botavara', desc: 'El palo horizontal que sujeta el pie de la mayor. Se caza o se larga con la escota.' },
    { key: 'mayor', name: 'Vela mayor', desc: 'La vela principal, de 21 m². Va detrás del mástil, sujeta al palo y a la botavara. Se caza en ceñida y se larga en través, largo y aleta.' },
    { key: 'foque', name: 'Foque', desc: 'La vela de proa, de 14 m². Va delante del mástil, sujeta al palo y al estay; es algo más pequeña que la mayor y se ajusta por separado.' },
    { key: 'spi', name: 'Spi asimétrico', desc: 'El gennaker de 65 m². Se iza en aleta para sumar mucho empuje; no se lleva en ceñida ni en través. Es la vela más grande del J/80.' }
  ];

  function selectJ80Part(key) {
    const part = J80_PARTS.find((p) => p.key === key);
    if (!part) return;
    el.j80Name.textContent = part.name;
    el.j80Desc.textContent = part.desc;
    document.querySelectorAll('#j80-svg .part').forEach((g) => {
      g.classList.toggle('active', g.dataset.part === key);
    });
    document.querySelectorAll('.j80-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.part === key);
    });
  }

  function renderJ80Chips() {
    if (!el.j80Chips) return;
    el.j80Chips.innerHTML = '';
    for (const part of J80_PARTS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'j80-chip';
      b.dataset.part = part.key;
      b.textContent = part.name;
      b.addEventListener('click', () => selectJ80Part(part.key));
      el.j80Chips.appendChild(b);
    }
  }

  const TILLER_QUESTIONS = [
    {
      current: 67.5, target: 45, answer: 'orzar',
      text: 'Vas de descuartelar (67,5° del viento) y quieres ceñir a 45°. ¿Qué haces con la caña?',
      why: 'Para pasar de 67,5° a 45° el ángulo disminuye: hay que orzar, acercando la proa al viento.'
    },
    {
      current: 90, target: 135, answer: 'arribar',
      text: 'Vas de través (90°) y quieres abrir a largo (135°). ¿Orzar o arribar?',
      why: 'Para pasar de 90° a 135° el ángulo aumenta: hay que arribar, alejando la proa del viento.'
    },
    {
      current: 0, target: 45, answer: 'arribar',
      text: 'Estás en facha, con la proa al viento. ¿Cómo vuelves a coger rumbo?',
      why: 'Desde la proa al viento solo puedes arribar: alejas la proa y el barco recupera empuje.'
    },
    {
      current: 157.5, target: 90, answer: 'orzar',
      text: 'Vas de aleta (157,5°) y quieres poner rumbo a través (90°). ¿Orzar o arribar?',
      why: 'Para pasar de 157,5° a 90° el ángulo disminuye: hay que orzar.'
    },
    {
      current: 45, target: 67.5, answer: 'arribar',
      text: 'Vas de ceñida (45°) y quieres abrir a descuartelar (67,5°). ¿Qué haces?',
      why: 'Para pasar de 45° a 67,5° el ángulo aumenta: hay que arribar.'
    }
  ];

  function renderTillerDiagram(current, target) {
    el.tillerBoat.setAttribute('transform', 'rotate(' + current + ' 120 130)');
    el.tillerTarget.setAttribute('transform', 'rotate(' + target + ' 120 130)');
    const rad = Math.PI / 180;
    const r = 56;
    const sx = 120 + r * Math.sin(current * rad);
    const sy = 130 - r * Math.cos(current * rad);
    const ex = 120 + r * Math.sin(target * rad);
    const ey = 130 - r * Math.cos(target * rad);
    const d = target - current;
    const sweep = d > 0 ? 1 : 0;
    const large = Math.abs(d) > 180 ? 1 : 0;
    el.tillerArc.setAttribute('d',
      'M ' + sx.toFixed(2) + ' ' + sy.toFixed(2) + ' A ' + r + ' ' + r +
      ' 0 ' + large + ' ' + sweep + ' ' + ex.toFixed(2) + ' ' + ey.toFixed(2));
  }

  function renderTillerQuestion() {
    const q = TILLER_QUESTIONS[tillerIndex];
    el.tillerProgress.textContent = 'Pregunta ' + (tillerIndex + 1) + ' de ' + TILLER_QUESTIONS.length +
      ' · aciertos: ' + tillerScore;
    el.tillerQuestion.textContent = q.text;
    el.tillerFeedback.className = 'tiller-feedback';
    el.tillerFeedback.textContent = '';
    el.tillerNext.hidden = true;
    el.tillerNext.textContent = tillerIndex === TILLER_QUESTIONS.length - 1
      ? 'Terminar lección'
      : 'Siguiente pregunta';
    document.querySelectorAll('[data-tiller]').forEach((b) => { b.disabled = false; });
    tillerAnswered = false;
    renderTillerDiagram(q.current, q.target);
  }

  function openTiller() {
    tillerIndex = 0;
    tillerScore = 0;
    tillerAnswered = false;
    tillerFinished = false;
    renderTillerQuestion();
    openDialog(el.modalTiller);
  }

  function answerTiller(answer) {
    if (tillerAnswered || tillerFinished) return;
    tillerAnswered = true;
    const q = TILLER_QUESTIONS[tillerIndex];
    const correct = answer === q.answer;
    if (correct) tillerScore += 1;
    document.querySelectorAll('[data-tiller]').forEach((b) => { b.disabled = true; });
    el.tillerFeedback.className = 'tiller-feedback ' + (correct ? 'good' : 'bad');
    el.tillerFeedback.textContent = (correct ? '¡Correcto! ' : 'No exactamente. ') + q.why;
    el.tillerNext.hidden = false;
  }

  function nextTiller() {
    if (!tillerAnswered) return;
    if (tillerIndex < TILLER_QUESTIONS.length - 1) {
      tillerIndex += 1;
      renderTillerQuestion();
    } else {
      finishTiller();
    }
  }

  function finishTiller() {
    tillerFinished = true;
    progress.tillerSeen = true;
    saveProgress();
    closeDialog(el.modalTiller);
    showToast('Lección de timón: ' + tillerScore + ' de ' + TILLER_QUESTIONS.length +
      '. ¡Ahora pon rumbo!');
  }

  function skipTiller() {
    tillerFinished = true;
    progress.tillerSeen = true;
    saveProgress();
    closeDialog(el.modalTiller);
    showToast('Lección de timón saltada. Puedes repetirla desde Escuela → Timón.');
  }

  const THEORY_QUESTIONS = [
    {
      q: '¿Qué significa orzar?',
      options: ['Acercar la proa al viento', 'Alejar la proa del viento', 'Pasar la popa por el viento'],
      answer: 0,
      why: 'Orzar es dirigir la proa hacia la dirección de donde sopla el viento. Al orzar se cazan las velas.',
      source: 'Apuntes, p. 9'
    },
    {
      q: '¿Y qué significa arribar?',
      options: ['Acercar la proa al viento', 'Alejar la proa del viento', 'Amarrar el barco a una boya'],
      answer: 1,
      why: 'Arribar es dirigir la proa hacia donde lleva el viento, lo contrario de orzar. Al arribar se largan las velas.',
      source: 'Apuntes, p. 9'
    },
    {
      q: '¿Cómo se llama la maniobra en la que la popa pasa por el viento?',
      options: ['Virar por avante', 'Trasluchar o virar por redondo', 'Orzar'],
      answer: 1,
      why: 'Virar por avante pasa la proa por el viento; trasluchar o virar por redondo pasa la popa por el viento.',
      source: 'Apuntes, p. 9'
    },
    {
      q: '¿Qué costado del barco es barlovento?',
      options: ['Por donde entra el viento', 'Por donde sale el viento', 'El lado de popa'],
      answer: 0,
      why: 'Barlovento es el costado por donde recibimos el viento; sotavento es por donde sale.',
      source: 'Apuntes, pp. 5–6'
    },
    {
      q: 'Mirando hacia la proa, ¿qué lado es estribor?',
      options: ['El izquierdo', 'El derecho', 'La popa'],
      answer: 1,
      why: 'Estribor es el lado derecho mirando hacia la proa. Babor es el izquierdo.',
      source: 'Apuntes, p. 5'
    },
    {
      q: 'Si el viento entra por babor, el barco está…',
      options: ['Amurado a babor', 'Amurado a estribor', 'En facha'],
      answer: 0,
      why: 'Amurado a babor significa que recibimos el viento por babor. Amurado a estribor, por estribor.',
      source: 'Apuntes, p. 6'
    },
    {
      q: '¿Qué caracteriza a un buen nudo marinero?',
      options: ['Que cueste mucho deshacerlo', 'Que sea fácil de hacer y deshacer y no se corra', 'Que tenga muchas vueltas'],
      answer: 1,
      why: 'Un nudo marinero es tan fácil de hacer como de deshacer; por mucho que se apriete, no debe costar deshacerlo.',
      source: 'Apuntes, p. 15'
    },
    {
      q: '¿Qué nudo forma un seno fijo que no se corre?',
      options: ['As de guía', 'Nudo llano', 'Nudo del ocho'],
      answer: 0,
      why: 'El as de guía es el nudo más importante y útil: hace un seno fijo y se deshace con facilidad.',
      source: 'Apuntes, p. 17'
    },
    {
      q: '¿Qué nudo se aprieta sobre sí mismo al amarrar un cabo a un palo?',
      options: ['Ballestrinque', 'Nudo vaca', 'Nudo pescador'],
      answer: 0,
      why: 'El ballestrinque se aprieta sobre sí mismo a medida que trabaja; es el nudo básico para amarrar a un palo o guardamancebo.',
      source: 'Apuntes, p. 17'
    },
    {
      q: '¿Qué nudo une dos cabos de la misma mena?',
      options: ['Nudo llano', 'Nudo del ocho', 'As de guía'],
      answer: 0,
      why: 'El nudo llano une dos cabos semejantes. Si los dos cruces van en el mismo sentido, sale un nudo vaca y se debe evitar.',
      source: 'Apuntes, p. 16'
    },
    {
      q: '¿Qué es un nudo vaca?',
      options: ['Un nudo llano mal hecho', 'Un nudo para la velocidad', 'Un nudo de tope'],
      answer: 0,
      why: 'El nudo vaca es un nudo llano mal hecho: los cruces van en el mismo sentido y se corre. Hay que evitarlo.',
      source: 'Apuntes, p. 16'
    },
    {
      q: '¿Qué nudo hace un tope para que el cabo no se escape de una polea?',
      options: ['Nudo del ocho', 'Nudo llano', 'Ballestrinque'],
      answer: 0,
      why: 'El nudo del ocho es un nudo de tope: evita que el cabo se escape por un ojal o una polea.',
      source: 'Apuntes, p. 16'
    },
    {
      q: '¿Qué nudo se usa para unir cabos de distinta mena?',
      options: ['Nudo pescador', 'Nudo llano', 'As de guía'],
      answer: 0,
      why: 'El nudo pescador une dos cabos, incluso de distinta mena. El doble es más seguro.',
      source: 'Apuntes, p. 18'
    },
    {
      q: 'Un nudo de velocidad equivale a…',
      options: ['Una milla por hora', 'Un kilómetro por hora', 'Una braza por hora'],
      answer: 0,
      why: 'Un nudo es una milla náutica por hora. La milla náutica equivale a 1.843 metros.',
      source: 'Apuntes, p. 19'
    },
    {
      q: 'En un rumbo de colisión, ¿quién debe ceder el paso?',
      options: ['El amurado a babor', 'El amurado a estribor', 'Siempre el de vela'],
      answer: 0,
      why: 'El amurado a babor cede el paso al amurado a estribor. A igual banda, el de barlovento cede al de sotavento.',
      source: 'Apuntes, p. 13'
    }
  ];

  const KNOT_IMAGE_VERSION = '20261127b';

  function knotImage(src) {
    return src + (src.indexOf('?') >= 0 ? '&' : '?') + 'v=' + KNOT_IMAGE_VERSION;
  }

  const KNOT_MISSIONS = [
    {
      id: 'nudo-simple',
      title: 'Nudo simple',
      scenario: 'Aprende el nudo más básico: un tope en el extremo de un cabo para que no se deshilache ni se escape por un ojal.',
      knot: 'Nudo simple',
      options: ['Nudo simple', 'As de guía', 'Nudo llano', 'Nudo vaca'],
      introImage: 'assets/knots/simple-0.png',
      steps: [
        'Crea un bucle (seno) con el extremo de la cuerda.',
        'Introduce el chicote a través del bucle formado.',
        'Tira del chicote y del firme.'
      ],
      stepImages: [
        ['assets/knots/simple-1.png'],
        ['assets/knots/simple-2.png'],
        ['assets/knots/simple-3.png']
      ],
      fact: 'El nudo simple es un tope rápido, pero se corre con facilidad. No lo uses para unir dos cabos.'
    },
    {
      id: 'nudo-cinta-plana',
      title: 'Une dos cabos planos',
      scenario: 'Necesitas unir dos cabos semejantes y planos sin que se corran. El nudo debe quedar plano al apretarlo.',
      knot: 'Nudo cinta plana',
      options: ['Nudo cinta plana', 'Nudo llano', 'Nudo pescador', 'Ballestrinque'],
      steps: [
        'Coloca los dos cabos en paralelo.',
        'Crea un bucle (seno) con el extremo de la cuerda.',
        'Introduce el chicote a través del bucle formado.',
        'Tira del chicote y del firme.'
      ],
      stepImages: [
        ['assets/knots/cinta-1.png'],
        ['assets/knots/cinta-2.png'],
        ['assets/knots/cinta-3.png'],
        ['assets/knots/cinta-4.png']
      ],
      fact: 'El nudo de cinta plana une cabos semejantes y queda plano. Comprueba que los dos chicotes salen paralelos al firme.'
    },
    {
      id: 'ocho',
      title: 'Tope para la polea',
      scenario: 'El cabo de la escota se escapa del ojal de la polea. Haz un tope en el extremo para que no vuelva a salirse.',
      knot: 'Nudo del ocho',
      options: ['Nudo del ocho', 'Nudo llano', 'Nudo pescador', 'Nudo vaca'],
      steps: [
        'Crea un bucle (seno) con el extremo de la cuerda.',
        'Crea otro bucle que abrace la cuerda por el lado posterior.',
        'Pasa el chicote por el primer bucle.',
        'Tira del chicote y del firme.'
      ],
      stepImages: [
        ['assets/knots/ocho-1.png'],
        ['assets/knots/ocho-2.png'],
        ['assets/knots/ocho-3.png'],
        ['assets/knots/ocho-4.png']
      ],
      fact: 'El nudo del ocho es un nudo de tope: impide que el cabo se escape de una polea o un ojal, y se deshace bien.'
    },
    {
      id: 'nudo-llano',
      title: 'Une dos cabos iguales',
      scenario: 'Necesitas unir dos cabos de la misma mena para alargar una escota. Deben quedar firmes y sin correrse; cuidado con el nudo vaca.',
      knot: 'Nudo de rizo o llano',
      options: ['Nudo de rizo o llano', 'Nudo vaca', 'Nudo del ocho', 'As de guía'],
      steps: [
        'Haz medio nudo simple.',
        'Haz otro medio nudo simple, teniendo en cuenta que los dos chicotes salgan paralelos al firme.',
        'Azoca bien tirando de los chicotes y tira de los firmes.'
      ],
      stepImages: [
        ['assets/knots/rizo-1.jpeg'],
        ['assets/knots/rizo-2a.jpeg', 'assets/knots/rizo-2b.jpeg'],
        ['assets/knots/rizo-3a.jpeg', 'assets/knots/rizo-3b.jpeg']
      ],
      fact: 'El nudo llano une cabos semejantes. Si los dos cruces van en el mismo sentido se convierte en un nudo vaca, que se corre: evítalo.'
    },
    {
      id: 'as-de-guia',
      title: 'Amarra a la boya',
      scenario: 'Tienes que sujetar el cabo a la argolla de una boya. Quieres un seno fijo que no se corra por mucho que tire el barco.',
      knot: 'As de guía',
      options: ['As de guía', 'Ballestrinque', 'Nudo llano', 'Nudo del ocho'],
      steps: [
        'Pasa el chicote por lo que quieras amarrar.',
        'Haz un seno con el firme del cabo.',
        'Pasa el chicote por dentro del seno.',
        'Rodea el firme con el chicote y vuelve a pasar el chicote por el seno.',
        'Aprieta el nudo tirando del firme y del chicote.'
      ],
      stepImages: [
        ['assets/knots/guia-1.png'],
        ['assets/knots/guia-2.png'],
        ['assets/knots/guia-3.png'],
        ['assets/knots/guia-4a.png', 'assets/knots/guia-4b.png'],
        ['assets/knots/guia-5.png']
      ],
      fact: 'El as de guía forma un seno fijo que no se corre y se deshace fácilmente. Es el nudo más útil a bordo.'
    },
    {
      id: 'ballestrinque',
      title: 'Amarra al mástil',
      scenario: 'Sujeta el cabo de una defensa al palo del mástil. El nudo debe apretarse sobre sí mismo cuando trabaje.',
      knot: 'Ballestrinque',
      options: ['Ballestrinque', 'As de guía', 'Nudo pescador', 'Nudo vaca'],
      steps: [
        'Pasa el cabo por detrás del palo y sujeta los dos extremos.',
        'Cruza el chicote sobre el firme y da la segunda vuelta por detrás del palo.',
        'Pasa el chicote por debajo de la vuelta.',
        'Aprieta el ballestrinque tirando del firme.'
      ],
      stepImages: [
        ['assets/knots/ballestrinque-1.png'],
        ['assets/knots/ballestrinque-2.png'],
        ['assets/knots/ballestrinque-3.png'],
        ['assets/knots/ballestrinque-4.png']
      ],
      fact: 'El ballestrinque se aprieta sobre sí mismo al trabajar. Es indispensable para amarrar cabos a un palo o a un guardamancebo.'
    },
    {
      id: 'pescador',
      title: 'Une cabos distintos',
      scenario: 'Tienes que unir un cabo fino y otro más grueso. El nudo debe aguantar y no correrse aunque las menas sean distintas.',
      knot: 'Nudo pescador',
      options: ['Nudo pescador', 'Nudo llano', 'Ballestrinque', 'As de guía'],
      steps: [
        'Haz un nudo simple con uno de los cabos alrededor del otro cabo.',
        'Haz otro nudo simple con el otro cabo alrededor del primero.',
        'Tira de los firmes y recorta las puntas.'
      ],
      stepImages: [
        ['assets/knots/pescador-1.png'],
        ['assets/knots/pescador-2.png'],
        ['assets/knots/pescador-3.png']
      ],
      fact: 'El nudo pescador une cabos de distinta mena. El pescador doble es más seguro para cabos resbaladizos.'
    }
  ];

  function openSchool() {
    updateSchoolCounts();
    openDialog(el.modalSchool);
  }

  function updateSchoolCounts() {
    if (!el.schoolKnotsCount) return;
    const done = KNOT_MISSIONS.filter((m) => progress.knots[m.id]).length;
    el.schoolKnotsCount.textContent = done + ' de ' + KNOT_MISSIONS.length + ' misiones';
  }

  function openTheory() {
    theoryIndex = 0;
    theoryScore = 0;
    theoryAnswered = false;
    renderTheoryQuestion();
    openDialog(el.modalTheory);
  }

  function renderTheoryQuestion() {
    const q = THEORY_QUESTIONS[theoryIndex];
    el.theoryProgress.textContent = 'Pregunta ' + (theoryIndex + 1) + ' de ' + THEORY_QUESTIONS.length;
    el.theoryScore.textContent = 'Aciertos: ' + theoryScore;
    el.theoryQuestion.textContent = q.q;
    el.theoryOptions.innerHTML = '';
    el.theoryFeedback.className = 'theory-feedback';
    el.theoryFeedback.textContent = '';
    el.theoryNext.hidden = true;
    el.theoryNext.textContent = theoryIndex === THEORY_QUESTIONS.length - 1 ? 'Terminar' : 'Siguiente';
    q.options.forEach((text, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = String.fromCharCode(65 + i) + '. ' + text;
      b.dataset.theoryOption = String(i);
      b.addEventListener('click', () => answerTheory(i));
      el.theoryOptions.appendChild(b);
    });
    theoryAnswered = false;
  }

  function answerTheory(choice) {
    if (theoryAnswered) return;
    theoryAnswered = true;
    const q = THEORY_QUESTIONS[theoryIndex];
    const correct = choice === q.answer;
    if (correct) theoryScore += 1;
    const buttons = el.theoryOptions.querySelectorAll('button');
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      if (i === choice && !correct) b.classList.add('wrong');
    });
    el.theoryFeedback.className = 'theory-feedback ' + (correct ? 'good' : 'bad');
    el.theoryFeedback.textContent = (correct ? 'Correcto. ' : 'No exactamente. ') + q.why;
    el.theoryScore.textContent = 'Aciertos: ' + theoryScore;
    el.theoryNext.hidden = false;
  }

  function nextTheory() {
    if (!theoryAnswered) return;
    if (theoryIndex < THEORY_QUESTIONS.length - 1) {
      theoryIndex += 1;
      renderTheoryQuestion();
      return;
    }
    el.theoryQuestion.textContent = 'Fin de la teoría';
    el.theoryOptions.innerHTML = '';
    el.theoryFeedback.className = 'theory-feedback good';
    el.theoryFeedback.textContent = 'Has acertado ' + theoryScore + ' de ' + THEORY_QUESTIONS.length +
      '. Puedes repetir el control cuando quieras.';
    el.theoryNext.hidden = true;
    el.theoryProgress.textContent = 'Control completado';
  }

  function openKnots() {
    const firstPending = KNOT_MISSIONS.findIndex((m) => !progress.knots[m.id]);
    knotIndex = firstPending >= 0 ? firstPending : 0;
    knotChosen = false;
    knotStepOrder = [];
    renderKnotMissions();
    renderKnotMission();
    openDialog(el.modalKnots);
  }

  function renderKnotMissions() {
    const done = KNOT_MISSIONS.filter((m) => progress.knots[m.id]).length;
    el.knotsScore.textContent = done + ' / ' + KNOT_MISSIONS.length;
    updateSchoolCounts();
    el.knotMissions.innerHTML = '';
    KNOT_MISSIONS.forEach((mission, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'knot-mission-btn' +
        (i === knotIndex ? ' active' : '') +
        (progress.knots[mission.id] ? ' done' : '');
      b.dataset.knotMission = String(i);
      b.innerHTML = '<span class="knot-dot">' + (progress.knots[mission.id] ? '✓' : String(i + 1)) +
        '</span><span>' + mission.title + '</span>';
      b.addEventListener('click', () => {
        knotIndex = i;
        knotChosen = false;
        knotStepOrder = [];
        renderKnotMissions();
        renderKnotMission();
      });
      el.knotMissions.appendChild(b);
    });
  }

  function renderKnotMission() {
    const mission = KNOT_MISSIONS[knotIndex];
    el.knotProgress.textContent = 'Misión ' + (knotIndex + 1) + ' de ' + KNOT_MISSIONS.length;
    el.knotTitle.textContent = mission.title;
    el.knotScenario.textContent = mission.scenario;
    knotStage = 0;
    updateKnotScene();
    el.knotFeedback.className = 'knot-feedback';
    el.knotFeedback.textContent = '';
    el.knotNext.hidden = true;
    el.knotChoice.hidden = false;
    el.knotOrder.hidden = true;
    el.knotOrder.innerHTML = '';
    el.knotChoice.innerHTML = '';
    knotChosen = false;
    knotStepOrder = [];
    const buttons = mission.options.map((name, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.dataset.knotChoice = String(i);
      b.addEventListener('click', () => chooseKnot(i));
      el.knotChoice.appendChild(b);
      return b;
    });
    const saved = !!progress.knots[mission.id];
    if (saved) {
      el.knotFeedback.className = 'knot-feedback good';
      el.knotFeedback.textContent = 'Misión ya completada. Puedes repetirla para practicar.';
    }
    return buttons;
  }

  function updateKnotScene() {
    const mission = KNOT_MISSIONS[knotIndex];
    if (!mission) return;
    if (knotStage === 0) {
      if (mission.introImage) {
        el.knotScene.innerHTML = '<figure class="knot-photo">' +
          '<div class="knot-photo-strip"><img src="' + knotImage(mission.introImage) +
          '" alt="' + mission.knot + ', cabo preparado"></div>' +
          '<figcaption>Cabo preparado</figcaption></figure>';
        return;
      }
      el.knotScene.innerHTML = '<div class="knot-placeholder"><span>∞</span>' +
        '<strong>Cabo preparado</strong><small>Elige el nudo y ordena los pasos.</small></div>';
      return;
    }
    const stepIndex = Math.min(knotStage - 1, mission.steps.length - 1);
    const images = (mission.stepImages && mission.stepImages[stepIndex]) || [];
    const caption = knotStage >= mission.steps.length
      ? 'Paso ' + mission.steps.length + ' de ' + mission.steps.length + ' · Nudo terminado'
      : 'Paso ' + knotStage + ' de ' + mission.steps.length;
    if (!images.length) {
      el.knotScene.innerHTML = '<div class="knot-placeholder"><span>∞</span>' +
        '<strong>' + caption + '</strong><small>Sin imagen para este paso.</small></div>';
      return;
    }
    const figures = images.map((src) =>
      '<img src="' + knotImage(src) + '" alt="' + mission.knot + ', ' + caption + '">').join('');
    el.knotScene.innerHTML = '<figure class="knot-photo">' +
      '<div class="knot-photo-strip' + (images.length > 1 ? ' multi' : '') + '">' +
      figures + '</div>' +
      '<figcaption>' + caption + '</figcaption></figure>';
  }

  function chooseKnot(index) {
    if (knotChosen) return;
    const mission = KNOT_MISSIONS[knotIndex];
    const selected = mission.options[index];
    const buttons = Array.from(el.knotChoice.querySelectorAll('button'));
    if (selected !== mission.knot) {
      buttons[index].classList.add('wrong');
      buttons[index].disabled = true;
      el.knotFeedback.className = 'knot-feedback bad';
      el.knotFeedback.textContent = 'Ese nudo no es el adecuado para esta maniobra. Fíjate en lo que pide la escena y prueba otra vez.';
      return;
    }
    knotChosen = true;
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === index) b.classList.add('correct');
    });
    el.knotFeedback.className = 'knot-feedback good';
    el.knotFeedback.textContent = 'Nudo correcto. Ahora ordena los pasos de la maniobra.';
    el.knotChoice.hidden = true;
    el.knotOrder.hidden = false;
    knotStepData = mission.steps.map((text, i) => ({ text: text, index: i }));
    for (let i = knotStepData.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = knotStepData[i];
      knotStepData[i] = knotStepData[j];
      knotStepData[j] = tmp;
    }
    knotStepOrder = [];
    renderKnotSteps();
  }

  function renderKnotSteps() {
    el.knotOrder.innerHTML = '';
    const title = document.createElement('p');
    title.className = 'knot-order-title';
    title.textContent = 'Pulsa los pasos en el orden correcto';
    el.knotOrder.appendChild(title);
    knotStepData.forEach((step) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'knot-step-btn' + (knotStepOrder.includes(step.index) ? ' done' : '');
      b.dataset.knotStep = String(step.index);
      b.disabled = knotStepOrder.includes(step.index);
      b.innerHTML = '<span class="step-num">' +
        (knotStepOrder.includes(step.index) ? String(knotStepOrder.indexOf(step.index) + 1) : '·') +
        '</span><span>' + step.text + '</span>';
      b.addEventListener('click', () => clickKnotStep(step));
      el.knotOrder.appendChild(b);
    });
  }

  function clickKnotStep(step) {
    if (!knotChosen || knotStepOrder.includes(step.index)) return;
    if (step.index !== knotStepOrder.length) {
      knotStepOrder = [];
      el.knotFeedback.className = 'knot-feedback bad';
      el.knotFeedback.textContent = 'Ese no es el siguiente paso. Vuelve a empezar la secuencia con calma.';
      knotStage = 0;
      updateKnotScene();
      renderKnotSteps();
      return;
    }
    knotStepOrder.push(step.index);
    knotStage = knotStepOrder.length;
    updateKnotScene();
    renderKnotSteps();
    if (knotStepOrder.length === knotStepData.length) {
      const mission = KNOT_MISSIONS[knotIndex];
      progress.knots[mission.id] = true;
      saveProgress();
      updateSchoolCounts();
      renderKnotMissions();
      el.knotFeedback.className = 'knot-feedback good';
      el.knotFeedback.textContent = '¡Misión completada! ' + mission.fact;
      el.knotNext.hidden = false;
      el.knotNext.textContent = knotIndex < KNOT_MISSIONS.length - 1
        ? 'Siguiente misión'
        : 'Cerrar escuela de nudos';
    }
  }

  function nextKnot() {
    if (knotIndex < KNOT_MISSIONS.length - 1) {
      knotIndex += 1;
      knotChosen = false;
      knotStepOrder = [];
      renderKnotMissions();
      renderKnotMission();
    } else {
      closeDialog(el.modalKnots);
    }
  }

  function resultTheoryBlock(levelId) {
    const index = (Math.max(1, levelId) - 1) % THEORY_QUESTIONS.length;
    const q = THEORY_QUESTIONS[index];
    const options = q.options.map((text, i) =>
      '<button type="button" class="result-theory-option" data-result-theory="' + index +
      '" data-result-option="' + i + '">' + text + '</button>').join('');
    return '<div class="result-theory" data-result-theory="' + index + '">' +
      '<p class="result-theory-kicker">Pregunta de teoría</p>' +
      '<p class="result-theory-q">' + q.q + '</p>' +
      '<div class="result-theory-options">' + options + '</div>' +
      '<p class="result-theory-feedback" aria-live="polite"></p>' +
      '</div>';
  }

  function answerResultTheory(btn) {
    const wrap = btn.closest('.result-theory');
    if (!wrap || wrap.dataset.answered) return;
    wrap.dataset.answered = '1';
    const index = Number(wrap.dataset.resultTheory);
    const choice = Number(btn.dataset.resultOption);
    const q = THEORY_QUESTIONS[index];
    const correct = choice === q.answer;
    wrap.querySelectorAll('.result-theory-option').forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      if (i === choice && !correct) b.classList.add('wrong');
    });
    const fb = wrap.querySelector('.result-theory-feedback');
    fb.className = 'result-theory-feedback ' + (correct ? 'good' : 'bad');
    fb.textContent = (correct ? 'Correcto. ' : 'No exactamente. ') + q.why;
  }

  function openJ80() {
    if (!el.j80Chips.children.length) renderJ80Chips();
    selectJ80Part('mayor');
    openDialog(el.modalJ80);
  }

  function openMap() {
    renderMap();
    openDialog(el.modalMap);
    setTimeout(() => {
      const current = el.mapBody.querySelector('.level-btn.current');
      if (current) current.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, 40);
  }

  /* --------------------------- práctica libre -------------------------- */

  const PRACTICE_N = 15;
  const PRACTICE_SIZE = 720;
  const PRACTICE_PAD = 30;
  const PRACTICE_CELL = 44;

  function practiceScreen(x, y) {
    return {
      x: PRACTICE_PAD + (x + 0.5) * PRACTICE_CELL,
      y: PRACTICE_PAD + (PRACTICE_N - 1 - y + 0.5) * PRACTICE_CELL
    };
  }

  function practiceCellFromEvent(ev) {
    const rect = el.practiceBoard.getBoundingClientRect();
    const px = (ev.clientX - rect.left) * (PRACTICE_SIZE / rect.width);
    const py = (ev.clientY - rect.top) * (PRACTICE_SIZE / rect.height);
    const x = Math.floor((px - PRACTICE_PAD) / PRACTICE_CELL);
    const row = Math.floor((py - PRACTICE_PAD) / PRACTICE_CELL);
    const y = PRACTICE_N - 1 - row;
    if (x < 0 || y < 0 || x >= PRACTICE_N || y >= PRACTICE_N) return null;
    return { x: x, y: y };
  }

  function practiceEnsure() {
    if (!practice) {
      practice = { islands: [], wind: 0, started: false, level: null, boat: null, trail: [] };
    }
  }

  function practiceWindOptions() {
    if (el.practiceWind.options.length) return;
    E.COMPASS.forEach((name, i) => {
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = name;
      el.practiceWind.appendChild(o);
    });
  }

  function practiceDrawIsland(ctx, cell) {
    const p = practiceScreen(cell.x, cell.y);
    const r = PRACTICE_CELL * 0.35;
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x + 1.5, p.y + 2, r * 1.02, 0, TAU);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, TAU);
    ctx.fillStyle = '#d8bf83';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90, 70, 38, 0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x - r * 0.15, p.y - r * 0.12, r * 0.5, 0, TAU);
    ctx.fillStyle = '#5f8f5f';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x + r * 0.18, p.y + r * 0.14, r * 0.3, 0, TAU);
    ctx.fillStyle = '#7aaa68';
    ctx.fill();
    ctx.restore();
  }

  /** Semáforo de la maniobra que se va a ejecutar (coincide con los colores del mensaje). */
  function practiceTone(res) {
    if (!res.ok) return 'bad';
    if (res.blocked === 'isla') return 'bad';
    if (res.blocked === 'borde') return 'warn';
    if (res.stalled) return 'warn';
    if (res.speed < 1) return 'warn';
    return 'good';
  }

  // Longitud proporcional al avance real (0 = sin avance, media, una o 1,5 casillas).
  function practiceArrowLength(moved) {
    const cells = Math.max(0, Math.min(1.5, moved || 0));
    return PRACTICE_CELL * (cells === 0 ? 0.62 : 0.55 + cells * 0.62);
  }

  function practiceDrawHeading(ctx) {
    if (!practiceStarted || !practice || !practice.boat) return;
    const b = practice.boat;
    const arrow = practice.arrow || { heading: b.heading, moved: 0.5, tone: 'good' };
    const p = practiceScreen(b.x, b.y);
    const r = PRACTICE_CELL * 0.42;
    const len = practiceArrowLength(arrow.moved);
    const head = PRACTICE_CELL * 0.24;
    const stroke = arrow.tone === 'bad' ? '#e0523f' : (arrow.tone === 'warn' ? '#d9a01f' : '#4e9d6a');
    const fill = arrow.tone === 'bad' ? '#c9432f' : (arrow.tone === 'warn' ? '#e2b03a' : '#6cc48a');
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((arrow.heading * E.ANGLE) * Math.PI / 180);
    const startY = -r * 1.02;
    const endY = startY - len;
    // halo suave para que se lea sobre el mar azul
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, startY);
    ctx.lineTo(0, endY);
    ctx.strokeStyle = 'rgba(4, 20, 28, 0.45)';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, startY);
    ctx.lineTo(0, endY);
    ctx.strokeStyle = fill;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, endY);
    ctx.lineTo(-head * 0.62, endY + head);
    ctx.lineTo(head * 0.62, endY + head);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function practiceDrawBoat(ctx) {
    if (!practice || !practice.boat) return;
    const b = practice.boat;
    const p = practiceScreen(b.x, b.y);
    const r = PRACTICE_CELL * 0.42;
    const ang = (b.heading * E.ANGLE) * Math.PI / 180;
    const info = E.boatInfo(practice.level, b);
    const side = info.tack > 0 ? 1 : -1;
    const mastTipX = side * r * 0.55;
    const mastTipY = -r * 0.55;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);

    // Casco en el mismo sentido que el barco del juego: proa fina y puntiaguda
    // hacia donde navega (hacia arriba en el lienzo) y popa ancha y roma.
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.1);
    ctx.bezierCurveTo(r * 0.42, -r * 0.55, r * 0.47, r * 0.4, r * 0.3, r * 0.9);
    ctx.bezierCurveTo(-r * 0.3, r * 0.9, -r * 0.47, r * 0.4, -r * 0.42, -r * 0.55);
    ctx.bezierCurveTo(-r * 0.4, -r * 0.8, -r * 0.16, -r * 1.0, 0, -r * 1.1);
    ctx.closePath();
    ctx.fillStyle = '#fffdf4';
    ctx.fill();
    ctx.strokeStyle = '#263a30';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Cubierta de madera.
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.78);
    ctx.bezierCurveTo(r * 0.26, -r * 0.4, r * 0.28, r * 0.3, r * 0.18, r * 0.62);
    ctx.bezierCurveTo(-r * 0.18, r * 0.62, -r * 0.28, r * 0.3, -r * 0.26, -r * 0.4);
    ctx.bezierCurveTo(-r * 0.2, -r * 0.62, -r * 0.08, -r * 0.74, 0, -r * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#b58d58';
    ctx.fill();

    // Bañera en popa y caña.
    ctx.beginPath();
    ctx.rect(-r * 0.16, r * 0.42, r * 0.32, r * 0.26);
    ctx.fillStyle = '#bda77f';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, r * 0.68);
    ctx.lineTo(0, r * 0.95);
    ctx.strokeStyle = '#4b3a22';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (b.mainUp !== false) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(mastTipX, mastTipY);
      ctx.quadraticCurveTo(side * r * 0.55, r * 0.2, side * r * 0.24, r * 0.72);
      ctx.closePath();
      ctx.fillStyle = 'rgba(246, 217, 140, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(90, 67, 38, 0.9)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    if (b.jibUp !== false && !b.spi) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(mastTipX, mastTipY);
      ctx.quadraticCurveTo(side * r * 0.24, -r * 0.82, 0, -r * 0.9);
      ctx.closePath();
      ctx.fillStyle = 'rgba(213, 239, 247, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(53, 126, 145, 0.9)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    if (b.spi) {
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.02);
      ctx.bezierCurveTo(side * r * 1.55, -r * 0.72, side * r * 1.5, r * 0.28, 0, r * 0.5);
      ctx.bezierCurveTo(side * r * 0.45, r * 0.25, side * r * 0.3, -r * 0.5, 0, -r * 1.02);
      ctx.closePath();
      ctx.fillStyle = 'rgba(238, 156, 69, 0.96)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(126, 64, 25, 0.9)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(mastTipX, mastTipY);
    ctx.strokeStyle = '#3b2c1b';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(side * r * 0.24, r * 0.72);
    ctx.strokeStyle = '#5b4428';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // La veleta queda siempre en la punta del mástil.
    const rel = E.angleDelta(b.heading * E.ANGLE, info.apparent.fromAngle) * Math.PI / 180;
    const vx = Math.sin(rel);
    const vy = -Math.cos(rel);
    const vaneLen = r * 0.45;
    ctx.translate(mastTipX, mastTipY);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vx * vaneLen, vy * vaneLen);
    ctx.strokeStyle = '#eafcf5';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(vx * vaneLen, vy * vaneLen);
    ctx.lineTo(vx * vaneLen - vx * 3.5 - vy * 3, vy * vaneLen - vy * 3.5 + vx * 3);
    ctx.lineTo(vx * vaneLen - vx * 4 + vy * 3, vy * vaneLen - vy * 4 - vx * 3);
    ctx.closePath();
    ctx.fillStyle = '#e36a55';
    ctx.fill();
    ctx.strokeStyle = '#fff7e8';
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawPractice(now) {
    const canvas = el.practiceBoard;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const wind = practiceStarted && practice.level
      ? practice.level.windFrom
      : Number(el.practiceWind.value) || 0;
    const windAngle = E.angleOf(wind) * Math.PI / 180;
    const phase = practiceStarted ? ((now || performance.now()) / 20) % 28 : 0;

    ctx.clearRect(0, 0, PRACTICE_SIZE, PRACTICE_SIZE);
    const bg = ctx.createLinearGradient(0, 0, PRACTICE_SIZE, PRACTICE_SIZE);
    bg.addColorStop(0, '#0d3a4b');
    bg.addColorStop(1, '#082936');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, PRACTICE_SIZE, PRACTICE_SIZE);

    ctx.save();
    ctx.beginPath();
    ctx.rect(PRACTICE_PAD, PRACTICE_PAD,
      PRACTICE_CELL * PRACTICE_N, PRACTICE_CELL * PRACTICE_N);
    ctx.clip();
    // líneas de viento móviles
    ctx.translate(PRACTICE_SIZE / 2, PRACTICE_SIZE / 2);
    ctx.rotate(windAngle + Math.PI / 2);
    ctx.setLineDash([16, 12]);
    ctx.lineDashOffset = -phase;
    ctx.strokeStyle = 'rgba(201, 238, 246, 0.4)';
    ctx.lineWidth = 1.4;
    for (let y = -PRACTICE_SIZE; y <= PRACTICE_SIZE; y += 88) {
      ctx.beginPath();
      ctx.moveTo(-PRACTICE_SIZE, y);
      ctx.lineTo(PRACTICE_SIZE, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    ctx.strokeStyle = 'rgba(214, 236, 238, 0.27)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= PRACTICE_N; i++) {
      const q = PRACTICE_PAD + i * PRACTICE_CELL;
      ctx.beginPath();
      ctx.moveTo(q, PRACTICE_PAD);
      ctx.lineTo(q, PRACTICE_PAD + PRACTICE_CELL * PRACTICE_N);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(PRACTICE_PAD, q);
      ctx.lineTo(PRACTICE_PAD + PRACTICE_CELL * PRACTICE_N, q);
      ctx.stroke();
    }

    // etiquetas de coordenadas
    ctx.fillStyle = 'rgba(214, 238, 240, 0.62)';
    ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let x = 0; x < PRACTICE_N; x++) {
      ctx.fillText(E.colLetter(x),
        PRACTICE_PAD + (x + 0.5) * PRACTICE_CELL,
        PRACTICE_PAD + PRACTICE_CELL * PRACTICE_N + 17);
    }
    ctx.textAlign = 'right';
    for (let y = 0; y < PRACTICE_N; y++) {
      ctx.fillText(String(y + 1),
        PRACTICE_PAD - 12,
        PRACTICE_PAD + (PRACTICE_N - 1 - y + 0.5) * PRACTICE_CELL);
    }

    for (const cell of practice.islands) practiceDrawIsland(ctx, cell);

    if (!practiceStarted) {
      const start = practiceScreen(7, 7);
      ctx.beginPath();
      ctx.arc(start.x, start.y, PRACTICE_CELL * 0.25, 0, TAU);
      ctx.strokeStyle = 'rgba(201, 162, 77, 0.75)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      if (practice.trail.length > 1) {
        ctx.beginPath();
        const first = practiceScreen(practice.trail[0].x, practice.trail[0].y);
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < practice.trail.length; i++) {
          const p = practiceScreen(practice.trail[i].x, practice.trail[i].y);
          ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = 'rgba(232, 240, 225, 0.22)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      practiceDrawBoat(ctx);
      practiceDrawHeading(ctx);
    }
  }

  function setPracticeMessage(text, tone) {
    if (!el.practiceMessage) return;
    el.practiceMessage.className = 'practice-message' + (tone ? ' ' + tone : '');
    el.practiceMessage.textContent = text;
  }

  function practiceOrder() {
    return {
      maniobra: el.practiceManiobra.value,
      rumbo: el.practiceRumbo.value,
      ajuste: el.practiceAjuste.value,
      vela: el.practiceVela.value,
      foque: el.practiceFoque.value,
      spi: !!(el.practiceSpi && el.practiceSpi.checked)
    };
  }

  function practiceSetArrow(heading, moved, tone) {
    if (!practice) return;
    practice.arrow = {
      heading: heading,
      moved: moved,
      turn: practice.turn || 0,
      tone: tone || 'good'
    };
  }

  // Estado de la flecha de práctica, para pruebas y depuración.
  if (typeof window !== 'undefined') {
    window.__practice = {
      arrow: () => (practice && practice.arrow ? Object.assign({}, practice.arrow) : null),
      boat: () => (practice && practice.boat ? Object.assign({}, practice.boat) : null)
    };
  }

  function practicePreview() {
    if (!practiceStarted || !practice || !practice.boat) return;
    const order = practiceOrder();
    const res = E.resolveOrder(practice.level, practice.boat, order);
    const info = res.after;
    const tone = practiceTone(res);
    // La flecha muestra siempre hacia dónde y cuánto va a avanzar el barco
    // con la orden tal como está en los menús, antes de pulsar Mover.
    if (!res.ok) {
      const first = res.messages.find((m) => m.type === 'bad');
      setPracticeMessage(first ? first.text : 'Orden imposible.', tone);
      practiceSetArrow(info.heading, 0, tone);
    } else if (res.blocked === 'isla') {
      setPracticeMessage('¡Isla en el rumbo! El barco no avanza.', tone);
      practiceSetArrow(info.heading, 0, tone);
    } else if (res.blocked === 'borde') {
      setPracticeMessage('Borde del tablero: el barco no puede avanzar así. Cambia la orden.', tone);
      practiceSetArrow(info.heading, 0, tone);
    } else if (res.stalled) {
      setPracticeMessage('El barco no avanza en este rumbo: corrige la proa.', tone);
      practiceSetArrow(info.heading, 0, tone);
    } else if (order.spi && !info.spi) {
      setPracticeMessage('El spi solo se usa en aleta y con la mayor cazada; se arriará.', tone);
      practiceSetArrow(info.heading, res.moved, tone);
    } else {
      const dest = E.coordLabel(res.state.x, res.state.y);
      const tramo = res.moved === 1.5 ? '1,5 casillas' : (res.moved === 1 ? '1 casilla' : 'media casilla');
      const texto = (info.pos ? info.pos.label : 'Rumbo') + ' · ' + tramo +
        ' al ' + info.headingName + '. Quedarás en ' + dest + '.';
      setPracticeMessage(texto, tone);
      practiceSetArrow(info.heading, res.moved, tone);
    }
    drawPractice();
  }

  // ¿Con estas opciones se puede levantar el spi (aleta y mayor cazada)? Se usa
  // tras aplicar una orden. Si no procede, se quita el interruptor y se vuelve
  // a izar el foque, como dice el mensaje de aviso.
  function practiceSpiAplicable(order, boat) {
    if (!order.spi) return false;
    const res = E.resolveOrder(practice.level, boat || practice.boat, order);
    return !!(res.ok && res.after && res.after.spi);
  }

  /*
   * Pulsar Mover: se relee el formulario y se ejecuta UN paso. Después, la
   * flecha no se queda mirando al pasado: con el barco ya girado se vuelven a
   * leer los menús y se recalcula hacia dónde avanzará al pulsar Mover otra vez.
   */
  function practiceExecute() {
    if (!practiceStarted || !practice || !practice.boat) return;
    const order = practiceOrder();
    const res = E.applyTurn(practice.level, practice.boat, order);
    const resolved = res.resolved || {};
    let aviso = '';
    let tone = 'good';
    let spiAjustado = '';

    if (res.outcome === 'isla' || resolved.blocked === 'isla') {
      aviso = '¡Isla en el rumbo! El barco no avanza. Cambia de rumbo.';
      tone = 'bad';
    } else if (!resolved.ok) {
      const first = (resolved.messages || []).find((m) => m.type === 'bad');
      aviso = first ? first.text : 'Orden imposible.';
      tone = 'bad';
    } else {
      practice.boat = res.boat;
      practice.turn = res.turn;
      practice.trail.push({ x: res.boat.x, y: res.boat.y });
      if (practice.trail.length > 80) practice.trail.shift();
      tone = practiceTone(resolved);
      if (resolved.blocked === 'borde') {
        aviso = 'Borde del tablero: el barco se queda donde está.';
      }
      // Virar y trasluchar son maniobras de ESTE movimiento. Si se quedaran
      // marcadas, la vista previa del paso siguiente volvería a virar o
      // trasluchar y la flecha señalaría de nuevo hacia la dirección anterior.
      if (order.maniobra === 'virar' || order.maniobra === 'trasluchar') {
        el.practiceManiobra.value = 'ninguna';
      }
    }

    // El spi solo vale en aleta con la mayor cazada: si el interruptor queda
    // cerrado y la situación (rumbo nuevo) ya no lo admite, se arria solo.
    if (el.practiceSpi.checked && !practiceSpiAplicable(order, practice.boat)) {
      el.practiceSpi.checked = false;
      spiAjustado = 'Spi arriado: solo sirve en aleta con la mayor cazada. Foque izado de nuevo.';
      if (practice.boat.spi) {
        practice.boat.spi = false;
        practice.boat.jibUp = true;
      }
    }

    // Releer la selección y anticipar el siguiente paso con el barco ya girado:
    // la flecha sale de la nueva proa y muestra dirección, avance y color de
    // la orden que se aplicaría si se volviera a pulsar Mover.
    const next = practiceOrder();
    const prev = E.resolveOrder(practice.level, practice.boat, next);
    const ahead = prev.after && prev.after.heading != null ? prev.after.heading : practice.boat.heading;
    practiceSetArrow(ahead, prev.ok && !prev.blocked ? prev.moved : 0, practiceTone(prev));
    if (!aviso && practice.boat) {
      const info = E.boatInfo(practice.level, practice.boat);
      const tramo = res.moved === 1.5 ? '1,5 casillas' : (res.moved === 1 ? '1 casilla' : 'media casilla');
      aviso = 'Has avanzado ' + tramo + ' al ' + info.headingName +
        '. Ahora estás en ' + E.coordLabel(practice.boat.x, practice.boat.y) + '.';
    }
    setPracticeMessage(aviso, tone);
    if (spiAjustado) {
      // El aviso del spi tiene prioridad si no hubo un error mayor.
      if (tone === 'good' || tone === 'warn') setPracticeMessage(spiAjustado, 'warn');
    }
    drawPractice();
  }

  function setPracticeSpi(on) {
    if (!practiceStarted || !practice || !practice.boat) {
      if (el.practiceSpi) el.practiceSpi.checked = false;
      return;
    }
    if (on) {
      practice.boat.spi = true;
      practice.boat.jibUp = false;
      practice.boat.trim = 'cazada';
      el.practiceVela.value = 'cazar';
      setPracticeMessage('Spi armado: foque guardado y mayor cazada. Solo sirve en aleta.', 'good');
    } else {
      practice.boat.spi = false;
      practice.boat.jibUp = true;
      setPracticeMessage('Spi arriado. Foque izado de nuevo.', 'good');
    }
    el.practiceSpi.checked = on;
    practicePreview();
    drawPractice();
  }

  function practiceFrame(now) {
    if (!el.modalPractice.open) {
      practiceRaf = 0;
      return;
    }
    if (practiceStarted) drawPractice(now);
    practiceRaf = requestAnimationFrame(practiceFrame);
  }

  function ensurePracticeLoop() {
    if (!practiceRaf) practiceRaf = requestAnimationFrame(practiceFrame);
  }

  function startPractice() {
    practiceEnsure();
    practice.wind = Number(el.practiceWind.value) || 0;
    const heading = E.normIdx(practice.wind + 4);
    const level = {
      board: { w: PRACTICE_N, h: PRACTICE_N },
      start: { x: 7, y: 7, heading: heading, trim: 'larga', jib: 'largado' },
      target: { x: -1, y: -1 },
      windFrom: practice.wind,
      windSpeed: 12,
      islands: practice.islands.map((p) => ({ x: p.x, y: p.y })),
      swimmer: null,
      swimmers: [],
      windShifts: [],
      maxTurns: 999999,
      recipe: []
    };
    const boat = E.createBoat(level);
    boat.mainUp = true;
    boat.jibUp = true;
    boat.spi = false;
    boat.trim = 'larga';
    boat.jib = 'largado';
    practice.level = level;
    practice.boat = boat;
    practice.turn = 0;
    practice.trail = [{ x: 7, y: 7 }];
    practice.arrow = { heading: boat.heading, moved: 0.5, turn: 0, tone: 'good' };
    practiceStarted = true;
    el.practiceSetup.hidden = true;
    el.practicePlay.hidden = false;
    el.practiceHint.textContent = 'Construcción cerrada. Navega libremente: no hay meta ni límite de tiempo.';
    el.practiceWindLabel.textContent = E.COMPASS[practice.wind];
    el.practiceManiobra.value = 'ninguna';
    el.practiceRumbo.value = 'mantener';
    el.practiceAjuste.value = 'mantener';
    el.practiceVela.value = 'mantener';
    el.practiceFoque.value = 'mantener';
    el.practiceSpi.checked = false;
    ensurePracticeLoop();
    practicePreview();
    drawPractice();
  }

  function editPractice() {
    practiceStarted = false;
    if (practice) {
      practice.started = false;
      practice.level = null;
      practice.boat = null;
      practice.trail = [];
      practice.arrow = null;
    }
    el.practiceSetup.hidden = false;
    el.practicePlay.hidden = true;
    el.practiceSpi.checked = false;
    el.practiceHint.textContent = 'Haz clic o arrastra sobre las casillas para poner o quitar islas.';
    if (practice) el.practiceWind.value = String(practice.wind);
    drawPractice();
  }

  function resetPracticeBoat() {
    if (!practiceStarted || !practice) return;
    const heading = E.normIdx(practice.wind + 4);
    const boat = E.createBoat(practice.level);
    boat.mainUp = true;
    boat.jibUp = true;
    boat.spi = false;
    boat.trim = 'larga';
    boat.jib = 'largado';
    boat.heading = heading;
    practice.boat = boat;
    practice.turn = 0;
    practice.trail = [{ x: 7, y: 7 }];
    practice.arrow = { heading: heading, moved: 0.5, turn: 0, tone: 'good' };
    el.practiceSpi.checked = false;
    setPracticeMessage('Barco colocado de nuevo en el centro.', 'good');
    practicePreview();
    drawPractice();
  }

  function openPractice() {
    practiceEnsure();
    practiceWindOptions();
    el.practiceWind.value = String(practice.wind || 0);
    practiceStarted = false;
    el.practiceSetup.hidden = false;
    el.practicePlay.hidden = true;
    el.practiceSpi.checked = false;
    el.practiceHint.textContent = 'Haz clic o arrastra sobre las casillas para poner o quitar islas.';
    el.practiceCount.textContent = practice.islands.length + ' islas · tablero 15 × 15';
    drawPractice();
    openDialog(el.modalPractice);
    ensurePracticeLoop();
  }

  function togglePracticeIsland(cell, add) {
    if (!cell || (cell.x === 7 && cell.y === 7)) return;
    const idx = practice.islands.findIndex((p) => p.x === cell.x && p.y === cell.y);
    if (add && idx < 0) practice.islands.push({ x: cell.x, y: cell.y });
    if (!add && idx >= 0) practice.islands.splice(idx, 1);
    el.practiceCount.textContent = practice.islands.length + ' islas · tablero 15 × 15';
    drawPractice();
  }

  function initPracticeEvents() {
    el.practice.addEventListener('click', openPractice);
    el.practiceWind.addEventListener('change', () => {
      if (!practice) return;
      practice.wind = Number(el.practiceWind.value) || 0;
      drawPractice();
    });
    el.practiceClear.addEventListener('click', () => {
      practiceEnsure();
      practice.islands = [];
      el.practiceCount.textContent = '0 islas · tablero 15 × 15';
      drawPractice();
    });
    el.practiceStart.addEventListener('click', startPractice);
    el.practiceGo.addEventListener('click', practiceExecute);
    el.practiceEdit.addEventListener('click', editPractice);
    el.practiceReset.addEventListener('click', resetPracticeBoat);
    el.practiceSpi.addEventListener('change', () => setPracticeSpi(el.practiceSpi.checked));
    [el.practiceManiobra, el.practiceRumbo, el.practiceAjuste, el.practiceVela, el.practiceFoque]
      .forEach((s) => s.addEventListener('change', practicePreview));
    el.practiceBoard.addEventListener('pointerdown', (ev) => {
      if (practiceStarted) return;
      practiceEnsure();
      const cell = practiceCellFromEvent(ev);
      if (!cell) return;
      const exists = practice.islands.some((p) => p.x === cell.x && p.y === cell.y);
      practicePaint = exists ? 'remove' : 'add';
      togglePracticeIsland(cell, practicePaint === 'add');
      if (el.practiceBoard.setPointerCapture) el.practiceBoard.setPointerCapture(ev.pointerId);
      ev.preventDefault();
    });
    el.practiceBoard.addEventListener('pointermove', (ev) => {
      if (!practicePaint || practiceStarted) return;
      const cell = practiceCellFromEvent(ev);
      if (cell) togglePracticeIsland(cell, practicePaint === 'add');
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((name) => {
      el.practiceBoard.addEventListener(name, () => { practicePaint = null; });
    });
  }

  function init() {
    if (!canvas.getContext) {
      showToast('Tu navegador no soporta canvas.');
      return;
    }
    new ResizeObserver(() => { view.dirty = true; }).observe(el.wrap);
    window.addEventListener('resize', () => { view.dirty = true; });

    el.form.addEventListener('submit', playOrder);
    [el.maniobra, el.rumbo, el.ajuste, el.vela, el.foque].forEach((s) => {
      s.addEventListener('change', updatePreview);
    });
    el.btnMain.addEventListener('click', toggleMain);
    el.btnJib.addEventListener('click', toggleJib);

    el.spi.addEventListener('change', () => {
      if (!state || state.status !== 'playing' || state.animating) {
        if (state) el.spi.checked = !!state.boat.spi;
        return;
      }
      if (el.spi.checked) {
        if (!state.boat.mainUp) {
          el.spi.checked = false;
          showToast('Iza la vela mayor antes de izar el spi.');
        } else if (state.boat.jibUp) {
          el.spi.checked = false;
          showToast('Arria el foque antes de izar el spi.');
        } else {
          state.boat.spi = true;
          state.boat.trim = 'cazada';
          el.vela.value = 'cazar';
          showToast('Spi izado: foque guardado y mayor cazada.');
        }
      } else {
        state.boat.spi = false;
        showToast('Spi arriado.');
      }
      updateUI();
      updatePreview();
    });

    el.timerToggle.addEventListener('change', () => {
      if (!state || state.race) return;
      progress.timers[state.level.id] = el.timerToggle.checked;
      saveProgress();
      if (el.timerToggle.checked) startTimer();
      else stopTimer();
      updateTimerUI();
    });

    el.hint.addEventListener('click', giveHint);
    el.restart.addEventListener('click', () => {
      if (!state || state.animating) return;
      if (state.race) { startRace(state.race.gate); return; }
      if (state.status === 'won' && state.level.id < LEVELS.length) startLevel(state.level.id + 1);
      else startLevel(state.level.id);
    });
    el.map.addEventListener('click', openMap);
    el.help.addEventListener('click', () => openDialog(el.modalHelp));
    el.j80.addEventListener('click', openJ80);
    initPracticeEvents();
    el.school.addEventListener('click', openSchool);
    document.querySelectorAll('[data-school]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDialog(el.modalSchool);
        if (btn.dataset.school === 'timon') openTiller();
        else if (btn.dataset.school === 'nudos') openKnots();
        else openTheory();
      });
    });
    el.theoryNext.addEventListener('click', nextTheory);
    el.knotNext.addEventListener('click', nextKnot);
    document.querySelectorAll('[data-tiller]').forEach((btn) => {
      btn.addEventListener('click', () => answerTiller(btn.dataset.tiller));
    });
    el.tillerNext.addEventListener('click', nextTiller);
    el.tillerSkip.addEventListener('click', skipTiller);
    el.modalTiller.addEventListener('close', () => {
      if (!tillerFinished) {
        progress.tillerSeen = true;
        saveProgress();
      }
    });

    renderJ80Chips();
    document.querySelectorAll('#j80-svg .part').forEach((part) => {
      const activate = () => selectJ80Part(part.dataset.part);
      part.addEventListener('click', activate);
      part.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          activate();
        }
      });
    });

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeDialog(byId(btn.dataset.close)));
    });

    [el.modalHelp, el.modalMap, el.modalJ80, el.modalTiller, el.modalSchool,
      el.modalTheory, el.modalKnots, el.modalPractice, el.modalResult].forEach((dialog) => {
      dialog.addEventListener('click', (ev) => {
        if (ev.target === dialog) dialog.close();
      });
    });

    el.resultBody.addEventListener('click', (ev) => {
      const theoryBtn = ev.target.closest('[data-result-theory][data-result-option]');
      if (theoryBtn) {
        answerResultTheory(theoryBtn);
        return;
      }
      const btn = ev.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const currentId = state ? state.level.id : 1;
      closeDialog(el.modalResult);
      if (act === 'race-next') {
        startLevel(Number(btn.dataset.level));
      } else if (act === 'race-retry') {
        const gate = Object.keys(RACE_GATES).map((k) => RACE_GATES[k])
          .find((g) => g.key === btn.dataset.race);
        if (gate) startRace(gate);
      } else if (act === 'retry') startLevel(currentId);
      else if (act === 'next') startLevel(Math.min(LEVELS.length, currentId + 1));
      else if (act === 'map') openMap();
    });

    el.freeMode.addEventListener('change', () => {
      progress.free = el.freeMode.checked;
      saveProgress();
      renderMap();
      updateUI();
    });

    el.resetProgress.addEventListener('click', () => {
      if (!window.confirm('¿Borrar todo el progreso y empezar desde el nivel 1?')) return;
      progress = defaultProgress();
      ensureMobAssignment();
      saveProgress();
      closeDialog(el.modalMap);
      startLevel(1);
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        [el.modalHelp, el.modalMap, el.modalJ80, el.modalTiller, el.modalSchool,
          el.modalTheory, el.modalKnots, el.modalResult].forEach(closeDialog);
      }
    });
    document.addEventListener('keydown', handleCheatKey);

    let startId = progress.lastLevel;
    ensureMobAssignment();
    if (!isUnlocked(startId)) startId = 1;
    const params = new URLSearchParams(window.location.search);
    const urlLevel = Number(params.get('level'));
    if (urlLevel >= 1 && urlLevel <= LEVELS.length) startId = urlLevel;
    if (params.get('free') === '1') {
      progress.free = true;
      saveProgress();
    }

    startLevel(startId);
    layout();
    requestAnimationFrame(frame);

    window.__regata = {
      startLevel: startLevel,
      getState: () => state,
      getProgress: () => progress,
      engine: E,
      levels: LEVELS,
      openMap: openMap,
      boatScreen: () => {
        if (!state) return null;
        const s = screen(state.boat.x, state.boat.y);
        const r = el.board.getBoundingClientRect();
        return { x: s.x + r.left, y: s.y + r.top, cell: view.cell };
      }
    };
  }

  init();
})();
