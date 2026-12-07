// Integração Health Connect (Android nativo via Capacitor) + Balança Fitdays

window.HealthBridge = (function () {
  const STORAGE_KEY = 'nutriguide_health_v1';

  function loadHealthState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      lastSync: null,
      connected: false,
      todaySteps: 0,
      stepsSource: null,
      activeCaloriesKcal: 0,
      lastSleepHours: null,
      workouts: [],
      history: [Object.assign({}, window.USER_PROFILE.baselineFitdays)]
    };
  }

  function saveHealthState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function getPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.HealthConnect) || null;
  }

  function isNativeAvailable() {
    return !!getPlugin();
  }

  function getLatestBody(state) {
    const hist = state.history || [];
    if (!hist.length) return window.USER_PROFILE.baselineFitdays;
    return hist[hist.length - 1];
  }

  function calcBmi(weightKg) {
    const h = (window.USER_PROFILE.heightCm || 176) / 100;
    return Math.round((weightKg / (h * h)) * 10) / 10;
  }

  async function syncFromHealthConnect() {
    const plugin = getPlugin();
    if (!plugin) {
      return {
        ok: false,
        native: false,
        message: 'Abra o app instalado (APK Android) para sincronizar direto com o Health Connect / Fitdays. No navegador, use "Registrar Fitdays".'
      };
    }

    try {
      const avail = await plugin.isAvailable();
      if (!avail.available) {
        return { ok: false, native: true, message: avail.reason || 'Health Connect indisponível neste aparelho.' };
      }

      const perm = await plugin.requestPermissions();
      if (!perm.granted) {
        return { ok: false, native: true, message: 'Permissões do Health Connect não concedidas.' };
      }

      const data = await plugin.syncData({ daysBack: 14 });
      const state = loadHealthState();
      state.connected = true;
      state.lastSync = new Date().toISOString();

      if (typeof data.todaySteps === 'number') {
        state.todaySteps = data.todaySteps;
        state.stepsSource = data.stepsSource || 'Health Connect';
      }
      if (typeof data.todayActiveCaloriesKcal === 'number') {
        state.activeCaloriesKcal = Math.round(data.todayActiveCaloriesKcal);
      }
      if (typeof data.lastSleepHours === 'number') {
        state.lastSleepHours = data.lastSleepHours;
      }
      if (Array.isArray(data.workouts)) {
        state.workouts = data.workouts.slice(0, 10);
      }

      // Atualiza composição corporal (Fitdays -> Health Connect)
      if (typeof data.latestWeightKg === 'number' && data.latestWeightKg > 30) {
        const prev = getLatestBody(state);
        const w = Math.round(data.latestWeightKg * 10) / 10;
        const bf = typeof data.latestBodyFatPct === 'number' ? Math.round(data.latestBodyFatPct * 10) / 10 : prev.bodyFatPct;
        const lean = typeof data.latestLeanMassKg === 'number'
          ? Math.round(data.latestLeanMassKg * 10) / 10
          : Math.round((w * (1 - bf / 100)) * 10) / 10;
        const bone = typeof data.latestBoneMassKg === 'number' ? Math.round(data.latestBoneMassKg * 10) / 10 : prev.boneMassKg;
        const waterPct = typeof data.latestWaterPct === 'number'
          ? Math.round(data.latestWaterPct * 10) / 10
          : (typeof data.latestWaterMassKg === 'number' ? Math.round((data.latestWaterMassKg / w) * 1000) / 10 : prev.waterPct);
        const bmr = typeof data.latestBmrKcal === 'number' && data.latestBmrKcal > 800
          ? Math.round(data.latestBmrKcal)
          : Math.round(10 * w + 6.25 * window.USER_PROFILE.heightCm - 5 * window.USER_PROFILE.age + 5);

        const dateStr = (data.latestWeightTime || new Date().toISOString()).slice(0, 10);
        const entry = {
          date: dateStr,
          source: data.bodySource || 'Health Connect (Fitdays)',
          weightKg: w,
          bmi: calcBmi(w),
          bodyFatPct: bf,
          fatMassKg: Math.round((w * (bf / 100)) * 10) / 10,
          leanMassKg: lean,
          muscleMassKg: Math.round(Math.max(0, lean - bone) * 10) / 10,
          boneMassKg: bone,
          waterPct: waterPct,
          visceralFat: prev.visceralFat,
          bmrKcal: bmr,
          bodyAge: prev.bodyAge
        };

        const idx = state.history.findIndex((h) => h.date === dateStr);
        if (idx >= 0) state.history[idx] = entry;
        else state.history.push(entry);
        state.history.sort((a, b) => a.date.localeCompare(b.date));
      }

      saveHealthState(state);
      return { ok: true, native: true, state, message: 'Sincronizado com Health Connect / Fitdays!' };
    } catch (err) {
      return { ok: false, native: true, message: 'Erro ao sincronizar: ' + (err && err.message ? err.message : err) };
    }
  }

  function addManualFitdaysEntry(payload) {
    const state = loadHealthState();
    const prev = getLatestBody(state);
    const w = parseFloat(payload.weightKg);
    if (!w || w < 30 || w > 250) return null;

    const bf = payload.bodyFatPct ? parseFloat(payload.bodyFatPct) : prev.bodyFatPct;
    const waterPct = payload.waterPct ? parseFloat(payload.waterPct) : prev.waterPct;
    const visceral = payload.visceralFat ? parseFloat(payload.visceralFat) : prev.visceralFat;
    const lean = payload.leanMassKg ? parseFloat(payload.leanMassKg) : Math.round((w * (1 - bf / 100)) * 10) / 10;
    const bone = prev.boneMassKg || 3.5;
    const bmr = Math.round(10 * w + 6.25 * window.USER_PROFILE.heightCm - 5 * window.USER_PROFILE.age + 5);
    const dateStr = payload.date || new Date().toISOString().slice(0, 10);

    const entry = {
      date: dateStr,
      source: 'Fitdays (Manual)',
      weightKg: Math.round(w * 10) / 10,
      bmi: calcBmi(w),
      bodyFatPct: Math.round(bf * 10) / 10,
      fatMassKg: Math.round((w * (bf / 100)) * 10) / 10,
      leanMassKg: Math.round(lean * 10) / 10,
      muscleMassKg: Math.round(Math.max(0, lean - bone) * 10) / 10,
      boneMassKg: bone,
      waterPct: Math.round(waterPct * 10) / 10,
      visceralFat: Math.round(visceral * 10) / 10,
      bmrKcal: bmr,
      bodyAge: prev.bodyAge
    };

    const idx = state.history.findIndex((h) => h.date === dateStr);
    if (idx >= 0) state.history[idx] = entry;
    else state.history.push(entry);
    state.history.sort((a, b) => a.date.localeCompare(b.date));
    saveHealthState(state);
    return state;
  }

  function renderWeightChartSVG(history) {
    if (!history || history.length === 0) return '';
    const pts = history.slice(-12);
    const W = 320, H = 120, padX = 28, padY = 18;
    const weights = pts.map((p) => p.weightKg);
    const minW = Math.min(...weights) - 1;
    const maxW = Math.max(...weights) + 1;
    const range = Math.max(2, maxW - minW);

    const coords = pts.map((p, i) => {
      const x = pts.length === 1 ? W / 2 : padX + (i / (pts.length - 1)) * (W - padX * 2);
      const y = H - padY - ((p.weightKg - minW) / range) * (H - padY * 2);
      return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, w: p.weightKg, d: p.date.slice(5) };
    });

    const poly = coords.map((c) => `${c.x},${c.y}`).join(' ');
    // Linha de média móvel (suavização 7d) para filtrar retenção hídrica
    const maCoords = pts.map((p, i) => {
      const slice = pts.slice(Math.max(0, i - 6), i + 1);
      const avg = slice.reduce((s, x) => s + x.weightKg, 0) / slice.length;
      const x = coords[i].x;
      const y = H - padY - ((avg - minW) / range) * (H - padY * 2);
      return `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`;
    }).join(' ');
    const circles = coords.map((c) =>
      `<circle cx="${c.x}" cy="${c.y}" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>
       <text x="${c.x}" y="${c.y - 8}" text-anchor="middle" font-size="9" font-weight="600" fill="var(--text)">${c.w}</text>
       <text x="${c.x}" y="${H - 3}" text-anchor="middle" font-size="8" fill="var(--muted)">${c.d}</text>`
    ).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" class="trend-svg" role="img" aria-label="Evolução de peso">
        <line x1="${padX}" y1="${H - padY}" x2="${W - padX}" y2="${H - padY}" stroke="var(--border)" stroke-width="1"/>
        ${coords.length > 2 ? `<polyline fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round" points="${maCoords}"/>` : ''}
        ${coords.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>` : ''}
        ${circles}
      </svg>
    `;
  }

  return {
    loadHealthState,
    saveHealthState,
    isNativeAvailable,
    getLatestBody,
    syncFromHealthConnect,
    addManualFitdaysEntry,
    renderWeightChartSVG
  };
})();
