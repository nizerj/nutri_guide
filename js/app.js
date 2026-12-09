// NutriGuide v3.0 — Guia Interativo de Dieta (4 Modos, TBCA 5.100+, Compras, Lembretes, Banco Semanal, Suplementos, Cru↔Cozido, Comi Fora, Tendência 7d, Cloud Sync)

(function () {
  const APP_KEY = 'nutriguide_state_v1';
  const APP_VERSION = '3.6.2';
  let uidCounter = 1;

  const SVG = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 7h18M5 7l-2 6a4 4 0 0 0 8 0L9 7M15 7l-2 6a4 4 0 0 0 8 0l-2-6"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    weight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 8v4l2.5 1.5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M3 12h18M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    dna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="M2 9c6.667 6 13.333 0 20 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    barcode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14M21 5v14"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>'
  };

  function makeUid(prefix) {
    uidCounter += 1;
    return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function buildDayFromPlan(planId) {
    const plan = window.DIET_PLANS[planId] || window.DIET_PLANS.sustainable;
    const meals = plan.meals.map((m) => ({
      id: m.id,
      name: m.name,
      time: m.time,
      optionIndex: 0,
      skipped: false,
      marmitaName: null,
      items: m.options[0].items.map((it) => ({
        uid: makeUid(m.id),
        foodId: it.foodId,
        qty: it.qty,
        checked: false,
        userEdited: false
      }))
    }));
    return {
      planId: plan.id,
      waterMl: 0,
      waterLog: [],
      extras: [],
      meals
    };
  }

  function loadAppState() {
    let saved = null;
    try {
      const raw = localStorage.getItem(APP_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    const defaultTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    const state = saved || {
      theme: defaultTheme,
      activePlan: 'sustainable',
      autoRebalance: true,
      useActiveBonus: false,
      hideLactoseDefault: true,
      activeTab: 'today',
      selectedDate: todayKey(),
      days: {},
      marmitas: clone(window.DEFAULT_MARMITAS)
    };

    if (typeof state.hideLactoseDefault === 'undefined') state.hideLactoseDefault = true;
    if (typeof state.useActiveBonus === 'undefined') state.useActiveBonus = false;
    if (typeof state.useWeeklyBank === 'undefined') state.useWeeklyBank = false;
    if (typeof state.weekendReserveKcal === 'undefined') state.weekendReserveKcal = 0;
    if (typeof state.dynamicTmbAdjust === 'undefined') state.dynamicTmbAdjust = false;
    if (!Array.isArray(state.favorites)) {
      state.favorites = ['frango_peito', 'ovo_inteiro', 'arroz_integral', 'batata_doce', 'whey_iso', 'azeite', 'morango', 'iogurte_zl'];
    }
    if (!Array.isArray(state.recentFoods)) state.recentFoods = [];
    if (!Array.isArray(state.supplements)) state.supplements = clone(window.NutriFeatures.DEFAULT_SUPPLEMENTS);
    if (!state.reminders) state.reminders = clone(window.NutriFeatures.DEFAULT_REMINDERS);
    if (!state.shoppingChecked) state.shoppingChecked = {};
    if (!state.customFoods) state.customFoods = {};
    if (typeof state.fastingGoalHours === 'undefined') state.fastingGoalHours = 16;
    // Hidrata produtos escaneados do Open Food Facts na base local
    Object.values(state.customFoods).forEach((cf) => {
      if (cf && cf.id && !window.FOODS[cf.id]) {
        window.FOODS[cf.id] = cf;
        window.FOOD_SEARCH_INDEX.unshift(cf);
      }
    });
    if (!state.days) state.days = {};
    if (!state.marmitas) state.marmitas = clone(window.DEFAULT_MARMITAS);
    if (!state.selectedDate) state.selectedDate = todayKey();
    if (!state.days[state.selectedDate]) {
      state.days[state.selectedDate] = buildDayFromPlan(state.activePlan);
    }
    return state;
  }

  let state = loadAppState();
  let ui = {
    subGroup: 'protein',
    subSearch: '',
    subBaseFood: 'frango_peito',
    subBaseQty: 140,
    subAllGroups: false,
    marmitaSearch: '',
    draftMarmita: null,
    draftFoodSearch: '',
    swapCtx: null,       // { mealId, itemUid, query, allGroups, hideLactose, filterMode }
    addFoodCtx: null,    // { mealId, query, hideLactose, filterMode }
    shopDays: 5,
    shopIncludeMarmitas: false,
    restPortion: 1.0,
    convFoodId: 'frango_peito',
    convQty: 150,
    convDir: 'cookedToRaw',
    scanMealId: 'almoco',
    scanProduct: null,
    scanStream: null,
    scanRaf: null,
    quickLogCtx: null,
    timerInterval: null,
    toastTimer: null
  };

  function stopBarcodeCamera() {
    if (ui.scanRaf) { cancelAnimationFrame(ui.scanRaf); ui.scanRaf = null; }
    if (ui.scanStream) {
      try { ui.scanStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      ui.scanStream = null;
    }
  }

  function recordRecentFood(foodId) {
    if (!foodId || !window.FOODS[foodId]) return;
    state.recentFoods = [foodId, ...(state.recentFoods || []).filter((id) => id !== foodId)].slice(0, 15);
  }

  function computeDayConsumedKcalOnly(dateIso) {
    const d = state.days && state.days[dateIso];
    if (!d) return 0;
    let total = 0;
    (d.meals || []).forEach((meal) => {
      if (meal.skipped) return;
      (meal.items || []).forEach((it) => {
        if (it.checked) total += window.calcItemMacros(it.foodId, it.qty).kcal;
      });
    });
    (d.extras || []).forEach((ex) => { total += ex.kcal || 0; });
    return total;
  }

  function getSupplementStreak() {
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const d = state.days && state.days[iso];
      const count = d && d.supps ? Object.values(d.supps).filter(Boolean).length : 0;
      if (count >= 2) streak += 1;
      else if (i > 0) break;
    }
    return streak;
  }

  function saveState() {
    try {
      localStorage.setItem(APP_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getCurrentDay() {
    if (!state.days[state.selectedDate]) {
      state.days[state.selectedDate] = buildDayFromPlan(state.activePlan);
    }
    return state.days[state.selectedDate];
  }

  function getPlan(planIdOverride) {
    const day = getCurrentDay();
    const pid = planIdOverride || day.planId || state.activePlan;
    return window.DIET_PLANS[pid] || window.DIET_PLANS.sustainable;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ==================== MOTOR DE REBALANCEAMENTO UNIVERSAL ====================
  function sumItemsMacros(items, qtyGetter) {
    return items.reduce((acc, it) => {
      const q = qtyGetter ? qtyGetter(it) : it.qty;
      const m = window.calcItemMacros(it.foodId, q);
      acc.kcal += m.kcal;
      acc.p += m.p;
      acc.c += m.c;
      acc.g += m.g;
      acc.fib += m.fib;
      acc.vitC += m.vitC;
      acc.ca += m.ca;
      acc.zn += m.zn;
      return acc;
    }, { kcal: 0, p: 0, c: 0, g: 0, fib: 0, vitC: 0, ca: 0, zn: 0 });
  }

  function getActiveBonusKcal(plan) {
    if (!state.useActiveBonus || state.selectedDate !== todayKey()) return 0;
    const hs = window.HealthBridge.loadHealthState();
    const extraSteps = Math.max(0, (hs.todaySteps || 0) - (plan.targets.steps || 9000));
    const stepsBonus = Math.round((extraSteps / 1000) * 35);
    const activeBonus = hs.activeCaloriesKcal > 200 ? Math.round((hs.activeCaloriesKcal - 200) * 0.4) : 0;
    return Math.min(350, Math.max(stepsBonus, activeBonus));
  }

  function computeDayView(dateStr) {
    const key = dateStr || state.selectedDate;
    const day = state.days[key] || buildDayFromPlan(state.activePlan);
    const plan = window.DIET_PLANS[day.planId || state.activePlan] || window.DIET_PLANS.sustainable;
    const hs = window.HealthBridge.loadHealthState();
    const bonusKcal = (key === todayKey()) ? getActiveBonusKcal(plan) : 0;
    const tmbDelta = window.NutriFeatures.getDynamicTmbDeltaKcal(state, hs);
    const weeklyBank = (key === state.selectedDate)
      ? window.NutriFeatures.computeWeeklyBank(state, key, computeDayConsumedKcalOnly, getPlan)
      : null;
    const bankDelta = weeklyBank ? weeklyBank.appliedDeltaToday : 0;
    const totalDeltaKcal = bonusKcal + tmbDelta + bankDelta;

    const adjKcal = Math.max(1250, plan.targets.kcal + totalDeltaKcal);
    const targets = {
      kcal: adjKcal,
      p: plan.targets.p,
      c: Math.max(70, plan.targets.c + Math.round((totalDeltaKcal * 0.75) / 4)),
      g: Math.max(25, plan.targets.g + Math.round((totalDeltaKcal * 0.25) / 9)),
      waterMl: plan.targets.waterMl,
      steps: plan.targets.steps,
      bonusKcal,
      tmbDelta,
      bankDelta,
      weeklyBank
    };

    const consumed = { kcal: 0, p: 0, c: 0, g: 0, fib: 0, vitC: 0, ca: 0, zn: 0 };
    let skippedCount = 0;
    let checkedItemsCount = 0;
    let totalActiveItems = 0;
    let hasLactoseToday = false;

    day.meals.forEach((meal) => {
      if (meal.skipped) { skippedCount++; return; }
      meal.items.forEach((it) => {
        totalActiveItems++;
        const f = window.FOODS[it.foodId];
        if (f && f.lactose) hasLactoseToday = true;
        if (it.checked) {
          checkedItemsCount++;
          const m = window.calcItemMacros(it.foodId, it.qty);
          consumed.kcal += m.kcal;
          consumed.p += m.p;
          consumed.c += m.c;
          consumed.g += m.g;
          consumed.fib += m.fib;
          consumed.vitC += m.vitC;
          consumed.ca += m.ca;
          consumed.zn += m.zn;
        }
      });
    });

    (day.extras || []).forEach((ex) => {
      consumed.kcal += ex.kcal || 0;
      consumed.p += ex.p || 0;
      consumed.c += ex.c || 0;
      consumed.g += ex.g || 0;
    });

    const pendingScalable = { kcal: 0, p: 0, c: 0, g: 0 };
    const pendingFixed = { kcal: 0, p: 0, c: 0, g: 0 };
    let pendingItemsCount = 0;

    day.meals.forEach((meal) => {
      if (meal.skipped) return;
      meal.items.forEach((it) => {
        if (it.checked) return;
        pendingItemsCount++;
        const f = window.FOODS[it.foodId];
        const m = window.calcItemMacros(it.foodId, it.qty);
        const isFreeVeg = !f || f.group === 'veg';
        if (isFreeVeg || it.userEdited) {
          pendingFixed.kcal += m.kcal;
          pendingFixed.p += m.p;
          pendingFixed.c += m.c;
          pendingFixed.g += m.g;
        } else {
          pendingScalable.kcal += m.kcal;
          pendingScalable.p += m.p;
          pendingScalable.c += m.c;
          pendingScalable.g += m.g;
        }
      });
    });

    const remainingBudget = {
      kcal: Math.max(0, targets.kcal - consumed.kcal - pendingFixed.kcal),
      p: Math.max(0, targets.p - consumed.p - pendingFixed.p),
      c: Math.max(0, targets.c - consumed.c - pendingFixed.c),
      g: Math.max(0, targets.g - consumed.g - pendingFixed.g)
    };

    const rawDeltaKcal = Math.round((consumed.kcal + pendingFixed.kcal + pendingScalable.kcal) - targets.kcal);
    const hasUserVariation = skippedCount > 0
      || (day.extras && day.extras.length > 0)
      || bonusKcal > 0
      || day.meals.some((m) => m.marmitaName || m.items.some((i) => i.userEdited));
    const shouldRebalance = state.autoRebalance && pendingItemsCount > 0 && ((hasUserVariation && Math.abs(rawDeltaKcal) >= 45) || Math.abs(rawDeltaKcal) >= 130);

    function clampScale(v) { return Math.max(0.45, Math.min(1.55, v)); }

    const kcalScale = pendingScalable.kcal > 0 ? clampScale(remainingBudget.kcal / pendingScalable.kcal) : 1;
    const scales = {
      p: pendingScalable.p > 10 ? clampScale((remainingBudget.p / pendingScalable.p) * 0.6 + kcalScale * 0.4) : kcalScale,
      c: pendingScalable.c > 10 ? clampScale((remainingBudget.c / pendingScalable.c) * 0.65 + kcalScale * 0.35) : kcalScale,
      g: pendingScalable.g > 5  ? clampScale((remainingBudget.g / pendingScalable.g) * 0.65 + kcalScale * 0.35) : kcalScale
    };

    const effectiveMap = {};
    let rebalancedCount = 0;

    day.meals.forEach((meal) => {
      if (meal.skipped) return;
      meal.items.forEach((it) => {
        if (it.checked || it.userEdited || !shouldRebalance) {
          effectiveMap[it.uid] = { qty: it.qty, adjusted: false };
          return;
        }
        const f = window.FOODS[it.foodId];
        if (!f || f.group === 'veg') {
          effectiveMap[it.uid] = { qty: it.qty, adjusted: false };
          return;
        }
        const domKey = window.getDominantMacro(f);
        const factor = scales[domKey] || kcalScale;
        const step = (f.unit === 'ml' && f.group === 'fat') ? 1 : 5;
        const minQ = (f.unit === 'ml' && f.group === 'fat') ? 2 : 10;
        const newQty = Math.max(minQ, Math.round((it.qty * factor) / step) * step);
        if (Math.abs(newQty - it.qty) >= step) {
          rebalancedCount++;
          effectiveMap[it.uid] = { qty: newQty, adjusted: true };
        } else {
          effectiveMap[it.uid] = { qty: it.qty, adjusted: false };
        }
      });
    });

    let rebalanceMsg = null;
    if (shouldRebalance && rebalancedCount > 0) {
      if (rawDeltaKcal > 0) {
        rebalanceMsg = {
          type: 'reduce',
          text: `Você está +${rawDeltaKcal} kcal acima do previsto. Reduzimos automaticamente as porções restantes para manter sua meta de ${targets.kcal} kcal.`
        };
      } else {
        const reason = skippedCount > 0 ? `${skippedCount} refeição(ões) pulada(s)` : `saldo livre de ${Math.abs(rawDeltaKcal)} kcal`;
        rebalanceMsg = {
          type: 'boost',
          text: `Detectamos ${reason}. Redistribuímos proteínas e carboidratos nas refeições restantes para bater sua meta sem passar fome.`
        };
      }
    } else if (consumed.kcal > targets.kcal + 60) {
      rebalanceMsg = {
        type: 'warn',
        text: `Meta diária ultrapassada em +${Math.round(consumed.kcal - targets.kcal)} kcal. Priorize proteína magra e salada livre se ainda sentir fome.`
      };
    }

    return {
      day, plan, targets,
      consumed: {
        kcal: Math.round(consumed.kcal),
        p: Math.round(consumed.p),
        c: Math.round(consumed.c),
        g: Math.round(consumed.g),
        fib: Math.round(consumed.fib),
        vitC: Math.round(consumed.vitC),
        ca: Math.round(consumed.ca),
        zn: Math.round(consumed.zn * 10) / 10
      },
      effectiveMap,
      rebalanceMsg,
      hasLactoseToday,
      checkedItemsCount,
      totalActiveItems
    };
  }

  // ==================== RENDERIZAÇÃO PRINCIPAL ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#131c18' : '#edf2ef');
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.innerHTML = state.theme === 'dark' ? SVG.sun : SVG.moon;
  }

  function renderAll() {
    applyTheme();
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === state.activeTab);
    });
    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('active', v.id === `tab-${state.activeTab}`);
    });

    const plan = getPlan();
    const pill = document.getElementById('plan-pill-btn');
    if (pill) {
      const cleanLbl = (plan.shortLabel || plan.name).replace(/^[^\wÀ-ú]+\s*/, '');
      pill.textContent = cleanLbl + ' ▾';
      pill.classList.toggle('super', plan.id === 'super_cutting');
      pill.classList.toggle('cutting', plan.id === 'cutting');
      pill.classList.toggle('maint', plan.id === 'maintenance');
    }

    const bodyNavLabel = document.querySelector('.bottom-nav .nav-btn[data-tab="body"] span:last-child');
    if (bodyNavLabel) bodyNavLabel.textContent = 'Corpo';

    if (state.activeTab === 'today') renderToday();
    else if (state.activeTab === 'meals') renderMealsTab();
    else if (state.activeTab === 'marmitas') renderMarmitas();
    else if (state.activeTab === 'subs') renderSubs();
    else if (state.activeTab === 'body') renderBody();
  }

  function buildMealsChecklistHtml(view) {
    const { day, plan, effectiveMap } = view;
    return day.meals.map((meal) => {
      const planMeal = plan.meals.find((pm) => pm.id === meal.id);
      const mealTotals = sumItemsMacros(meal.items, (it) => (effectiveMap[it.uid] ? effectiveMap[it.uid].qty : it.qty));
      const checkedCount = meal.items.filter((i) => i.checked).length;
      const allChecked = meal.items.length > 0 && checkedCount === meal.items.length;

      const optionsPills = planMeal ? planMeal.options.map((opt, idx) => `
        <button class="opt-pill ${meal.optionIndex === idx && !meal.marmitaName ? 'active' : ''}"
          onclick="NutriApp.selectMealOption('${meal.id}', ${idx})">${opt.label}</button>
      `).join('') : '';

      const itemsHtml = meal.items.map((it) => {
        const f = window.FOODS[it.foodId];
        if (!f) return '';
        const eff = effectiveMap[it.uid] || { qty: it.qty, adjusted: false };
        const m = window.calcItemMacros(it.foodId, eff.qty);
        const qtyBadge = eff.adjusted
          ? `<span class="qty-old">${it.qty}${f.unit}</span> <button class="qty-adj-btn" onclick="event.stopPropagation();NutriApp.editExactQty('${meal.id}','${it.uid}')">${eff.qty}${f.unit}</button>`
          : `<button class="qty-cur-btn" onclick="event.stopPropagation();NutriApp.editExactQty('${meal.id}','${it.uid}')" title="Toque para digitar peso exato">${it.qty}${f.unit}</button>`;

        const lacBadge = f.lactose ? `<span class="chip chip-red">Lactose</span>` : '';
        const cookInfo = window.NutriFeatures.getCookingInfo(it.foodId, eff.qty);
        const cookBadge = cookInfo
          ? `<button class="cook-hint-btn" onclick="event.stopPropagation();NutriApp.openCookingConverterModal('${it.foodId}', ${eff.qty})" title="Conversor Cru ↔ Cozido">${cookInfo.rawQty}g ${cookInfo.rawLabel}</button>`
          : '';

        return `
          <div class="food-row ${it.checked ? 'checked' : ''} ${eff.adjusted ? 'rebalanced' : ''}">
            <button class="check-box ${it.checked ? 'on' : ''}" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')" aria-label="Marcar ${escapeHtml(f.name)}">
              ${it.checked ? SVG.check : ''}
            </button>
            <div class="food-info" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')">
              <div class="food-name">${escapeHtml(f.name)} ${lacBadge}</div>
              <div class="food-sub">${qtyBadge} ${cookBadge} • ${m.kcal} kcal • P ${m.p}g • C ${m.c}g • G ${m.g}g</div>
            </div>
            <div class="food-actions">
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', -1)" title="Diminuir">−</button>
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', 1)" title="Aumentar">+</button>
              <button class="mini-btn swap" onclick="NutriApp.openSwapModal('${meal.id}', '${it.uid}')" title="Trocar ingrediente (TBCA)">⇄</button>
              <button class="mini-btn del" onclick="NutriApp.removeMealItem('${meal.id}', '${it.uid}')" title="Remover alimento">✕</button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <section class="card meal-card ${meal.skipped ? 'skipped' : ''} ${allChecked ? 'completed' : ''}">
          <div class="meal-top">
            <div>
              <div class="meal-title-row">
                <span class="meal-time">${meal.time}</span>
                <h3>${escapeHtml(meal.name)}</h3>
                ${meal.marmitaName ? `<span class="chip chip-amber">${escapeHtml(meal.marmitaName)}</span>` : ''}
              </div>
              <div class="meal-meta">
                ${meal.skipped ? 'Pulada • calorias redistribuídas' : `${mealTotals.kcal} kcal • P ${Math.round(mealTotals.p)}g • C ${Math.round(mealTotals.c)}g • G ${Math.round(mealTotals.g)}g`}
              </div>
            </div>
            <div class="meal-top-btns">
              ${!meal.skipped ? `<button class="icon-pill ${allChecked ? 'done' : ''}" onclick="NutriApp.toggleWholeMeal('${meal.id}')" title="Marcar prato completo">${allChecked ? 'Feito' : 'Tudo'}</button>` : ''}
              <button class="icon-pill ghost" onclick="NutriApp.toggleSkipMeal('${meal.id}')" title="Pular / Restaurar">${meal.skipped ? 'Restaurar' : 'Pular'}</button>
            </div>
          </div>

          ${!meal.skipped ? `
            <div class="opt-row">
              ${optionsPills}
              <button class="opt-pill marmita-btn" onclick="NutriApp.openPickMarmitaModal('${meal.id}')">Marmita</button>
              <button class="opt-pill add-item-btn" onclick="NutriApp.openQuickLogModal('${meal.id}')">+ Logar</button>
            </div>
            <div class="food-list">${itemsHtml || '<div class="muted-sm" style="padding:8px 0;">Nenhum item. Toque em + Logar para adicionar.</div>'}</div>
          ` : ''}
        </section>
      `;
    }).join('');
  }

  // -------------------- ABA 2: DIÁRIO (REFEIÇÕES & CHECKLIST COMPLETO) --------------------
  function buildExtrasCardHtml(day) {
    if (!(day.extras || []).length) return '';
    return `
      <section class="card">
        <div class="section-head">
          <h3>Extras registrados hoje</h3>
          <button class="text-btn" onclick="NutriApp.openExtraModal()">+ Adicionar</button>
        </div>
        ${day.extras.map((ex, i) => `
          <div class="extra-row">
            <div>
              <strong>${escapeHtml(ex.name)}</strong>
              <div class="muted-sm">${ex.kcal} kcal • P ${ex.p}g • C ${ex.c}g • G ${ex.g}g</div>
            </div>
            <button class="mini-btn del" onclick="NutriApp.removeExtra(${i})" title="Remover extra">✕</button>
          </div>
        `).join('')}
      </section>
    `;
  }

  function buildWaterLogCardHtml(day, targets) {
    const logs = Array.isArray(day.waterLog) ? day.waterLog : [];
    const rowsHtml = logs.length
      ? logs.map((entry, i) => `
          <div class="extra-row">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="meal-time">${escapeHtml(entry.time)}</span>
              <strong>+${entry.ml} ml</strong>
            </div>
            <button class="mini-btn del" onclick="NutriApp.removeWaterLog(${i})" title="Remover registro">✕</button>
          </div>
        `).join('')
      : '<div class="muted-sm" style="padding:4px 0;">Nenhum registro de água com horário hoje.</div>';

    return `
      <section class="card card-water-tint">
        <div class="section-head" style="margin-bottom:8px;">
          <div class="card-title-ico">
            <span class="ico-badge blue">${SVG.drop}</span>
            <h3 style="margin:0;">Registros de Água</h3>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong class="water-val">${(day.waterMl / 1000).toFixed(2).replace('.', ',')} L</strong>
            <button class="text-btn" onclick="NutriApp.addWater(250)">+250 ml</button>
          </div>
        </div>
        ${rowsHtml}
      </section>
    `;
  }

  function renderMealsTab() {
    const view = computeDayView();
    const { day, targets, consumed, rebalanceMsg } = view;
    const container = document.getElementById('tab-meals');
    if (!container) return;

    const kcalPct = Math.min(100, Math.round((consumed.kcal / Math.max(1, targets.kcal)) * 100));
    const mealsHtml = buildMealsChecklistHtml(view);
    const extrasCardHtml = buildExtrasCardHtml(day);
    const waterLogHtml = buildWaterLogCardHtml(day, targets);

    container.innerHTML = `
      <div class="date-strip">
        <button class="mini-btn" onclick="NutriApp.shiftDate(-1)" aria-label="Dia anterior">‹</button>
        <div class="date-label">${formatDateBR(state.selectedDate)}</div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button class="opt-pill icon-inline" onclick="NutriApp.copyYesterdayToToday()">${SVG.copy}<span>Ontem</span></button>
          <button class="mini-btn" onclick="NutriApp.shiftDate(1)" aria-label="Próximo dia">›</button>
        </div>
      </div>

      <section class="card" style="padding:13px 16px;">
        <div class="section-head" style="margin-bottom:6px;">
          <div>
            <strong>${consumed.kcal} / ${targets.kcal} kcal</strong>
            <span class="muted-sm"> • P ${consumed.p}/${targets.p}g • C ${consumed.c}/${targets.c}g • G ${consumed.g}/${targets.g}g</span>
          </div>
          <button class="btn-primary sm icon-inline" onclick="NutriApp.openQuickLogModal()">${SVG.plus}<span>Logar</span></button>
        </div>
        <div class="bar"><div class="bar-fill c" style="width:${kcalPct}%"></div></div>
        ${rebalanceMsg ? `<div class="rebalance-banner ${rebalanceMsg.type}">${rebalanceMsg.text}</div>` : ''}
      </section>

      ${mealsHtml}
      ${extrasCardHtml}
      ${waterLogHtml}

      <div class="bottom-actions">
        <button class="btn-outline sm" onclick="NutriApp.openExtraModal()">+ Extra</button>
        <button class="btn-outline sm" onclick="NutriApp.resetDay()">↻ Resetar dia</button>
      </div>
    `;
  }

  // -------------------- ABA 1: HOJE (DASHBOARD LIMPO & LOG RÁPIDO) --------------------
  function renderToday() {
    if (state.activeTab === 'meals') renderMealsTab();
    const view = computeDayView();
    const { day, plan, targets, consumed, effectiveMap, rebalanceMsg } = view;
    const container = document.getElementById('tab-today');

    const kcalPct = Math.min(100, Math.round((consumed.kcal / Math.max(1, targets.kcal)) * 100));
    const remKcal = targets.kcal - consumed.kcal;
    const waterPct = Math.min(100, Math.round((day.waterMl / targets.waterMl) * 100));

    const pPct = Math.min(100, Math.round((consumed.p / targets.p) * 100));
    const cPct = Math.min(100, Math.round((consumed.c / targets.c) * 100));
    const gPct = Math.min(100, Math.round((consumed.g / targets.g) * 100));

    // Micronutrientes (Targets)
    const fibPct = Math.min(100, Math.round((consumed.fib / 35) * 100));
    const vitCPct = Math.min(100, Math.round((consumed.vitC / 150) * 100));
    const caPct = Math.min(100, Math.round((consumed.ca / 1000) * 100));
    const znPct = Math.min(100, Math.round((consumed.zn / 11) * 100));

    // Resumo compacto das refeições do dia com botão + rápido
    const quickMealRows = day.meals.map((meal) => {
      const checkedItems = meal.items.filter((i) => i.checked);
      const loggedKcal = Math.round(sumItemsMacros(checkedItems).kcal);
      const plannedKcal = Math.round(sumItemsMacros(meal.items, (it) => (effectiveMap[it.uid] ? effectiveMap[it.uid].qty : it.qty)).kcal);
      const allDone = meal.items.length > 0 && checkedItems.length === meal.items.length;
      const pct = plannedKcal > 0 ? Math.min(100, Math.round((loggedKcal / plannedKcal) * 100)) : 0;
      return `
        <div class="quick-meal-row ${meal.skipped ? 'skipped' : ''}" onclick="NutriApp.openQuickLogModal('${meal.id}')">
          <div class="qm-left">
            <div class="qm-title-row">
              <span class="qm-dot ${allDone ? 'done' : (loggedKcal > 0 ? 'partial' : '')}"></span>
              <strong>${escapeHtml(meal.name)}</strong>
              <span class="muted-sm">${meal.time}</span>
            </div>
            <div class="qm-sub">
              ${meal.skipped ? 'Pulada' : `${loggedKcal} / ${plannedKcal} kcal • ${checkedItems.length}/${meal.items.length} itens`}
            </div>
            <div class="qm-mini-bar"><div style="width:${pct}%"></div></div>
          </div>
          <button class="qm-plus-btn" onclick="event.stopPropagation();NutriApp.openQuickLogModal('${meal.id}')" aria-label="Logar ${escapeHtml(meal.name)}">
            ${SVG.plus}
          </button>
        </div>
      `;
    }).join('');

    const quickExtrasRows = (day.extras || []).map((ex, i) => `
      <div class="quick-meal-row">
        <div class="qm-left">
          <div class="qm-title-row">
            <span class="qm-dot partial"></span>
            <strong>${escapeHtml(ex.name)}</strong>
            <span class="chip chip-amber">Extra</span>
          </div>
          <div class="qm-sub">${ex.kcal} kcal • P ${ex.p}g • C ${ex.c}g • G ${ex.g}g</div>
        </div>
        <button class="mini-btn del" onclick="NutriApp.removeExtra(${i})" title="Remover extra">✕</button>
      </div>
    `).join('');

    const cutStatus = window.NutriFeatures.computeCuttingStatus(state);
    const dietBreakBanner = cutStatus.shouldSuggestBreak ? `
      <div class="rebalance-banner warn" style="margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span>🔄 ${escapeHtml(cutStatus.reason)}</span>
        <button class="opt-pill active" style="white-space:nowrap;" onclick="NutriApp.selectPlan('maintenance')">Diet Break</button>
      </div>
    ` : '';

    const wb = targets.weeklyBank;
    const wbLabel = wb
      ? `📅 Banco Sem.: ${wb.balanceKcal >= 0 ? '+' : ''}${wb.balanceKcal} kcal`
      : '📅 Banco Semanal';

    const daySupps = day.supps || {};
    const suppStreak = getSupplementStreak();
    const suppPills = (state.supplements || []).map((s) => {
      const on = !!daySupps[s.id];
      return `
        <button class="supp-pill ${on ? 'on' : ''}" onclick="NutriApp.toggleSupplement('${s.id}')" title="${escapeHtml(s.tag)} • ${escapeHtml(s.time)}">
          <span>${on ? '✓' : '○'} ${escapeHtml(s.name)}</span>
        </button>
      `;
    }).join('');

    const score = window.NutriFeatures.computeNutriScore(view, day, state);
    const scoreArcLen = 157; // semi-circle r=50 -> pi*50 = 157
    const scoreDashOffset = Math.round(scoreArcLen - (scoreArcLen * score.total) / 100);
    const activeTimerLeft = (state.kitchenTimer && state.kitchenTimer.endTime > Date.now())
      ? Math.ceil((state.kitchenTimer.endTime - Date.now()) / 1000)
      : 0;
    const timerBadgeTxt = activeTimerLeft > 0
      ? `${String(Math.floor(activeTimerLeft / 60)).padStart(2, '0')}:${String(activeTimerLeft % 60).padStart(2, '0')}`
      : 'Timer';

    container.innerHTML = `
      <div class="date-strip">
        <button class="mini-btn" onclick="NutriApp.shiftDate(-1)" aria-label="Dia anterior">‹</button>
        <div class="date-label">${formatDateBR(state.selectedDate)}</div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button class="opt-pill icon-inline" onclick="NutriApp.copyYesterdayToToday()" title="Copiar refeições de ontem">${SVG.copy}<span>Ontem</span></button>
          <button class="mini-btn" onclick="NutriApp.shiftDate(1)" aria-label="Próximo dia">›</button>
        </div>
      </div>

      ${dietBreakBanner}

      <!-- #1 NutriScore Diário (estilo Pontuação Energia Samsung Health) -->
      <section class="card card-score-tint score-card" onclick="NutriApp.openNutriScoreModal()" style="cursor:pointer;">
        <div class="score-left">
          <div class="card-title-ico" style="margin-bottom:4px;">
            <span class="ico-badge blue">${SVG.zap}</span>
            <span class="sh-card-label" style="margin:0;">Pontuação do Dia</span>
          </div>
          <div class="score-status-row">
            <strong class="score-status-lbl">${score.status}</strong>
            <span class="chip chip-${score.color === 'green' ? 'green' : (score.color === 'amber' ? 'amber' : '')}">${score.total}/100</span>
          </div>
          <p class="score-tip">${escapeHtml(score.nextTip)}</p>
        </div>
        <div class="score-gauge">
          <svg viewBox="0 0 120 70" class="score-svg">
            <path d="M 10 62 A 50 50 0 0 1 110 62" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="10" stroke-linecap="round"/>
            <path d="M 10 62 A 50 50 0 0 1 110 62" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round"
              stroke-dasharray="${scoreArcLen}" stroke-dashoffset="${scoreDashOffset}"/>
            <text x="60" y="56" text-anchor="middle" font-size="24" font-weight="800" fill="var(--text)">${score.total}</text>
          </svg>
        </div>
      </section>

      <section class="card card-hero-meal">
        <div class="section-head" style="margin-bottom:8px;">
          <div class="card-title-ico">
            <span class="ico-badge green">${SVG.flame}</span>
            <span class="sh-card-label" style="margin:0;">Refeição</span>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <button class="text-btn icon-inline" onclick="NutriApp.openWhatToEatModal()">${SVG.sparkles}<span>O que comer?</span></button>
            <button class="text-btn icon-inline" onclick="NutriApp.openExtraModal()">${SVG.plus}<span>Extra</span></button>
          </div>
        </div>
        <div class="summary-top">
          <div class="sh-hero-kcal">
            <div class="sh-big-num ${remKcal < -80 ? 'over' : ''}">${consumed.kcal.toLocaleString('pt-BR')}</div>
            <div class="sh-big-sub">${targets.kcal.toLocaleString('pt-BR')} kcal</div>
            <div class="sh-rem-pill">${remKcal >= 0 ? `Restam ${remKcal}` : `+${Math.abs(remKcal)} acima`}</div>
          </div>
          <div class="macro-bars">
            <div class="macro-row">
              <div class="macro-head"><span>Proteína</span><strong>${consumed.p}g / ${targets.p}g</strong></div>
              <div class="bar"><div class="bar-fill p" style="width:${pPct}%"></div></div>
            </div>
            <div class="macro-row">
              <div class="macro-head"><span>Carboidrato</span><strong>${consumed.c}g / ${targets.c}g</strong></div>
              <div class="bar"><div class="bar-fill c" style="width:${cPct}%"></div></div>
            </div>
            <div class="macro-row">
              <div class="macro-head"><span>Gordura</span><strong>${consumed.g}g / ${targets.g}g</strong></div>
              <div class="bar"><div class="bar-fill g" style="width:${gPct}%"></div></div>
            </div>
          </div>
        </div>

        <div class="micro-strip">
          <div class="micro-pill"><span>Fibras</span><strong>${consumed.fib}/35g</strong><div class="mini-bar"><div style="width:${fibPct}%"></div></div></div>
          <div class="micro-pill"><span>Vit C</span><strong>${consumed.vitC}/150mg</strong><div class="mini-bar"><div style="width:${vitCPct}%"></div></div></div>
          <div class="micro-pill"><span>Cálcio</span><strong>${consumed.ca}/1000mg</strong><div class="mini-bar"><div style="width:${caPct}%"></div></div></div>
          <div class="micro-pill"><span>Zinco</span><strong>${consumed.zn}/11mg</strong><div class="mini-bar"><div style="width:${znPct}%"></div></div></div>
        </div>

        <div class="summary-footer">
          <label class="switch-row">
            <input type="checkbox" ${state.autoRebalance ? 'checked' : ''} onchange="NutriApp.toggleAutoRebalance(this.checked)">
            <span>Auto-ajustar</span>
          </label>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
            ${targets.bonusKcal > 0 ? `<span class="chip chip-green">+${targets.bonusKcal} ativo</span>` : ''}
            ${targets.tmbDelta !== 0 ? `<span class="chip chip-amber">TMB ${targets.tmbDelta > 0 ? '+' : ''}${targets.tmbDelta}</span>` : ''}
            <button class="opt-pill" onclick="NutriApp.openWeeklyBankModal()">${wbLabel.replace('📅 ', '')}</button>
          </div>
        </div>

        ${rebalanceMsg ? `<div class="rebalance-banner ${rebalanceMsg.type}">${rebalanceMsg.text}</div>` : ''}
      </section>

      <!-- Registro Rápido de Refeições (estilo Samsung Health Food Log) -->
      <section class="card">
        <div class="section-head" style="margin-bottom:8px;">
          <div class="card-title-ico">
            <span class="ico-badge green">${SVG.utensils}</span>
            <span class="sh-card-label" style="margin:0;">Refeições de Hoje</span>
          </div>
          <button class="text-btn" onclick="NutriApp.setTab('meals')">Checklist ›</button>
        </div>
        <div class="quick-meal-list">${quickMealRows}${quickExtrasRows}</div>
      </section>

      <!-- Bento 2-Colunas Flutuante (Estilo Samsung Health) -->
      <div class="bento-grid">
        <section class="card card-water-tint bento-tile">
          <div class="card-title-ico" style="margin-bottom:6px;">
            <span class="ico-badge blue">${SVG.drop}</span>
            <span class="sh-card-label" style="margin:0;">Água</span>
          </div>
          <div class="sh-big-num bento-num">${(day.waterMl / 1000).toFixed(2).replace('.', ',')} <span class="bento-unit">L</span></div>
          <div class="sh-big-sub">Meta ${(targets.waterMl / 1000).toFixed(1).replace('.', ',')} L</div>
          <div class="bar" style="margin:10px 0;"><div class="bar-fill water" style="width:${waterPct}%"></div></div>
          <div class="bento-water-btns">
            <button class="sh-pill-btn compact" onclick="NutriApp.addWater(250)">+250</button>
            <button class="sh-pill-btn compact" onclick="NutriApp.addWater(500)">+500</button>
            <button class="sh-pill-btn compact ghost" onclick="NutriApp.addWater(-250)">−</button>
          </div>
        </section>

        <section class="card card-quick-tint bento-tile">
          <div class="sh-card-label" style="margin-bottom:10px;">Atalhos</div>
          <div class="quick-orb-grid">
            <button class="quick-orb" onclick="NutriApp.openRestaurantModal()">
              <span class="orb-circle coral">${SVG.utensils}</span>
              <span>Fora</span>
            </button>
            <button class="quick-orb" onclick="NutriApp.openShoppingListModal()">
              <span class="orb-circle emerald">${SVG.cart}</span>
              <span>Compras</span>
            </button>
            <button class="quick-orb" onclick="NutriApp.openBarcodeScannerModal('almoco')">
              <span class="orb-circle indigo">${SVG.barcode}</span>
              <span>Scanner</span>
            </button>
            <button class="quick-orb" onclick="NutriApp.openTimerFastingModal()">
              <span class="orb-circle violet">${SVG.timer}</span>
              <span id="orb-timer-lbl">${timerBadgeTxt}</span>
            </button>
          </div>
        </section>
      </div>

      <section class="card card-supp-tint supp-card">
        <div class="section-head" style="margin-bottom:10px;">
          <div class="card-title-ico">
            <span class="ico-badge violet">${SVG.pill}</span>
            <span class="sh-card-label" style="margin:0;">Suplementos</span>
            ${suppStreak > 0 ? `<span class="chip chip-green">${suppStreak}d</span>` : ''}
          </div>
          <button class="text-btn" onclick="NutriApp.openSupplementsModal()">Editar</button>
        </div>
        <div class="supp-grid">${suppPills || '<span class="muted-sm">Nenhum suplemento. Toque em Editar para adicionar.</span>'}</div>
      </section>
    `;
  }

  // -------------------- ABA 2: MARMITAS --------------------
  function renderMarmitas() {
    const container = document.getElementById('tab-marmitas');
    const q = window.normText(ui.marmitaSearch || '');
    const list = state.marmitas.filter((m) => !q || window.normText(m.name + ' ' + (m.notes || '')).includes(q));

    const cards = list.map((m) => {
      const tot = sumItemsMacros(m.items);
      const ingText = m.items.map((it) => {
        const f = window.FOODS[it.foodId];
        return f ? `${f.name.split('(')[0].trim()} (${it.qty}${f.unit})` : '';
      }).filter(Boolean).join(' • ');

      const rawPrepText = m.items.map((it) => {
        const f = window.FOODS[it.foodId];
        const ci = window.NutriFeatures.getCookingInfo(it.foodId, it.qty);
        return (f && ci) ? `${f.name.split(' ')[0]} ${ci.rawQty}g ${ci.rawLabel}` : '';
      }).filter(Boolean).join(' • ');

      return `
        <section class="card marmita-card">
          <div class="marmita-head">
            <div>
              <h3>${escapeHtml(m.name)}</h3>
              <div class="muted-sm">${escapeHtml(m.category || 'Prato pronto')} • <strong>${tot.kcal} kcal</strong> (P ${Math.round(tot.p)}g • C ${Math.round(tot.c)}g • G ${Math.round(tot.g)}g)</div>
            </div>
            <div class="stock-ctrl">
              <button class="mini-btn" onclick="NutriApp.stepMarmitaStock('${m.id}', -1)">−</button>
              <span class="stock-num">${m.stock || 0} potes</span>
              <button class="mini-btn" onclick="NutriApp.stepMarmitaStock('${m.id}', 1)">+</button>
            </div>
          </div>
          <p class="marmita-ings">${escapeHtml(ingText)}</p>
          ${rawPrepText ? `<p class="muted-sm" style="margin-top:4px;"><strong>Preparo cru (1 pote):</strong> ${escapeHtml(rawPrepText)}</p>` : ''}
          ${m.notes ? `<p class="muted-sm" style="margin-top:4px;">${escapeHtml(m.notes)}</p>` : ''}
          <div class="marmita-actions">
            <button class="btn-primary sm" onclick="NutriApp.openUseMarmitaMealPicker('${m.id}')">Usar hoje</button>
            <button class="btn-outline sm" onclick="NutriApp.openMarmitaEditor('${m.id}')">Editar</button>
            <button class="btn-outline sm danger" onclick="NutriApp.deleteMarmita('${m.id}')">Excluir</button>
          </div>
        </section>
      `;
    }).join('');

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>Marmitas</h2>
          <p class="muted-sm">Pratos prontos com peso cru/cozido, estoque e lista de compras.</p>
        </div>
        <button class="btn-primary sm" onclick="NutriApp.openMarmitaEditor(null)">+ Nova</button>
      </div>
      <div class="hc-btns" style="margin-bottom:10px;">
        <button class="btn-outline sm icon-inline" onclick="NutriApp.openShoppingListModal()">${SVG.cart}<span>Lista de Compras</span></button>
        <button class="btn-outline sm icon-inline" onclick="NutriApp.openCookingConverterModal()">${SVG.scale}<span>Cru ↔ Cozido</span></button>
      </div>
      <input type="search" class="search-input" placeholder="Buscar marmita..." value="${escapeHtml(ui.marmitaSearch)}" oninput="NutriApp.setMarmitaSearch(this.value)">
      ${cards || '<div class="empty-state">Nenhuma marmita encontrada. Crie a sua primeira!</div>'}
    `;
  }

  // -------------------- ABA 3: TROCAS / SUBSTITUIÇÕES (TBCA COMPLETA) --------------------
  function renderSubs() {
    const container = document.getElementById('tab-subs');
    const groupsHtml = Object.values(window.FOOD_GROUPS).map((g) => {
      const shortName = g.name.split(' ')[0].replace(/,$/, '');
      return `<button class="opt-pill ${ui.subGroup === g.id ? 'active' : ''}" onclick="NutriApp.setSubGroup('${g.id}')">${shortName}</button>`;
    }).join('');

    const curatedGroupFoods = Object.values(window.FOODS).filter((f) => f.curated && f.group === ui.subGroup);
    const baseFood = window.FOODS[ui.subBaseFood] || curatedGroupFoods[0] || window.FOOD_SEARCH_INDEX[0];
    if (baseFood && baseFood.id !== ui.subBaseFood) ui.subBaseFood = baseFood.id;

    const baseMacros = window.calcItemMacros(ui.subBaseFood, ui.subBaseQty);
    const results = window.searchFoods(ui.subSearch, {
      group: ui.subAllGroups ? 'all' : ui.subGroup,
      hideLactose: state.hideLactoseDefault,
      favorites: state.favorites,
      recentFoods: state.recentFoods,
      limit: 55
    });

    const totalDbCount = window.FOOD_SEARCH_INDEX.length;

    const rows = results.map((f) => {
      const sub = window.calcSmartSubstitution(ui.subBaseFood, ui.subBaseQty, f.id);
      const tags = (f.tags || []).slice(0, 4).map((t) => `<span class="chip ${t.includes('Lactose') ? 'chip-red' : ''}">${t}</span>`).join('');
      const modeTag = f.id !== ui.subBaseFood ? `<span class="chip chip-green">Por ${sub.mode}</span>` : `<span class="chip chip-amber">Base</span>`;
      return `
        <div class="sub-row ${f.id === ui.subBaseFood ? 'is-base' : ''}" onclick="NutriApp.setSubBaseFood('${f.id}')" style="cursor:pointer;">
          <div class="sub-left">
            <div class="food-name">${escapeHtml(f.name)}</div>
            <div class="muted-sm">${sub.macros.kcal} kcal • P ${sub.macros.p}g • C ${sub.macros.c}g • G ${sub.macros.g}g</div>
            <div class="tag-row">${modeTag} ${tags}</div>
          </div>
          <div class="sub-qty">${sub.qty}${f.unit}</div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>⇄ Substituições TBCA (${totalDbCount.toLocaleString('pt-BR')})</h2>
          <p class="muted-sm">Toque em qualquer alimento para usá-lo como base e ver equivalências exatas.</p>
        </div>
      </div>

      <div class="opt-row wrap">${groupsHtml}</div>

      <section class="card calc-box">
        <div class="calc-row">
          <div style="flex:1;min-width:0;">
            <div class="muted-sm">Alimento base selecionado</div>
            <strong style="font-size:13.5px;">${escapeHtml(baseFood ? baseFood.name : '')}</strong>
          </div>
          <div class="qty-input-wrap">
            <input type="number" class="num-input" value="${ui.subBaseQty}" min="5" max="1000" step="5" onchange="NutriApp.setSubBaseQty(this.value)">
            <span>${baseFood ? baseFood.unit : 'g'}</span>
          </div>
        </div>
        <div class="muted-sm" style="margin-top:6px;">
          Equivalente a: <strong>${baseMacros.kcal} kcal</strong> • P ${baseMacros.p}g • C ${baseMacros.c}g • G ${baseMacros.g}g
        </div>
        <div class="filter-bar">
          <label class="switch-row"><input type="checkbox" ${ui.subAllGroups ? 'checked' : ''} onchange="NutriApp.setSubAllGroups(this.checked)"><span>Buscar em todos os grupos</span></label>
          <label class="switch-row"><input type="checkbox" ${state.hideLactoseDefault ? 'checked' : ''} onchange="NutriApp.toggleHideLactose(this.checked)"><span>Ocultar lactose (MCM6)</span></label>
        </div>
      </section>

      <input type="search" id="subs-search-input" class="search-input" placeholder="Buscar entre ${totalDbCount.toLocaleString('pt-BR')} alimentos da TBCA (ex: tilápia, cuscuz, açaí)..." value="${escapeHtml(ui.subSearch)}" oninput="NutriApp.setSubSearch(this.value)">

      <section class="card sub-list">${rows || '<div class="empty-state">Nenhum alimento encontrado com esse filtro.</div>'}</section>
    `;
  }

  // -------------------- ABA 4: CORPO, FITDAYS, HISTÓRICO & OTA --------------------
  function renderWeeklyAdherenceHtml() {
    const daysArr = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const hasLog = !!state.days[key];
      const v = hasLog ? computeDayView(key) : null;
      const pct = v ? Math.min(130, Math.round((v.consumed.kcal / Math.max(1, v.targets.kcal)) * 100)) : 0;
      const label = d.toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3);
      daysArr.push({ key, label, pct, kcal: v ? v.consumed.kcal : 0, p: v ? v.consumed.p : 0 });
    }
    return `
      <div class="week-grid">
        ${daysArr.map((d) => {
          const cls = d.pct === 0 ? '' : (d.pct >= 80 && d.pct <= 108 ? 'ok' : (d.pct > 108 ? 'over' : 'low'));
          return `
            <div class="week-col" onclick="NutriApp.jumpToDate('${d.key}')" style="cursor:pointer;">
              <div class="week-bar-track"><div class="week-bar-fill ${cls}" style="height:${Math.min(100, d.pct)}%"></div></div>
              <span class="week-lbl">${d.label}</span>
              <span class="week-val">${d.kcal ? Math.round(d.kcal / 100) / 10 + 'k' : '—'}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderBody() {
    const container = document.getElementById('tab-body');
    const hs = window.HealthBridge.loadHealthState();
    const latest = window.HealthBridge.getLatestBody(hs);
    const nativeHC = window.HealthBridge.isNativeAvailable();
    const plan = getPlan();

    const stepsPct = Math.min(100, Math.round(((hs.todaySteps || 0) / plan.targets.steps) * 100));

    const workoutsHtml = (hs.workouts || []).length
      ? hs.workouts.slice(0, 5).map((w) => `
          <div class="extra-row">
            <div>
              <strong>${escapeHtml(w.title)}</strong>
              <div class="muted-sm">${escapeHtml(w.sourceApp)} • ${w.durationMinutes} min</div>
            </div>
            <span class="chip">${(w.startTime || '').slice(5, 10)}</span>
          </div>
        `).join('')
      : '<div class="muted-sm">Nenhum treino sincronizado nos últimos dias.</div>';

    const dnaHtml = window.DNA_TRAITS.map((t) => `
      <div class="dna-item ${t.status}">
        <div class="dna-head"><strong>${t.title}</strong><span class="chip">${t.gene}</span></div>
        <p class="muted-sm">${t.tip}</p>
      </div>
    `).join('');

    const evo = window.NutriFeatures.computeEvolutionReport(state, hs, computeDayConsumedKcalOnly);
    const cutStatus = window.NutriFeatures.computeCuttingStatus(state);
    const cloudCfg = window.NutriFeatures.loadCloudConfig();

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>Corpo</h2>
          <p class="muted-sm">Bioimpedância Fitdays, tendência 7d e perfil genético.</p>
        </div>
      </div>

      <section class="card card-hc-tint hc-card">
        <div class="hc-top">
          <div>
            <strong>Health Connect &amp; Fitdays</strong>
            <div class="muted-sm">
              ${hs.lastSync ? `Última sync: ${new Date(hs.lastSync).toLocaleString('pt-BR')}` : (nativeHC ? 'Pronto para conectar ao Health Connect' : 'Modo Web/PWA • Instale o APK para sync automático')}
            </div>
          </div>
          <span class="chip ${hs.connected ? 'chip-green' : ''}">${hs.connected ? 'Conectado' : (nativeHC ? 'Nativo' : 'Web')}</span>
        </div>
        <div class="hc-btns">
          <button class="btn-primary sm" onclick="NutriApp.syncHealthConnect()">↻ Sincronizar</button>
          <button class="btn-outline sm" onclick="NutriApp.openFitdaysModal()">+ Registrar Fitdays</button>
        </div>
        <label class="switch-row" style="margin-top:10px;">
          <input type="checkbox" ${state.useActiveBonus ? 'checked' : ''} onchange="NutriApp.toggleActiveBonus(this.checked)">
          <span>Somar calorias ativas (Health Connect) na meta do dia</span>
        </label>
        <label class="switch-row" style="margin-top:8px;">
          <input type="checkbox" ${state.dynamicTmbAdjust ? 'checked' : ''} onchange="NutriApp.toggleDynamicTmb(this.checked)">
          <span>Ajuste dinâmico de TMB conforme peso do Fitdays cai</span>
        </label>
      </section>

      <section class="card sh-comp-card">
        <div class="section-head" style="margin-bottom:12px;">
          <span class="sh-card-label" style="margin:0;">Composição corporal</span>
          <span class="muted-sm">TMB ${latest.bmrKcal} • IMC ${latest.bmi}</span>
        </div>
        <div class="sh-comp-row">
          <div class="sh-comp-left"><span class="ico-badge coral">${SVG.weight}</span><strong>${String(latest.weightKg).replace('.', ',')}</strong><span class="muted-sm">kg</span></div>
          <div class="sh-seg-bar"><div class="sh-seg-fill" style="width:${Math.min(100, Math.round((latest.weightKg / 120) * 100))}%"></div></div>
        </div>
        <div class="sh-comp-row">
          <div class="sh-comp-left"><span class="ico-badge green">${SVG.activity}</span><strong>${String(latest.muscleMassKg).replace('.', ',')}</strong><span class="muted-sm">kg</span></div>
          <div class="sh-seg-bar"><div class="sh-seg-fill green" style="width:${Math.min(100, Math.round((latest.muscleMassKg / 80) * 100))}%"></div></div>
        </div>
        <div class="sh-comp-row">
          <div class="sh-comp-left"><span class="ico-badge amber">${SVG.flame}</span><strong>${String(latest.bodyFatPct).replace('.', ',')}</strong><span class="muted-sm">%</span></div>
          <div class="sh-seg-bar"><div class="sh-seg-fill" style="width:${Math.min(100, Math.round((latest.bodyFatPct / 45) * 100))}%"></div></div>
        </div>
        <div class="sh-comp-meta">
          <span>Água: <strong>${latest.waterPct}%</strong> (&gt;55%)</span>
          <span>Visceral: <strong>${latest.visceralFat}</strong> (&lt;8)</span>
          <span>Magra: <strong>${latest.leanMassKg} kg</strong></span>
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <div class="card-title-ico">
            <span class="ico-badge green">${SVG.activity}</span>
            <h3 style="margin:0;">Relatório Semanal</h3>
          </div>
          <span class="chip ${cutStatus.shouldSuggestBreak ? 'chip-amber' : 'chip-green'}">${cutStatus.streakCutting > 0 ? `${cutStatus.streakCutting}d em déficit` : 'Estável'}</span>
        </div>
        <div class="evo-grid" style="margin-top:8px;">
          <div class="evo-box"><span>Média Móvel (7d)</span><strong>${evo.movingAvgWeight} kg</strong></div>
          <div class="evo-box"><span>Ritmo Semanal</span><strong>${evo.weeklyRateKg !== null ? (evo.weeklyRateKg > 0 ? '+' : '') + evo.weeklyRateKg + ' kg/sem' : '—'}</strong></div>
          <div class="evo-box"><span>Média Real (${evo.kcalDays}d)</span><strong>${evo.avgRealKcal ? evo.avgRealKcal + ' kcal' : '—'}</strong></div>
          <div class="evo-box"><span>Projeção (80 kg)</span><strong>${evo.remainingKg} kg</strong></div>
        </div>
        <div class="muted-sm" style="margin-top:8px;"><strong>Previsão:</strong> ${escapeHtml(evo.etaText)}</div>
        ${cutStatus.shouldSuggestBreak ? `<div class="rebalance-banner warn" style="margin-top:8px;">${escapeHtml(cutStatus.reason)}</div>` : ''}
      </section>

      <section class="card">
        <div class="section-head">
          <h3>Adesão dos Últimos 7 Dias</h3>
          <span class="muted-sm">Toque no dia para abrir</span>
        </div>
        ${renderWeeklyAdherenceHtml()}
      </section>

      <section class="card">
        <div class="section-head">
          <h3>Evolução de Peso &amp; Média Móvel (kg)</h3>
          <span class="muted-sm">Linha tracejada = média 7d</span>
        </div>
        ${window.HealthBridge.renderWeightChartSVG(hs.history)}
      </section>

      <section class="card">
        <div class="section-head">
          <h3>Atividade Hoje (Health Connect)</h3>
          <strong>${(hs.todaySteps || 0).toLocaleString('pt-BR')} / ${plan.targets.steps.toLocaleString('pt-BR')} passos</strong>
        </div>
        <div class="bar" style="margin:6px 0 8px;"><div class="bar-fill c" style="width:${stepsPct}%"></div></div>
        <div class="muted-sm" style="margin-bottom:8px;">
          Calorias ativas: <strong>${hs.activeCaloriesKcal || 0} kcal</strong> • Sono: <strong>${hs.lastSleepHours ? hs.lastSleepHours + 'h' : '—'}</strong>
        </div>
        ${workoutsHtml}
      </section>

      <section class="card">
        <div class="card-title-ico" style="margin-bottom:10px;">
          <span class="ico-badge violet">${SVG.dna}</span>
          <h3 style="margin:0;">Resumo Genético (Genera)</h3>
        </div>
        <div class="dna-list">${dnaHtml}</div>
      </section>

      <section class="card">
        <div class="section-head">
          <div class="card-title-ico">
            <span class="ico-badge blue">${SVG.cloud}</span>
            <h3 style="margin:0;">Nuvem &amp; Backup (v${APP_VERSION})</h3>
          </div>
          <span class="chip ${cloudCfg.token ? 'chip-green' : ''}">${cloudCfg.token ? 'Gist Ativo' : 'Local'}</span>
        </div>
        <p class="muted-sm" style="margin:6px 0 10px;">
          ${cloudCfg.lastCloudSync ? `Última nuvem: ${new Date(cloudCfg.lastCloudSync).toLocaleString('pt-BR')}` : 'Salve e restaure automaticamente na nuvem via GitHub Gist privado ou JSON local.'}
        </p>
        <div class="hc-btns" style="margin-bottom:8px;">
          <button class="btn-primary sm" onclick="NutriApp.cloudSyncPush()">Enviar Nuvem</button>
          <button class="btn-outline sm" onclick="NutriApp.cloudSyncPull()">Restaurar Nuvem</button>
          <button class="btn-outline sm icon-inline" onclick="NutriApp.openCloudSyncModal()">${SVG.settings}<span>Config.</span></button>
        </div>
        <div class="hc-btns">
          <button class="btn-outline sm" onclick="NutriApp.exportBackup()">Exportar JSON</button>
          <button class="btn-outline sm" onclick="NutriApp.triggerImportBackup()">Importar JSON</button>
          <button class="btn-outline sm" onclick="NutriApp.forceOTAUpdate()">Atualizar App</button>
        </div>
        <input id="backup-file-input" type="file" accept="application/json" style="display:none" onchange="NutriApp.handleImportBackup(this)">
      </section>
    `;
  }

  // ==================== MODAIS INTERATIVOS ====================
  function openModal(title, bodyHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-overlay').classList.add('open');
  }

  function closeModal() {
    stopBarcodeCamera();
    document.getElementById('modal-overlay').classList.remove('open');
  }

  function filterFoodsByMode(mode, query, opts) {
    if (mode === 'favs') {
      const favIds = state.favorites || [];
      const q = window.normText(query || '');
      return favIds
        .map((id) => window.FOODS[id])
        .filter((f) => f && f.id !== opts.excludeId && (!opts.hideLactose || !f.lactose) && (!q || f._norm.includes(q)));
    }
    if (mode === 'recent') {
      const recIds = state.recentFoods || [];
      const q = window.normText(query || '');
      return recIds
        .map((id) => window.FOODS[id])
        .filter((f) => f && f.id !== opts.excludeId && (!opts.hideLactose || !f.lactose) && (!q || f._norm.includes(q)));
    }
    return window.searchFoods(query, Object.assign({}, opts, {
      favorites: state.favorites,
      recentFoods: state.recentFoods
    }));
  }

  // ==================== MENU MODERNO DE LOG RÁPIDO DE REFEIÇÃO (v3.6) ====================
  function openQuickLogModal(mealId) {
    const day = getCurrentDay();
    const defaultMeal = day.meals.find((m) => !m.skipped && !m.items.every((i) => i.checked)) || day.meals[0];
    ui.quickLogCtx = {
      mealId: mealId || (defaultMeal ? defaultMeal.id : 'almoco'),
      tab: 'search',
      query: '',
      qty: 100,
      filterMode: 'all',
      hideLactose: state.hideLactoseDefault
    };
    renderQuickLogModal(true);
    setTimeout(() => {
      const inp = document.getElementById('ql-search-input');
      if (inp) inp.focus();
    }, 80);
  }

  function renderQuickLogModal(openFresh) {
    const ctx = ui.quickLogCtx;
    if (!ctx) return;
    const day = getCurrentDay();
    const plan = getPlan();
    const meal = day.meals.find((m) => m.id === ctx.mealId) || day.meals[0];
    if (!meal) return;

    const mealPills = day.meals.map((m) => `
      <button class="opt-pill ${m.id === meal.id ? 'active' : ''}" onclick="NutriApp.setQuickLogMeal('${m.id}')">${escapeHtml(m.name.split(' ')[0])}</button>
    `).join('');

    const checkedItems = meal.items.filter((i) => i.checked);
    const loggedKcal = Math.round(sumItemsMacros(checkedItems).kcal);
    const loggedChips = checkedItems.length
      ? checkedItems.map((it) => {
          const f = window.FOODS[it.foodId];
          if (!f) return '';
          return `<span class="ql-chip">${escapeHtml(f.name.split('(')[0].split(',')[0].trim())} ${it.qty}${f.unit} <button onclick="NutriApp.quickLogRemoveItem('${meal.id}','${it.uid}')">✕</button></span>`;
        }).join('')
      : '<span class="muted-sm">Nenhum item logado ainda nesta refeição.</span>';

    let bodyContent = '';
    if (ctx.tab === 'search') {
      const results = filterFoodsByMode(ctx.filterMode, ctx.query, {
        group: 'all',
        hideLactose: ctx.hideLactose,
        limit: 35
      });
      const listHtml = results.map((f) => {
        const m = window.calcItemMacros(f.id, ctx.qty);
        const isFav = (state.favorites || []).includes(f.id);
        return `
          <div class="swap-opt-row">
            <button class="fav-star ${isFav ? 'on' : ''}" onclick="NutriApp.toggleFavoriteFood('${f.id}', 'quicklog')" title="Favoritar">${isFav ? '★' : '☆'}</button>
            <div class="swap-opt" style="flex:1;cursor:pointer;" onclick="NutriApp.quickLogAddFood('${f.id}')">
              <div style="min-width:0;flex:1;">
                <strong>${escapeHtml(f.name)}</strong>
                <div class="muted-sm">${ctx.qty}${f.unit}: <strong>${m.kcal} kcal</strong> • P ${m.p}g • C ${m.c}g • G ${m.g}g</div>
                ${f.lactose ? '<span class="chip chip-red">Lactose</span>' : ''}
              </div>
              <span class="qm-plus-btn sm">${SVG.plus}</span>
            </div>
          </div>
        `;
      }).join('');

      bodyContent = `
        <input id="ql-search-input" type="search" class="search-input" style="margin-bottom:8px;" placeholder="Buscar (ex: frango, ovos, aipim, arroz, whey)..." value="${escapeHtml(ctx.query)}" oninput="NutriApp.setQuickLogQuery(this.value)">
        <div class="ql-qty-row">
          ${[50, 100, 150, 200].map((q) => `<button class="opt-pill ${ctx.qty === q ? 'active' : ''}" onclick="NutriApp.setQuickLogQty(${q})">${q}g</button>`).join('')}
          <div class="qty-input-wrap" style="width:82px;margin-left:auto;">
            <input id="ql-qty-input" type="number" class="num-input" value="${ctx.qty}" min="5" step="5" onchange="NutriApp.setQuickLogQty(this.value)">
            <span>g</span>
          </div>
        </div>
        <div class="opt-row" style="margin-bottom:8px;">
          <button class="opt-pill ${ctx.filterMode === 'all' ? 'active' : ''}" onclick="NutriApp.setQuickLogFilter('all')">Todos</button>
          <button class="opt-pill ${ctx.filterMode === 'favs' ? 'active' : ''}" onclick="NutriApp.setQuickLogFilter('favs')">Favoritos</button>
          <button class="opt-pill ${ctx.filterMode === 'recent' ? 'active' : ''}" onclick="NutriApp.setQuickLogFilter('recent')">Recentes</button>
          <label class="switch-row" style="margin-left:auto;gap:6px;">
            <input type="checkbox" ${ctx.hideLactose ? 'checked' : ''} onchange="NutriApp.toggleQuickLogLactose(this.checked)">
            <span>Zero Lac.</span>
          </label>
        </div>
        <div id="ql-results" class="swap-list">${listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>'}</div>
      `;
    } else if (ctx.tab === 'plan') {
      const pm = plan.meals.find((x) => x.id === meal.id);
      const optsHtml = pm ? pm.options.map((opt, idx) => {
        const tot = sumItemsMacros(opt.items);
        const ingNames = opt.items.map((it) => {
          const f = window.FOODS[it.foodId];
          return f ? `${f.name.split('(')[0].trim()} (${it.qty}${f.unit})` : '';
        }).filter(Boolean).join(' • ');
        return `
          <div class="plan-card-opt" style="gap:6px;">
            <div class="plan-card-head">
              <strong>${escapeHtml(opt.label)}</strong>
              <span class="plan-card-badge">${tot.kcal} kcal</span>
            </div>
            <div class="plan-card-desc">${escapeHtml(ingNames)}</div>
            <div class="plan-card-macros" style="margin-bottom:4px;">
              <span>P ${Math.round(tot.p)}g</span><span>C ${Math.round(tot.c)}g</span><span>G ${Math.round(tot.g)}g</span>
            </div>
            <button class="btn-primary sm" onclick="NutriApp.quickLogApplyOption('${meal.id}', ${idx})">Logar Opção Completa</button>
          </div>
        `;
      }).join('') : '';
      bodyContent = `<div class="plan-card-list">${optsHtml}</div>`;
    } else if (ctx.tab === 'marmitas') {
      const mHtml = state.marmitas.map((m) => {
        const tot = sumItemsMacros(m.items);
        return `
          <div class="swap-opt" style="cursor:pointer;" onclick="NutriApp.quickLogApplyMarmita('${meal.id}', '${m.id}')">
            <div style="min-width:0;flex:1;">
              <strong>${escapeHtml(m.name)}</strong>
              <div class="muted-sm">${tot.kcal} kcal • P ${Math.round(tot.p)}g • C ${Math.round(tot.c)}g • ${m.stock || 0} potes</div>
            </div>
            <span class="chip chip-green">Logar</span>
          </div>
        `;
      }).join('');
      bodyContent = `<div class="swap-list">${mHtml || '<div class="empty-state">Nenhuma marmita cadastrada.</div>'}</div>`;
    } else if (ctx.tab === 'extras') {
      bodyContent = `
        <div class="plan-card-list">
          <button class="plan-card-opt" onclick="NutriApp.openBarcodeScannerModal('${meal.id}')">
            <div class="card-title-ico"><span class="ico-badge blue">${SVG.barcode}</span><strong>Scanner de Código de Barras</strong></div>
            <div class="plan-card-desc">Leia produtos de mercado via câmera, foto ou EAN no Open Food Facts.</div>
          </button>
          <button class="plan-card-opt" onclick="NutriApp.openRestaurantModal()">
            <div class="card-title-ico"><span class="ico-badge coral">${SVG.utensils}</span><strong>Comi Fora / Restaurante</strong></div>
            <div class="plan-card-desc">Estimador rápido P/M/G para PF, churrasco, sushi, pizza e delivery.</div>
          </button>
          <button class="plan-card-opt" onclick="NutriApp.openExtraModal()">
            <div class="card-title-ico"><span class="ico-badge green">${SVG.plus}</span><strong>Calorias / Macros Manuais</strong></div>
            <div class="plan-card-desc">Digite diretamente as calorias e macros de qualquer alimento.</div>
          </button>
        </div>
      `;
    }

    const fullHtml = `
      <div class="opt-row" style="margin-bottom:10px;">${mealPills}</div>
      <div id="ql-logged-box" class="ql-logged-strip">
        <div class="section-head" style="margin-bottom:4px;">
          <span class="muted-sm">Logado em <strong>${escapeHtml(meal.name)}</strong></span>
          <strong>${loggedKcal} kcal</strong>
        </div>
        <div class="ql-chips-wrap">${loggedChips}</div>
      </div>
      <div class="ql-tabs">
        <button class="ql-tab ${ctx.tab === 'search' ? 'active' : ''}" onclick="NutriApp.setQuickLogTab('search')">Buscar</button>
        <button class="ql-tab ${ctx.tab === 'plan' ? 'active' : ''}" onclick="NutriApp.setQuickLogTab('plan')">Do Plano</button>
        <button class="ql-tab ${ctx.tab === 'marmitas' ? 'active' : ''}" onclick="NutriApp.setQuickLogTab('marmitas')">Marmitas</button>
        <button class="ql-tab ${ctx.tab === 'extras' ? 'active' : ''}" onclick="NutriApp.setQuickLogTab('extras')">Scanner / Fora</button>
      </div>
      <div id="ql-body-content">${bodyContent}</div>
    `;

    if (openFresh) {
      openModal(`Logar • ${meal.name}`, fullHtml);
    } else if (ctx.tab === 'search') {
      // Atualiza apenas os resultados e o resumo sem perder o foco do teclado!
      const resBox = document.getElementById('ql-results');
      const logBox = document.getElementById('ql-logged-box');
      if (resBox && logBox) {
        const tmp = document.createElement('div');
        tmp.innerHTML = bodyContent;
        const newRes = tmp.querySelector('#ql-results');
        if (newRes) resBox.innerHTML = newRes.innerHTML;
        logBox.innerHTML = `
          <div class="section-head" style="margin-bottom:4px;">
            <span class="muted-sm">Logado em <strong>${escapeHtml(meal.name)}</strong></span>
            <strong>${loggedKcal} kcal</strong>
          </div>
          <div class="ql-chips-wrap">${loggedChips}</div>
        `;
      } else {
        openModal(`Logar • ${meal.name}`, fullHtml);
      }
    } else {
      openModal(`Logar • ${meal.name}`, fullHtml);
    }
  }

  // Modal de Troca Universal (TBCA + Curados, mesmo grupo ou todos os grupos + Favoritos/Recentes)
  function openSwapModal(mealId, itemUid) {
    ui.swapCtx = { mealId, itemUid, query: '', allGroups: false, hideLactose: state.hideLactoseDefault, filterMode: 'all' };
    renderSwapModalContent(true);
  }

  function renderSwapModalContent(openFresh) {
    const ctx = ui.swapCtx;
    if (!ctx) return;
    const day = getCurrentDay();
    const meal = day.meals.find((m) => m.id === ctx.mealId);
    const item = meal && meal.items.find((i) => i.uid === ctx.itemUid);
    if (!item) return;

    const curFood = window.FOODS[item.foodId];
    const results = filterFoodsByMode(ctx.filterMode, ctx.query, {
      group: ctx.allGroups ? 'all' : curFood.group,
      excludeId: curFood.id,
      hideLactose: ctx.hideLactose,
      limit: 40
    });

    const listHtml = results.map((alt) => {
      const sub = window.calcSmartSubstitution(curFood.id, item.qty, alt.id);
      const warns = sub.warnings.map((w) => `<span class="chip chip-red">${w}</span>`).join('');
      const isFav = (state.favorites || []).includes(alt.id);
      return `
        <div class="swap-opt-row">
          <button class="fav-star ${isFav ? 'on' : ''}" onclick="NutriApp.toggleFavoriteFood('${alt.id}', 'swap')" title="Favoritar">${isFav ? '★' : '☆'}</button>
          <button class="swap-opt" style="flex:1;" onclick="NutriApp.confirmSwap('${ctx.mealId}', '${ctx.itemUid}', '${alt.id}', ${sub.qty})">
            <div style="min-width:0;flex:1;">
              <strong>${escapeHtml(alt.name)}</strong>
              <div class="muted-sm">${sub.macros.kcal} kcal • P ${sub.macros.p}g • C ${sub.macros.c}g • G ${sub.macros.g}g</div>
              <div class="tag-row"><span class="chip chip-green">Por ${sub.mode}</span>${alt.source ? '<span class="chip">TBCA</span>' : ''}${warns}</div>
            </div>
            <span class="sub-qty">${sub.qty}${alt.unit}</span>
          </button>
        </div>
      `;
    }).join('');

    if (openFresh) {
      const html = `
        <div class="section-head" style="margin-bottom:8px;gap:8px;">
          <p class="muted-sm" style="margin:0;">
            Trocando <strong>${escapeHtml(curFood.name)} (${item.qty}${curFood.unit})</strong>
          </p>
          <button class="btn-outline sm danger" onclick="NutriApp.removeMealItem('${ctx.mealId}', '${ctx.itemUid}')">Remover</button>
        </div>
        <input id="swap-search-input" type="search" class="search-input" placeholder="Buscar qualquer alimento na TBCA..." value="${escapeHtml(ctx.query)}" oninput="NutriApp.updateSwapSearch(this.value)">
        <div class="opt-row" style="margin-bottom:8px;">
          <button id="swap-fm-all" class="opt-pill ${ctx.filterMode === 'all' ? 'active' : ''}" onclick="NutriApp.setSwapFilterMode('all')">Todos</button>
          <button id="swap-fm-favs" class="opt-pill ${ctx.filterMode === 'favs' ? 'active' : ''}" onclick="NutriApp.setSwapFilterMode('favs')">Favoritos</button>
          <button id="swap-fm-recent" class="opt-pill ${ctx.filterMode === 'recent' ? 'active' : ''}" onclick="NutriApp.setSwapFilterMode('recent')">Recentes</button>
        </div>
        <div class="filter-bar" style="margin-bottom:8px;">
          <label class="switch-row"><input type="checkbox" ${ctx.allGroups ? 'checked' : ''} onchange="NutriApp.toggleSwapAllGroups(this.checked)"><span>Todos os grupos</span></label>
          <label class="switch-row"><input type="checkbox" ${ctx.hideLactose ? 'checked' : ''} onchange="NutriApp.toggleSwapHideLactose(this.checked)"><span>Sem lactose</span></label>
        </div>
        <div id="swap-results-box" class="swap-list">${listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>'}</div>
      `;
      openModal('Trocar Ingrediente (TBCA)', html);
    } else {
      ['all', 'favs', 'recent'].forEach((m) => {
        const btn = document.getElementById('swap-fm-' + m);
        if (btn) btn.classList.toggle('active', ctx.filterMode === m);
      });
      const box = document.getElementById('swap-results-box');
      if (box) box.innerHTML = listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>';
    }
  }

  // Modal para Adicionar Qualquer Alimento TBCA Direto na Refeição
  function openAddFoodToMealModal(mealId) {
    ui.addFoodCtx = { mealId, query: '', hideLactose: state.hideLactoseDefault, filterMode: 'all' };
    renderAddFoodModalContent(true);
  }

  function renderAddFoodModalContent(openFresh) {
    const ctx = ui.addFoodCtx;
    if (!ctx) return;
    const results = filterFoodsByMode(ctx.filterMode, ctx.query, { group: 'all', hideLactose: ctx.hideLactose, limit: 40 });
    const listHtml = results.map((f) => {
      const isFav = (state.favorites || []).includes(f.id);
      return `
        <div class="swap-opt-row">
          <button class="fav-star ${isFav ? 'on' : ''}" onclick="NutriApp.toggleFavoriteFood('${f.id}', 'add')" title="Favoritar">${isFav ? '★' : '☆'}</button>
          <button class="swap-opt" style="flex:1;" onclick="NutriApp.addFoodToMeal('${ctx.mealId}', '${f.id}')">
            <div style="min-width:0;flex:1;">
              <strong>${escapeHtml(f.name)}</strong>
              <div class="muted-sm">100${f.unit}: ${f.kcal} kcal • P ${f.p}g • C ${f.c}g • G ${f.g}g</div>
              ${f.lactose ? '<span class="chip chip-red">⚠️ Lactose</span>' : ''}
            </div>
            <span class="chip chip-green">+ Add</span>
          </button>
        </div>
      `;
    }).join('');

    if (openFresh) {
      const html = `
        <button class="btn-outline full icon-inline" style="justify-content:center;margin-bottom:10px;" onclick="NutriApp.openBarcodeScannerModal('${ctx.mealId}')">${SVG.barcode}<span>Escanear Código de Barras (Open Food Facts)</span></button>
        <div class="calc-row" style="margin-bottom:8px;">
          <input id="addfood-search" type="search" class="search-input" style="margin:0;flex:1;" placeholder="Buscar na TBCA (ex: arroz, picanha, açaí)..." oninput="NutriApp.updateAddFoodSearch(this.value)">
          <div class="qty-input-wrap" style="width:92px;">
            <input id="addfood-qty" type="number" class="num-input" value="100" min="5" step="5">
            <span>g</span>
          </div>
        </div>
        <div class="opt-row" style="margin-bottom:8px;">
          <button id="add-fm-all" class="opt-pill ${ctx.filterMode === 'all' ? 'active' : ''}" onclick="NutriApp.setAddFilterMode('all')">Todos</button>
          <button id="add-fm-favs" class="opt-pill ${ctx.filterMode === 'favs' ? 'active' : ''}" onclick="NutriApp.setAddFilterMode('favs')">Favoritos</button>
          <button id="add-fm-recent" class="opt-pill ${ctx.filterMode === 'recent' ? 'active' : ''}" onclick="NutriApp.setAddFilterMode('recent')">Recentes</button>
        </div>
        <label class="switch-row" style="margin-bottom:8px;"><input type="checkbox" ${ctx.hideLactose ? 'checked' : ''} onchange="NutriApp.toggleAddFoodHideLactose(this.checked)"><span>Ocultar alimentos com lactose (MCM6)</span></label>
        <div id="addfood-results" class="swap-list">${listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>'}</div>
      `;
      openModal('Adicionar Alimento TBCA', html);
    } else {
      ['all', 'favs', 'recent'].forEach((m) => {
        const btn = document.getElementById('add-fm-' + m);
        if (btn) btn.classList.toggle('active', ctx.filterMode === m);
      });
      const box = document.getElementById('addfood-results');
      if (box) box.innerHTML = listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>';
    }
  }

  function openPickMarmitaModal(mealId) {
    const html = `
      <p class="muted-sm" style="margin-bottom:10px;">Escolha uma marmita salva para aplicar nesta refeição:</p>
      <div class="swap-list">
        ${state.marmitas.map((m) => {
          const tot = sumItemsMacros(m.items);
          return `
            <button class="swap-opt" onclick="NutriApp.applyMarmitaToMeal('${mealId}', '${m.id}')">
              <div>
                <strong>${escapeHtml(m.name)}</strong>
                <div class="muted-sm">${tot.kcal} kcal • P ${Math.round(tot.p)}g • C ${Math.round(tot.c)}g • G ${Math.round(tot.g)}g • ${m.stock || 0} potes</div>
              </div>
              <span class="chip chip-amber">Usar</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    openModal('Inserir Marmita Pronta', html);
  }

  function openUseMarmitaMealPicker(marmitaId) {
    const day = getCurrentDay();
    const m = state.marmitas.find((x) => x.id === marmitaId);
    if (!m) return;
    const html = `
      <p class="muted-sm" style="margin-bottom:10px;">Em qual refeição de hoje você vai consumir <strong>${escapeHtml(m.name)}</strong>?</p>
      <div class="swap-list">
        ${day.meals.map((meal) => `
          <button class="swap-opt" onclick="NutriApp.applyMarmitaToMeal('${meal.id}', '${marmitaId}')">
            <div><strong>${meal.time} • ${escapeHtml(meal.name)}</strong></div>
            <span class="chip">Aplicar</span>
          </button>
        `).join('')}
      </div>
    `;
    openModal('Escolher Refeição', html);
  }

  function openMarmitaEditor(marmitaId) {
    const existing = marmitaId ? state.marmitas.find((m) => m.id === marmitaId) : null;
    ui.draftMarmita = existing
      ? clone(existing)
      : { id: 'marm_' + Date.now().toString(36), name: '', category: 'Almoço / Jantar', stock: 3, notes: '', items: [{ foodId: 'frango_peito', qty: 150 }, { foodId: 'arroz_integral', qty: 120 }] };
    ui.draftFoodSearch = '';
    renderMarmitaEditorModal();
  }

  function syncDraftFieldsFromDom() {
    if (!ui.draftMarmita) return;
    const n = document.getElementById('marm-name');
    const c = document.getElementById('marm-cat');
    const s = document.getElementById('marm-stock');
    const o = document.getElementById('marm-notes');
    if (n) ui.draftMarmita.name = n.value;
    if (c) ui.draftMarmita.category = c.value;
    if (s) ui.draftMarmita.stock = Math.max(0, parseInt(s.value, 10) || 0);
    if (o) ui.draftMarmita.notes = o.value;
  }

  function renderDraftSearchResults() {
    const box = document.getElementById('draft-search-results');
    if (!box) return;
    const q = (ui.draftFoodSearch || '').trim();
    if (!q) { box.innerHTML = ''; return; }
    const hits = window.searchFoods(q, { group: 'all', hideLactose: state.hideLactoseDefault, limit: 12 });
    box.innerHTML = hits.map((f) => `
      <button class="swap-opt compact" onclick="NutriApp.addDraftItemById('${f.id}')">
        <span>${escapeHtml(f.name)} <small class="muted-sm">(${f.kcal} kcal/100${f.unit})</small></span>
        <span class="chip chip-green">+ Add</span>
      </button>
    `).join('') || '<div class="muted-sm" style="padding:6px;">Nenhum alimento encontrado.</div>';
  }

  function renderMarmitaEditorModal() {
    const d = ui.draftMarmita;
    const tot = sumItemsMacros(d.items);

    const html = `
      <div class="form-stack">
        <label>Nome da Marmita
          <input id="marm-name" class="text-input" placeholder="Ex: Frango desfiado + Purê" value="${escapeHtml(d.name)}">
        </label>
        <div class="two-fields">
          <label>Categoria
            <select id="marm-cat" class="select-input">
              ${['Almoço / Jantar', 'Café da Manhã', 'Lanche / Pré-Treino', 'Ceia'].map((c) => `<option ${d.category === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </label>
          <label>Potes prontos
            <input id="marm-stock" type="number" class="num-input full" min="0" max="50" value="${d.stock}">
          </label>
        </div>
        <label>Observações (opcional)
          <input id="marm-notes" class="text-input" placeholder="Ex: Finalizar com azeite na hora" value="${escapeHtml(d.notes || '')}">
        </label>

        <div class="draft-summary">
          Total: <strong>${tot.kcal} kcal</strong> • P ${Math.round(tot.p)}g • C ${Math.round(tot.c)}g • G ${Math.round(tot.g)}g
        </div>

        <div class="draft-items">
          ${d.items.map((it, idx) => {
            const f = window.FOODS[it.foodId];
            return `
              <div class="draft-row">
                <span class="draft-name">${escapeHtml(f ? f.name : it.foodId)}</span>
                <input type="number" class="num-input sm" value="${it.qty}" min="1" step="5" onchange="NutriApp.updateDraftItemQty(${idx}, this.value)">
                <span class="muted-sm">${f ? f.unit : 'g'}</span>
                <button class="mini-btn" onclick="NutriApp.removeDraftItem(${idx})">✕</button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="add-ing-row">
          <input id="draft-food-search" type="search" class="text-input" placeholder="Buscar ingrediente na TBCA (ex: patinho, mandioca)..." value="${escapeHtml(ui.draftFoodSearch)}" oninput="NutriApp.setDraftFoodSearch(this.value)">
          <input id="draft-add-qty" type="number" class="num-input sm" value="100" min="5" step="5" title="Quantidade">
        </div>
        <div id="draft-search-results" class="swap-list"></div>

        <button class="btn-primary full" onclick="NutriApp.saveDraftMarmita()">Salvar Marmita</button>
      </div>
    `;
    openModal(d.name ? 'Editar Marmita' : 'Nova Marmita', html);
    renderDraftSearchResults();
  }

  function openExtraModal() {
    const html = `
      <div class="form-stack">
        <p class="muted-sm">Registre algo fora do plano — o app recalcula automaticamente as refeições restantes!</p>
        <label>O que você comeu?
          <input id="ex-name" class="text-input" placeholder="Ex: 1 pão de queijo, 1 brigadeiro...">
        </label>
        <div class="two-fields">
          <label>Calorias (kcal)
            <input id="ex-kcal" type="number" class="num-input full" placeholder="250" min="0">
          </label>
          <label>Proteína (g)
            <input id="ex-p" type="number" class="num-input full" placeholder="6" min="0">
          </label>
        </div>
        <div class="two-fields">
          <label>Carboidrato (g)
            <input id="ex-c" type="number" class="num-input full" placeholder="30" min="0">
          </label>
          <label>Gordura (g)
            <input id="ex-g" type="number" class="num-input full" placeholder="12" min="0">
          </label>
        </div>
        <button class="btn-primary full" onclick="NutriApp.saveExtra()">Registrar &amp; Rebalancear</button>
      </div>
    `;
    openModal('Adicionar Extra Manual', html);
  }

  function openFitdaysModal() {
    const latest = window.HealthBridge.getLatestBody(window.HealthBridge.loadHealthState());
    const html = `
      <div class="form-stack">
        <p class="muted-sm">Registre sua pesagem da balança Fitdays (atualiza gráficos e TMB):</p>
        <div class="two-fields">
          <label>Peso (kg)
            <input id="fd-weight" type="number" step="0.1" class="num-input full" value="${latest.weightKg}">
          </label>
          <label>Gordura (%)
            <input id="fd-bf" type="number" step="0.1" class="num-input full" value="${latest.bodyFatPct}">
          </label>
        </div>
        <div class="two-fields">
          <label>Água Corporal (%)
            <input id="fd-water" type="number" step="0.1" class="num-input full" value="${latest.waterPct}">
          </label>
          <label>Gordura Visceral
            <input id="fd-visc" type="number" step="0.1" class="num-input full" value="${latest.visceralFat}">
          </label>
        </div>
        <label>Data
          <input id="fd-date" type="date" class="text-input" value="${todayKey()}">
        </label>
        <button class="btn-primary full" onclick="NutriApp.saveFitdaysEntry()">Salvar Pesagem</button>
      </div>
    `;
    openModal('Registrar Bioimpedância Fitdays', html);
  }

  function openPlanSelectorModal() {
    const currentId = getPlan().id;
    const order = ['super_cutting', 'cutting', 'sustainable', 'maintenance'];
    const planIcons = {
      super_cutting: { svg: SVG.zap, color: 'red', accentCls: 'red' },
      cutting:       { svg: SVG.flame, color: 'amber', accentCls: 'amber' },
      sustainable:   { svg: SVG.leaf, color: 'green', accentCls: 'green' },
      maintenance:   { svg: SVG.shield, color: 'blue', accentCls: 'blue' }
    };
    const cards = order.map((pid) => {
      const p = window.DIET_PLANS[pid];
      if (!p) return '';
      const active = pid === currentId;
      const t = p.targets;
      const ic = planIcons[pid] || planIcons.sustainable;
      const cleanName = (p.shortLabel || p.name).replace(/^[^\wÀ-ú]+\s*/, '');
      return `
        <button class="plan-card-opt ${active ? 'active' : ''} accent-${ic.accentCls}" onclick="NutriApp.selectPlan('${pid}')">
          <div class="plan-card-head">
            <div class="card-title-ico">
              <span class="ico-badge ${ic.color}">${ic.svg}</span>
              <strong>${escapeHtml(cleanName)}</strong>
            </div>
            <span class="plan-card-badge">${active ? 'Ativo' : escapeHtml(p.badge || '')}</span>
          </div>
          <div class="plan-card-desc">${escapeHtml(p.desc || p.subtitle || '')}</div>
          <div class="plan-card-macros">
            <span>${t.kcal} kcal</span>
            <span>P ${t.p}g</span>
            <span>C ${t.c}g</span>
            <span>G ${t.g}g</span>
            <span>${(t.waterMl / 1000).toFixed(1).replace('.', ',')} L água</span>
          </div>
        </button>
      `;
    }).join('');
    openModal('Modo de Dieta', `
      <p class="muted-sm" style="margin-bottom:10px;">
        Todos os 4 protocolos respeitam sua genética (Zero Lactose, base mediterrânea e cafeína até 12h). Refeições já marcadas hoje são preservadas.
      </p>
      <div class="plan-card-list">${cards}</div>
    `);
  }

  // ==================== MODAIS DAS 10 MELHORIAS (v3.4 ONE UI 7) ====================

  // 1. Lista de Compras Automática
  function openShoppingListModal() {
    const plan = getPlan();
    const items = window.NutriFeatures.generateShoppingList(plan, ui.shopDays, state.marmitas, ui.shopIncludeMarmitas);
    const listHtml = items.map((it) => {
      const checked = !!(state.shoppingChecked && state.shoppingChecked[it.foodId]);
      const qtyTxt = window.NutriFeatures.formatShopQty(it.totalQty, it.unit);
      const rawTxt = it.rawQty ? ` • comprar ~${window.NutriFeatures.formatShopQty(it.rawQty, it.unit)} ${it.rawLabel}` : '';
      return `
        <div class="food-row ${checked ? 'checked' : ''}" onclick="NutriApp.toggleShoppingItem('${it.foodId}')" style="cursor:pointer;">
          <button class="check-box ${checked ? 'on' : ''}" aria-label="Marcar item">${checked ? SVG.check : ''}</button>
          <div class="food-info">
            <div class="food-name">${escapeHtml(it.name)}</div>
            <div class="food-sub"><strong>${qtyTxt}</strong>${escapeHtml(rawTxt)}</div>
          </div>
        </div>
      `;
    }).join('');

    const html = `
      <div class="opt-row" style="margin-bottom:10px;">
        ${[3, 5, 7].map((d) => `<button class="opt-pill ${ui.shopDays === d ? 'active' : ''}" onclick="NutriApp.setShopDays(${d})">${d} dias</button>`).join('')}
      </div>
      <label class="switch-row" style="margin-bottom:12px;">
        <input type="checkbox" ${ui.shopIncludeMarmitas ? 'checked' : ''} onchange="NutriApp.setShopIncludeMarmitas(this.checked)">
        <span>Somar reposição de Marmitas (até 3 potes cada)</span>
      </label>
      <div class="hc-btns" style="margin-bottom:12px;">
        <button class="btn-primary sm icon-inline" onclick="NutriApp.copyShoppingList()">${SVG.copy}<span>Copiar p/ WhatsApp</span></button>
        <button class="btn-outline sm" onclick="NutriApp.clearShoppingChecked()">Limpar marcados</button>
      </div>
      <div class="food-list">${listHtml || '<div class="empty-state">Nenhum item.</div>'}</div>
    `;
    const cleanPlan = (plan.shortLabel || plan.name).replace(/^[^\wÀ-ú]+\s*/, '');
    openModal(`Lista de Compras (${ui.shopDays}d • ${cleanPlan})`, html);
  }

  // 2. Lembretes Nativos Inteligentes (Capacitor LocalNotifications)
  function openRemindersModal() {
    const r = state.reminders || window.NutriFeatures.DEFAULT_REMINDERS;
    const html = `
      <div class="form-stack">
        <p class="muted-sm">Alertas diários nativos no seu Android:</p>
        <label class="switch-row rem-row">
          <div class="rem-left">
            <span class="ico-badge blue">${SVG.drop}</span>
            <div class="rem-text"><strong>Hidratação</strong><span>A cada 2h (08h–20h) para bater sua meta</span></div>
          </div>
          <input id="rem-water" type="checkbox" ${r.water ? 'checked' : ''}>
        </label>
        <label class="switch-row rem-row">
          <div class="rem-left">
            <span class="ico-badge amber">${SVG.coffee}</span>
            <div class="rem-text"><strong>Corte de Cafeína 12h</strong><span>Gene ADORA2A — sono profundo</span></div>
          </div>
          <input id="rem-caf" type="checkbox" ${r.caffeineCutoff ? 'checked' : ''}>
        </label>
        <label class="switch-row rem-row">
          <div class="rem-left">
            <span class="ico-badge green">${SVG.utensils}</span>
            <div class="rem-text"><strong>Horários das Refeições</strong><span>08:00, 12:30, 16:30 e 20:00</span></div>
          </div>
          <input id="rem-meals" type="checkbox" ${r.meals ? 'checked' : ''}>
        </label>
        <label class="switch-row rem-row">
          <div class="rem-left">
            <span class="ico-badge coral">${SVG.weight}</span>
            <div class="rem-text"><strong>Pesagem Fitdays</strong><span>07:30 em jejum</span></div>
          </div>
          <input id="rem-fitdays" type="checkbox" ${r.fitdays ? 'checked' : ''}>
        </label>
        <button class="btn-primary full" onclick="NutriApp.saveReminders()">Salvar e Agendar Alertas</button>
      </div>
    `;
    openModal('Lembretes', html);
  }

  // 3. Banco de Calorias Semanal
  function openWeeklyBankModal() {
    const wb = window.NutriFeatures.computeWeeklyBank(state, state.selectedDate, computeDayConsumedKcalOnly, getPlan);
    const rowsHtml = wb.rows.map((r) => `
      <div class="extra-row" style="${r.isSelected ? 'background:var(--accent-soft);border-radius:10px;padding:8px 10px;' : ''}">
        <div>
          <strong>${r.label} (${r.iso.slice(5)})${r.isWeekend ? ' • Fds' : ''}</strong>
          <div class="muted-sm">Meta: ${r.plannedTarget} kcal</div>
        </div>
        <strong>${r.consumed > 0 ? r.consumed + ' kcal' : '—'}</strong>
      </div>
    `).join('');

    const html = `
      <div class="form-stack">
        <div class="evo-grid">
          <div class="evo-box"><span>Saldo Acumulado</span><strong>${wb.balanceKcal >= 0 ? '+' : ''}${wb.balanceKcal} kcal</strong></div>
          <div class="evo-box"><span>Ajuste Hoje</span><strong>${wb.appliedDeltaToday >= 0 ? '+' : ''}${wb.appliedDeltaToday} kcal</strong></div>
        </div>
        <label class="switch-row">
          <input type="checkbox" ${state.useWeeklyBank ? 'checked' : ''} onchange="NutriApp.toggleWeeklyBank(this.checked)">
          <span>Redistribuir saldo dos dias anteriores (±250 kcal/dia)</span>
        </label>
        <label>Reserva para Fim de Semana (Seg–Sex → Sáb/Dom):
          <div class="opt-row" style="margin-top:6px;">
            ${[0, 100, 150, 200].map((v) => `<button class="opt-pill ${(state.weekendReserveKcal || 0) === v ? 'active' : ''}" onclick="NutriApp.setWeekendReserve(${v})">${v === 0 ? 'Desligado' : `−${v}/dia (+${Math.round(v * 2.5)} fds)`}</button>`).join('')}
          </div>
        </label>
        <div style="margin-top:4px;">${rowsHtml}</div>
      </div>
    `;
    openModal('Banco de Calorias Semanal', html);
  }

  // 7. Conversor Cru <-> Cozido
  function openCookingConverterModal(foodId, qty) {
    if (foodId && window.NutriFeatures.COOKING_FACTORS[foodId]) ui.convFoodId = foodId;
    if (qty) ui.convQty = Math.round(qty);
    renderCookingConverterModal();
  }

  function renderCookingConverterModal() {
    const keys = Object.keys(window.NutriFeatures.COOKING_FACTORS);
    const cf = window.NutriFeatures.COOKING_FACTORS[ui.convFoodId] || window.NutriFeatures.COOKING_FACTORS.frango_peito;
    const isCookedToRaw = ui.convDir === 'cookedToRaw';
    const result = isCookedToRaw
      ? Math.round(ui.convQty / cf.ratio)
      : Math.round(ui.convQty * cf.ratio);

    const optsHtml = keys.map((k) => {
      const f = window.FOODS[k];
      return `<option value="${k}" ${k === ui.convFoodId ? 'selected' : ''}>${escapeHtml(f ? f.name : k)}</option>`;
    }).join('');

    const html = `
      <div class="form-stack">
        <p class="muted-sm">Calcule quanto pesar cru na panela ou cozido no prato (ideal para marmitas em lote):</p>
        <label>Alimento
          <select class="select-input" onchange="NutriApp.setConvFood(this.value)">${optsHtml}</select>
        </label>
        <div class="opt-row">
          <button class="opt-pill ${isCookedToRaw ? 'active' : ''}" onclick="NutriApp.setConvDir('cookedToRaw')">Pronto → Cru</button>
          <button class="opt-pill ${!isCookedToRaw ? 'active' : ''}" onclick="NutriApp.setConvDir('rawToCooked')">Cru → Pronto</button>
        </div>
        <label>Peso ${isCookedToRaw ? cf.cookedLabel : cf.rawLabel} (g)
          <input type="number" class="num-input full" value="${ui.convQty}" min="10" step="10" oninput="NutriApp.setConvQty(this.value)">
        </label>
        <div class="conv-result-box">
          <div class="muted-sm">Equivale a (${isCookedToRaw ? cf.rawLabel : cf.cookedLabel}):</div>
          <strong>${result} g</strong>
          <div class="muted-sm">Fator: ×${cf.ratio.toFixed(2)} • Para 5 marmitas: <strong>${window.NutriFeatures.formatShopQty(result * 5, 'g')}</strong></div>
        </div>
      </div>
    `;
    openModal('Conversor Cru ↔ Cozido', html);
  }

  // 8. Modo "Comi Fora / Restaurante"
  function openRestaurantModal() {
    const mult = ui.restPortion || 1.0;
    const listHtml = window.NutriFeatures.RESTAURANT_PRESETS.map((p) => {
      const kcal = Math.round(p.kcal * mult);
      const prot = Math.round(p.p * mult);
      const carb = Math.round(p.c * mult);
      const fat = Math.round(p.g * mult);
      return `
        <button class="swap-opt" onclick="NutriApp.addRestaurantPreset('${p.id}')">
          <div style="min-width:0;flex:1;">
            <strong>${escapeHtml(p.name)}</strong>
            <div class="muted-sm">${kcal} kcal • P ${prot}g • C ${carb}g • G ${fat}g</div>
            ${p.lactose ? '<span class="chip chip-red">Contém Lactose</span>' : '<span class="chip chip-green">Zero Lactose</span>'}
          </div>
          <span class="sub-qty">+${kcal}</span>
        </button>
      `;
    }).join('');

    const html = `
      <p class="muted-sm" style="margin-bottom:8px;">Escolha o tamanho da porção e toque no prato — o resto do dia rebalanceia na hora:</p>
      <div class="opt-row" style="margin-bottom:10px;">
        <button class="opt-pill ${mult === 0.75 ? 'active' : ''}" onclick="NutriApp.setRestPortion(0.75)">Porção P (75%)</button>
        <button class="opt-pill ${mult === 1.0 ? 'active' : ''}" onclick="NutriApp.setRestPortion(1.0)">Porção M (100%)</button>
        <button class="opt-pill ${mult === 1.35 ? 'active' : ''}" onclick="NutriApp.setRestPortion(1.35)">Porção G (135%)</button>
      </div>
      <div class="swap-list">${listHtml}</div>
    `;
    openModal('Comi Fora / Restaurante', html);
  }

  // 10. Configuração de Cloud Sync (GitHub Gist Privado)
  function openCloudSyncModal() {
    const cfg = window.NutriFeatures.loadCloudConfig();
    const html = `
      <div class="form-stack">
        <p class="muted-sm">Salve todo o seu histórico, marmitas e pesagens Fitdays em um <strong>GitHub Gist secreto</strong> (100% privado).</p>
        <label>GitHub Personal Access Token (escopo: <code>gist</code>)
          <input id="cloud-token" type="password" class="text-input" placeholder="ghp_xxxxxxxx..." value="${escapeHtml(cfg.token || '')}">
        </label>
        <label>Gist ID (opcional — criado automaticamente no 1º envio)
          <input id="cloud-gist-id" type="text" class="text-input" placeholder="Deixe vazio para criar novo" value="${escapeHtml(cfg.gistId || '')}">
        </label>
        <label class="switch-row">
          <input id="cloud-auto" type="checkbox" ${cfg.autoSync ? 'checked' : ''}>
          <span>Backup automático na nuvem ao salvar pesagens</span>
        </label>
        <button class="btn-primary full" onclick="NutriApp.saveCloudConfig()">Salvar e Testar Envio</button>
      </div>
    `;
    openModal('Configurar Nuvem (GitHub Gist)', html);
  }

  // Gerenciar Suplementos (Adicionar / Remover)
  function openSupplementsModal() {
    const listHtml = (state.supplements || []).map((s) => `
      <div class="extra-row">
        <div>
          <strong>${escapeHtml(s.name)}</strong>
          ${s.time ? `<div class="muted-sm">${escapeHtml(s.time)}</div>` : ''}
        </div>
        <button class="mini-btn" onclick="NutriApp.removeSupplement('${s.id}')" title="Remover">✕</button>
      </div>
    `).join('');

    const html = `
      <div class="form-stack">
        <div class="calc-row" style="gap:6px;">
          <input id="new-supp-name" type="text" class="text-input" style="flex:1;" placeholder="Ex: Creatina 5g, Magnésio...">
          <button class="btn-primary sm" onclick="NutriApp.saveNewSupplement()">+ Add</button>
        </div>
        <div style="margin-top:4px;">${listHtml || '<div class="empty-state">Nenhum suplemento cadastrado.</div>'}</div>
      </div>
    `;
    openModal('Gerenciar Suplementos', html);
  }

  // ==================== v3.5 MODAIS (NUTRISCORE, BARCODE OFF, O QUE COMER, TIMER/JEJUM) ====================

  // #1 Detalhes do NutriScore Diário
  function openNutriScoreModal() {
    const view = computeDayView();
    const score = window.NutriFeatures.computeNutriScore(view, view.day, state);
    const rows = score.breakdown.map((b) => {
      const pct = Math.round((b.pts / b.max) * 100);
      return `
        <div class="macro-row" style="margin-bottom:8px;">
          <div class="macro-head"><span>${b.label}</span><strong>${b.pts} / ${b.max} pts</strong></div>
          <div class="bar"><div class="bar-fill ${pct >= 80 ? 'c' : (pct >= 45 ? 'p' : 'g')}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
    openModal(`Pontuação do Dia • ${score.total}/100`, `
      <div class="form-stack">
        <div class="conv-result-box" style="padding:12px;">
          <div class="muted-sm">${score.status}</div>
          <strong>${score.total} / 100</strong>
          <div class="muted-sm">${escapeHtml(score.nextTip)}</div>
        </div>
        <div>${rows}</div>
      </div>
    `);
  }

  // #2 Leitor de Código de Barras (Open Food Facts)
  function openBarcodeScannerModal(mealId) {
    ui.scanMealId = mealId || 'almoco';
    ui.scanProduct = null;
    renderBarcodeModal();
  }

  function renderBarcodeModal() {
    stopBarcodeCamera();
    const day = getCurrentDay();
    const mealOpts = day.meals.map((m) => `<option value="${m.id}" ${m.id === ui.scanMealId ? 'selected' : ''}>${m.time} • ${escapeHtml(m.name)}</option>`).join('');
    const prod = ui.scanProduct;
    const prodHtml = prod ? `
      <div class="scan-result-card">
        <div class="section-head" style="margin-bottom:4px;">
          <strong>${escapeHtml(prod.food.name)}</strong>
          ${prod.food.lactose ? '<span class="chip chip-red">Contém Lactose</span>' : '<span class="chip chip-green">Zero Lactose</span>'}
        </div>
        <div class="muted-sm" style="margin-bottom:8px;">
          Por 100g: <strong>${prod.food.kcal} kcal</strong> • P ${prod.food.p}g • C ${prod.food.c}g • G ${prod.food.g}g • Fib ${prod.food.fib}g
        </div>
        <div class="calc-row" style="margin-bottom:8px;">
          <select id="scan-meal-select" class="select-input" style="flex:1;" onchange="NutriApp.setScanMeal(this.value)">${mealOpts}</select>
          <div class="qty-input-wrap" style="width:92px;">
            <input id="scan-qty-input" type="number" class="num-input" value="100" min="5" step="5">
            <span>g</span>
          </div>
        </div>
        <button class="btn-primary full" onclick="NutriApp.confirmAddScannedFood()">Adicionar à Refeição</button>
      </div>
    ` : '';

    const html = `
      <div class="form-stack">
        <p class="muted-sm">Escaneie o código de barras ou digite o EAN (ex: 7891000100103) para buscar macros e alerta de lactose no <strong>Open Food Facts</strong>.</p>
        <div id="barcode-cam-box" class="barcode-cam-box" style="display:none;">
          <video id="barcode-video" playsinline autoplay muted></video>
          <div class="barcode-laser"></div>
        </div>
        <div class="hc-btns" style="margin-top:0;">
          <button id="btn-start-cam" class="btn-primary sm icon-inline" onclick="NutriApp.startBarcodeCamera()">${SVG.barcode}<span>Câmera ao Vivo</span></button>
          <button class="btn-outline sm" onclick="NutriApp.triggerBarcodePhoto()">Foto do Código</button>
          <button class="btn-outline sm" onclick="NutriApp.stopBarcodeCameraBtn()">Parar</button>
        </div>
        <input id="barcode-photo-input" type="file" accept="image/*" capture="environment" style="display:none" onchange="NutriApp.scanBarcodeFromFile(this)">
        <div class="calc-row" style="gap:6px;">
          <input id="barcode-manual-input" type="text" inputmode="numeric" class="text-input" style="flex:1;" placeholder="Digite o código de barras (EAN)...">
          <button class="btn-primary sm" onclick="NutriApp.lookupManualBarcode()">Buscar</button>
        </div>
        <div id="barcode-status" class="muted-sm"></div>
        ${prodHtml}
      </div>
    `;
    openModal('Scanner Open Food Facts', html);
  }

  async function startBarcodeCamera() {
    const camBox = document.getElementById('barcode-cam-box');
    const video = document.getElementById('barcode-video');
    const status = document.getElementById('barcode-status');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (status) status.textContent = 'Câmera ao vivo indisponível. Use "Foto do Código" ou digite o EAN abaixo.';
      return;
    }
    try {
      // Solicita permissão nativa CAMERA no Android antes do getUserMedia
      const hc = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.HealthConnect;
      if (hc && typeof hc.requestCameraPermission === 'function') {
        const perm = await hc.requestCameraPermission();
        if (!perm || !perm.granted) {
          if (status) status.textContent = 'Permissão de câmera negada no Android. Use "Foto do Código" ou libere em Configurações.';
          return;
        }
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      ui.scanStream = stream;
      if (camBox) camBox.style.display = 'block';
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      if (!('BarcodeDetector' in window)) {
        if (status) status.textContent = 'Câmera ativa, mas leitor automático não suportado — use "Foto do Código" ou digite o EAN.';
        return;
      }
      if (status) status.textContent = 'Aponte a câmera para o código de barras...';
      const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
      const scanLoop = async () => {
        if (!ui.scanStream || !video) return;
        try {
          const codes = await detector.detect(video);
          if (codes && codes.length && codes[0].rawValue) {
            stopBarcodeCamera();
            if (camBox) camBox.style.display = 'none';
            await lookupBarcodeValue(codes[0].rawValue);
            return;
          }
        } catch (_) {}
        ui.scanRaf = requestAnimationFrame(scanLoop);
      };
      ui.scanRaf = requestAnimationFrame(scanLoop);
    } catch (e) {
      const reason = e && e.name ? ` (${e.name})` : '';
      if (status) status.textContent = `Câmera ao vivo não liberada${reason}. Use "Foto do Código" ou instale o APK atualizado.`;
    }
  }

  async function lookupBarcodeValue(code) {
    const status = document.getElementById('barcode-status');
    if (status) status.textContent = `Consultando ${code} no Open Food Facts...`;
    const res = await window.NutriFeatures.fetchOpenFoodFacts(code);
    if (!res.ok) {
      if (status) status.textContent = res.message;
      showToast(res.message);
      return;
    }
    ui.scanProduct = res;
    renderBarcodeModal();
    showToast(`Encontrado: ${res.food.name}`);
  }

  // #3 Assistente "O que comer agora?"
  function openWhatToEatModal() {
    const view = computeDayView();
    const remK = Math.max(0, view.targets.kcal - view.consumed.kcal);
    const remP = Math.max(0, view.targets.p - view.consumed.p);
    const remC = Math.max(0, view.targets.c - view.consumed.c);
    const remG = Math.max(0, view.targets.g - view.consumed.g);
    const sugs = window.NutriFeatures.suggestMealsForRemaining(remK, remP, remC, remG, state.marmitas);
    ui.lastSuggestions = sugs;

    const day = getCurrentDay();
    const nextMeal = day.meals.find((m) => !m.skipped && !m.items.every((i) => i.checked)) || day.meals[day.meals.length - 1];
    const targetMealId = nextMeal ? nextMeal.id : 'jantar';

    const cardsHtml = sugs.map((s) => `
      <div class="plan-card-opt" style="gap:6px;">
        <div class="plan-card-head">
          <strong>${escapeHtml(s.title)}</strong>
          <span class="plan-card-badge">${escapeHtml(s.badge)}</span>
        </div>
        <div class="plan-card-desc">${escapeHtml(s.desc)}</div>
        <div class="plan-card-macros" style="margin-bottom:4px;">
          <span>${s.kcal} kcal</span>
          <span>P ${s.p}g</span>
          <span>C ${s.c}g</span>
          <span>G ${s.g}g</span>
        </div>
        <button class="btn-primary sm" onclick="NutriApp.applySuggestionToMeal('${s.id}', '${targetMealId}')">Aplicar em ${escapeHtml(nextMeal ? nextMeal.name : 'Jantar')}</button>
      </div>
    `).join('');

    openModal('O que comer agora?', `
      <div class="form-stack">
        <div class="evo-grid">
          <div class="evo-box"><span>Restam Hoje</span><strong>${remK} kcal</strong></div>
          <div class="evo-box"><span>Macros Faltando</span><strong>P ${remP}g • C ${remC}g • G ${remG}g</strong></div>
        </div>
        <div class="plan-card-list">${cardsHtml}</div>
      </div>
    `);
  }

  // #4 Timer de Cozinha & Janela Alimentar (Jejum)
  function startKitchenTicker() {
    if (ui.timerInterval) clearInterval(ui.timerInterval);
    ui.timerInterval = setInterval(() => {
      const kt = state.kitchenTimer;
      if (!kt || !kt.endTime) {
        clearInterval(ui.timerInterval);
        ui.timerInterval = null;
        return;
      }
      const leftSec = Math.ceil((kt.endTime - Date.now()) / 1000);
      const orbLbl = document.getElementById('orb-timer-lbl');
      const modalClock = document.getElementById('kitchen-countdown');
      if (leftSec <= 0) {
        const finishedLbl = kt.label;
        state.kitchenTimer = null;
        saveState();
        clearInterval(ui.timerInterval);
        ui.timerInterval = null;
        if (orbLbl) orbLbl.textContent = 'Timer';
        if (modalClock) modalClock.textContent = '00:00';
        window.NutriFeatures.playTimerChime();
        showToast(`Timer pronto: ${finishedLbl}!`);
      } else {
        const txt = `${String(Math.floor(leftSec / 60)).padStart(2, '0')}:${String(leftSec % 60).padStart(2, '0')}`;
        if (orbLbl) orbLbl.textContent = txt;
        if (modalClock) modalClock.textContent = txt;
      }
    }, 1000);
  }

  function openTimerFastingModal() {
    const refStart = state.fastingStart || state.lastMealAt;
    const goalH = state.fastingGoalHours || 16;
    const elapsedMs = refStart ? Math.max(0, Date.now() - refStart) : 0;
    const elH = Math.floor(elapsedMs / 3600000);
    const elM = Math.floor((elapsedMs % 3600000) / 60000);
    const fastPct = refStart ? Math.min(100, Math.round((elapsedMs / (goalH * 3600000)) * 100)) : 0;

    const kt = state.kitchenTimer;
    const leftSec = kt && kt.endTime > Date.now() ? Math.ceil((kt.endTime - Date.now()) / 1000) : 0;
    const countdownTxt = leftSec > 0
      ? `${String(Math.floor(leftSec / 60)).padStart(2, '0')}:${String(leftSec % 60).padStart(2, '0')}`
      : '00:00';

    const presetBtns = window.NutriFeatures.KITCHEN_PRESETS.map((p) => `
      <button class="opt-pill" onclick="NutriApp.startKitchenTimer('${p.label}', ${p.minutes})">${p.label} (${p.minutes}m)</button>
    `).join('');

    const html = `
      <div class="form-stack">
        <div class="plan-card-opt" style="gap:8px;">
          <div class="section-head" style="margin:0;">
            <strong>Janela Alimentar / Jejum</strong>
            <span class="chip ${fastPct >= 100 ? 'chip-green' : ''}">${state.fastingStart ? 'Em jejum' : (state.lastMealAt ? 'Desde últ. refeição' : 'Parado')}</span>
          </div>
          <div class="sh-big-num" style="font-size:28px;">${refStart ? `${elH}h ${String(elM).padStart(2, '0')}m` : '0h 00m'}</div>
          <div class="bar"><div class="bar-fill c" style="width:${fastPct}%"></div></div>
          <div class="opt-row">
            ${[12, 14, 16].map((h) => `<button class="opt-pill ${goalH === h ? 'active' : ''}" onclick="NutriApp.setFastingGoal(${h})">Meta ${h}h</button>`).join('')}
          </div>
          <div class="hc-btns" style="margin-top:2px;">
            <button class="btn-primary sm" onclick="NutriApp.toggleFasting()">${state.fastingStart ? 'Encerrar Jejum' : 'Iniciar Jejum Agora'}</button>
          </div>
        </div>

        <div class="plan-card-opt" style="gap:8px;">
          <div class="section-head" style="margin:0;">
            <strong>Timer de Cozinha</strong>
            <span class="muted-sm">${kt ? escapeHtml(kt.label) : 'Pronto'}</span>
          </div>
          <div id="kitchen-countdown" class="sh-big-num" style="font-size:32px;">${countdownTxt}</div>
          <div class="opt-row" style="flex-wrap:wrap;">${presetBtns}</div>
          <div class="hc-btns" style="margin-top:2px;">
            <button class="btn-outline sm" onclick="NutriApp.startCustomKitchenTimer()">+ Minutos</button>
            ${leftSec > 0 ? `<button class="btn-outline sm danger" onclick="NutriApp.cancelKitchenTimer()">Cancelar</button>` : ''}
          </div>
        </div>
      </div>
    `;
    openModal('Timer & Janela Alimentar', html);
  }

  function formatDateBR(iso) {
    if (iso === todayKey()) return 'Hoje • ' + iso.split('-').reverse().slice(0, 2).join('/');
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  // ==================== AÇÕES PÚBLICAS ====================
  window.NutriApp = {
    setTab(tab) { state.activeTab = tab; saveState(); renderAll(); },
    toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); applyTheme(); },
    togglePlan() { openPlanSelectorModal(); },
    selectPlan(planId) {
      const newPlan = window.DIET_PLANS[planId];
      if (!newPlan) return;
      state.activePlan = planId;
      const day = getCurrentDay();
      day.planId = planId;
      day.meals.forEach((meal) => {
        const hasChecked = meal.items.some((i) => i.checked);
        if (!hasChecked && !meal.marmitaName) {
          const pm = newPlan.meals.find((x) => x.id === meal.id);
          if (pm) {
            meal.name = pm.name;
            const opt = pm.options[meal.optionIndex] || pm.options[0];
            meal.items = opt.items.map((it) => ({
              uid: makeUid(meal.id),
              foodId: it.foodId,
              qty: it.qty,
              checked: false,
              userEdited: false
            }));
          }
        }
      });
      saveState();
      closeModal();
      renderAll();
      showToast(`Modo alterado: ${newPlan.shortLabel || newPlan.name}`);
    },
    toggleAutoRebalance(val) {
      state.autoRebalance = !!val;
      saveState();
      renderToday();
      showToast(val ? 'Rebalanceamento automático ativado' : 'Rebalanceamento desativado');
    },
    toggleActiveBonus(val) {
      state.useActiveBonus = !!val;
      saveState();
      renderAll();
      showToast(val ? 'Bônus ativo do Health Connect ativado!' : 'Meta fixa mantida.');
    },
    toggleHideLactose(val) {
      state.hideLactoseDefault = !!val;
      saveState();
      renderSubs();
    },
    shiftDate(delta) {
      const [y, m, d] = state.selectedDate.split('-').map(Number);
      const dt = new Date(y, m - 1, d + delta);
      state.selectedDate = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      saveState();
      renderToday();
    },
    jumpToDate(iso) {
      state.selectedDate = iso;
      state.activeTab = 'today';
      saveState();
      renderAll();
    },
    addWater(ml) {
      const day = getCurrentDay();
      if (!Array.isArray(day.waterLog)) day.waterLog = [];
      day.waterMl = Math.max(0, (day.waterMl || 0) + ml);
      if (ml > 0) {
        const now = new Date();
        const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        day.waterLog.push({ time, ml });
      } else if (ml < 0 && day.waterLog.length) {
        let toSub = Math.abs(ml);
        while (toSub > 0 && day.waterLog.length) {
          const last = day.waterLog[day.waterLog.length - 1];
          if (last.ml <= toSub) {
            toSub -= last.ml;
            day.waterLog.pop();
          } else {
            last.ml -= toSub;
            toSub = 0;
          }
        }
      }
      saveState();
      renderToday();
    },
    removeWaterLog(idx) {
      const day = getCurrentDay();
      if (!Array.isArray(day.waterLog) || !day.waterLog[idx]) return;
      const removed = day.waterLog.splice(idx, 1)[0];
      day.waterMl = Math.max(0, (day.waterMl || 0) - (removed.ml || 0));
      saveState();
      renderToday();
      showToast(`Removido registro de água (${removed.time})`);
    },
    toggleItem(mealId, uid) {
      const view = computeDayView();
      const meal = view.day.meals.find((m) => m.id === mealId);
      const item = meal && meal.items.find((i) => i.uid === uid);
      if (!item) return;
      if (!item.checked && view.effectiveMap[uid] && view.effectiveMap[uid].adjusted) {
        item.qty = view.effectiveMap[uid].qty;
      }
      item.checked = !item.checked;
      if (item.checked) { state.lastMealAt = Date.now(); state.fastingStart = null; }
      saveState();
      renderToday();
    },
    toggleWholeMeal(mealId) {
      const view = computeDayView();
      const meal = view.day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      const allChecked = meal.items.every((i) => i.checked);
      meal.items.forEach((it) => {
        if (!allChecked && view.effectiveMap[it.uid] && view.effectiveMap[it.uid].adjusted) {
          it.qty = view.effectiveMap[it.uid].qty;
        }
        it.checked = !allChecked;
      });
      if (!allChecked) { state.lastMealAt = Date.now(); state.fastingStart = null; }
      saveState();
      renderToday();
    },
    toggleSkipMeal(mealId) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      meal.skipped = !meal.skipped;
      if (meal.skipped) meal.items.forEach((i) => { i.checked = false; });
      saveState();
      renderToday();
      showToast(meal.skipped ? `${meal.name} pulada — macros redistribuídos!` : `${meal.name} restaurada`);
    },
    stepQty(mealId, uid, dir) {
      const view = computeDayView();
      const meal = view.day.meals.find((m) => m.id === mealId);
      const item = meal && meal.items.find((i) => i.uid === uid);
      if (!item) return;
      const f = window.FOODS[item.foodId];
      const step = f ? f.step : 10;
      const base = (!item.checked && view.effectiveMap[uid] && view.effectiveMap[uid].adjusted) ? view.effectiveMap[uid].qty : item.qty;
      item.qty = Math.max(step, base + dir * step);
      item.userEdited = true;
      saveState();
      renderToday();
    },
    editExactQty(mealId, uid) {
      const view = computeDayView();
      const meal = view.day.meals.find((m) => m.id === mealId);
      const item = meal && meal.items.find((i) => i.uid === uid);
      if (!item) return;
      const f = window.FOODS[item.foodId];
      const cur = (!item.checked && view.effectiveMap[uid] && view.effectiveMap[uid].adjusted) ? view.effectiveMap[uid].qty : item.qty;
      const input = prompt(`Digite a quantidade exata de "${f.name}" (${f.unit}):`, String(cur));
      if (input === null) return;
      const val = Math.round(parseFloat(input.replace(',', '.')));
      if (!val || val <= 0) {
        if (val === 0 && confirm(`Remover "${f.name}" desta refeição?`)) {
          meal.items = meal.items.filter((i) => i.uid !== uid);
          saveState();
          renderToday();
        }
        return;
      }
      item.qty = val;
      item.userEdited = true;
      saveState();
      renderToday();
    },
    removeMealItem(mealId, uid) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      const item = meal.items.find((i) => i.uid === uid);
      if (!item) return;
      const f = window.FOODS[item.foodId];
      meal.items = meal.items.filter((i) => i.uid !== uid);
      saveState();
      closeModal();
      renderToday();
      showToast(`Removido: ${f ? f.name : 'alimento'}`);
    },
    selectMealOption(mealId, optIdx) {
      const day = getCurrentDay();
      const plan = getPlan();
      const meal = day.meals.find((m) => m.id === mealId);
      const pm = plan.meals.find((x) => x.id === mealId);
      if (!meal || !pm || !pm.options[optIdx]) return;
      meal.optionIndex = optIdx;
      meal.marmitaName = null;
      meal.skipped = false;
      meal.items = pm.options[optIdx].items.map((it) => ({
        uid: makeUid(meal.id),
        foodId: it.foodId,
        qty: it.qty,
        checked: false,
        userEdited: false
      }));
      saveState();
      renderToday();
    },
    openSwapModal,
    updateSwapSearch(q) { if (ui.swapCtx) { ui.swapCtx.query = q; renderSwapModalContent(false); } },
    setSwapFilterMode(m) { if (ui.swapCtx) { ui.swapCtx.filterMode = m; renderSwapModalContent(false); } },
    toggleSwapAllGroups(v) { if (ui.swapCtx) { ui.swapCtx.allGroups = !!v; renderSwapModalContent(false); } },
    toggleSwapHideLactose(v) { if (ui.swapCtx) { ui.swapCtx.hideLactose = !!v; renderSwapModalContent(false); } },
    confirmSwap(mealId, uid, newFoodId, newQty) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      const item = meal && meal.items.find((i) => i.uid === uid);
      if (!item) return;
      item.foodId = newFoodId;
      item.qty = newQty;
      item.userEdited = true;
      recordRecentFood(newFoodId);
      saveState();
      closeModal();
      renderToday();
      const nf = window.FOODS[newFoodId];
      showToast(`Trocado: ${nf.name} (${newQty}${nf.unit})`);
    },
    openAddFoodToMealModal,
    updateAddFoodSearch(q) { if (ui.addFoodCtx) { ui.addFoodCtx.query = q; renderAddFoodModalContent(false); } },
    setAddFilterMode(m) { if (ui.addFoodCtx) { ui.addFoodCtx.filterMode = m; renderAddFoodModalContent(false); } },
    toggleAddFoodHideLactose(v) { if (ui.addFoodCtx) { ui.addFoodCtx.hideLactose = !!v; renderAddFoodModalContent(false); } },
    addFoodToMeal(mealId, foodId) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      const qtyEl = document.getElementById('addfood-qty');
      const qty = Math.max(5, parseInt(qtyEl ? qtyEl.value : '100', 10) || 100);
      meal.skipped = false;
      meal.items.push({ uid: makeUid(meal.id), foodId, qty, checked: false, userEdited: true });
      recordRecentFood(foodId);
      saveState();
      closeModal();
      renderToday();
      showToast(`Adicionado ${window.FOODS[foodId].name} (${qty}${window.FOODS[foodId].unit})`);
    },
    toggleFavoriteFood(foodId, modalType) {
      if (!Array.isArray(state.favorites)) state.favorites = [];
      const idx = state.favorites.indexOf(foodId);
      if (idx >= 0) state.favorites.splice(idx, 1);
      else state.favorites.unshift(foodId);
      saveState();
      if (modalType === 'swap') renderSwapModalContent(false);
      else if (modalType === 'add') renderAddFoodModalContent(false);
      else if (modalType === 'quicklog') renderQuickLogModal(false);
    },
    openPickMarmitaModal,
    openUseMarmitaMealPicker,
    applyMarmitaToMeal(mealId, marmitaId) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      const marm = state.marmitas.find((x) => x.id === marmitaId);
      if (!meal || !marm) return;
      meal.skipped = false;
      meal.marmitaName = marm.name;
      meal.items = marm.items.map((it) => ({
        uid: makeUid('m'),
        foodId: it.foodId,
        qty: it.qty,
        checked: false,
        userEdited: false
      }));
      if (marm.stock > 0) marm.stock -= 1;
      state.activeTab = 'today';
      saveState();
      closeModal();
      renderAll();
      showToast(`Marmita aplicada em ${meal.name}! (-1 no estoque)`);
    },
    stepMarmitaStock(marmitaId, delta) {
      const m = state.marmitas.find((x) => x.id === marmitaId);
      if (!m) return;
      m.stock = Math.max(0, (m.stock || 0) + delta);
      saveState();
      renderMarmitas();
    },
    setMarmitaSearch(val) { ui.marmitaSearch = val; renderMarmitas(); },
    openMarmitaEditor,
    setDraftFoodSearch(val) { ui.draftFoodSearch = val; renderDraftSearchResults(); },
    addDraftItemById(foodId) {
      syncDraftFieldsFromDom();
      const qty = Math.max(5, parseInt((document.getElementById('draft-add-qty') || {}).value, 10) || 100);
      ui.draftMarmita.items.push({ foodId, qty });
      ui.draftFoodSearch = '';
      renderMarmitaEditorModal();
    },
    updateDraftItemQty(idx, val) {
      syncDraftFieldsFromDom();
      ui.draftMarmita.items[idx].qty = Math.max(1, parseInt(val, 10) || 10);
      renderMarmitaEditorModal();
    },
    removeDraftItem(idx) {
      syncDraftFieldsFromDom();
      ui.draftMarmita.items.splice(idx, 1);
      renderMarmitaEditorModal();
    },
    saveDraftMarmita() {
      syncDraftFieldsFromDom();
      const d = ui.draftMarmita;
      d.name = (d.name || '').trim();
      d.notes = (d.notes || '').trim();
      if (!d.name) { showToast('Dê um nome para a marmita!'); return; }
      if (!d.items.length) { showToast('Adicione pelo menos 1 ingrediente.'); return; }
      const idx = state.marmitas.findIndex((x) => x.id === d.id);
      if (idx >= 0) state.marmitas[idx] = clone(d);
      else state.marmitas.unshift(clone(d));
      saveState();
      closeModal();
      renderMarmitas();
      showToast('Marmita salva com sucesso!');
    },
    deleteMarmita(id) {
      if (!confirm('Excluir esta marmita?')) return;
      state.marmitas = state.marmitas.filter((m) => m.id !== id);
      saveState();
      renderMarmitas();
      showToast('Marmita removida.');
    },
    openExtraModal,
    saveExtra() {
      const name = (document.getElementById('ex-name').value || '').trim() || 'Extra';
      const kcal = parseInt(document.getElementById('ex-kcal').value, 10) || 0;
      const p = parseFloat(document.getElementById('ex-p').value) || 0;
      const c = parseFloat(document.getElementById('ex-c').value) || 0;
      const g = parseFloat(document.getElementById('ex-g').value) || 0;
      if (kcal <= 0) { showToast('Informe as calorias do extra.'); return; }
      const day = getCurrentDay();
      if (!day.extras) day.extras = [];
      day.extras.push({ name, kcal, p, c, g });
      saveState();
      closeModal();
      renderToday();
      showToast('Extra registrado — restante do dia rebalanceado!');
    },
    removeExtra(idx) {
      const day = getCurrentDay();
      day.extras.splice(idx, 1);
      saveState();
      renderToday();
    },
    resetDay() {
      if (!confirm('Resetar todas as marcações e ajustes deste dia?')) return;
      state.days[state.selectedDate] = buildDayFromPlan(state.activePlan);
      saveState();
      renderToday();
      showToast('Dia resetado para o plano original.');
    },
    setSubGroup(g) {
      ui.subGroup = g;
      ui.subSearch = '';
      const first = Object.values(window.FOODS).find((f) => f.curated && f.group === g) || window.FOOD_SEARCH_INDEX.find((f) => f.group === g);
      if (first) {
        ui.subBaseFood = first.id;
        ui.subBaseQty = g === 'fat' ? 10 : (g === 'bread' ? 50 : 120);
      }
      renderSubs();
    },
    setSubAllGroups(v) { ui.subAllGroups = !!v; renderSubs(); },
    setSubBaseFood(fid) { ui.subBaseFood = fid; renderSubs(); showToast('Base alterada para ' + window.FOODS[fid].name); },
    setSubBaseQty(q) { ui.subBaseQty = Math.max(5, parseInt(q, 10) || 100); renderSubs(); },
    setSubSearch(s) {
      ui.subSearch = s;
      const pos = (document.getElementById('subs-search-input') || {}).selectionStart;
      renderSubs();
      const inp = document.getElementById('subs-search-input');
      if (inp) { inp.focus(); if (typeof pos === 'number') inp.setSelectionRange(pos, pos); }
    },
    openFitdaysModal,
    saveFitdaysEntry() {
      const res = window.HealthBridge.addManualFitdaysEntry({
        weightKg: document.getElementById('fd-weight').value,
        bodyFatPct: document.getElementById('fd-bf').value,
        waterPct: document.getElementById('fd-water').value,
        visceralFat: document.getElementById('fd-visc').value,
        date: document.getElementById('fd-date').value
      });
      if (!res) { showToast('Informe um peso válido.'); return; }
      closeModal();
      renderBody();
      showToast('Pesagem Fitdays registrada!');
    },
    async syncHealthConnect() {
      showToast('Sincronizando com Health Connect...');
      const res = await window.HealthBridge.syncFromHealthConnect();
      renderBody();
      showToast(res.message);
    },
    exportBackup() {
      const payload = {
        version: APP_VERSION,
        exportedAt: new Date().toISOString(),
        appState: state,
        healthState: window.HealthBridge.loadHealthState()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nutriguide-backup-${todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON baixado!');
    },
    triggerImportBackup() {
      const el = document.getElementById('backup-file-input');
      if (el) el.click();
    },
    handleImportBackup(input) {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (data.appState && data.appState.days) {
            state = data.appState;
            saveState();
          }
          if (data.healthState && data.healthState.history) {
            window.HealthBridge.saveHealthState(data.healthState);
          }
          renderAll();
          showToast('Backup restaurado com sucesso!');
        } catch (_) {
          showToast('Arquivo de backup inválido.');
        }
      };
      reader.readAsText(file);
    },
    async forceOTAUpdate() {
      showToast('Buscando versão mais recente...');
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.update()));
        }
      } catch (_) {}
      location.reload();
    },

    // === AÇÕES DAS 10 MELHORIAS (v3.0) ===
    openShoppingListModal,
    setShopDays(d) { ui.shopDays = d; openShoppingListModal(); },
    setShopIncludeMarmitas(v) { ui.shopIncludeMarmitas = !!v; openShoppingListModal(); },
    toggleShoppingItem(foodId) {
      if (!state.shoppingChecked) state.shoppingChecked = {};
      state.shoppingChecked[foodId] = !state.shoppingChecked[foodId];
      saveState();
      openShoppingListModal();
    },
    clearShoppingChecked() {
      state.shoppingChecked = {};
      saveState();
      openShoppingListModal();
      showToast('Lista de compras desmarcada.');
    },
    copyShoppingList() {
      const plan = getPlan();
      const items = window.NutriFeatures.generateShoppingList(plan, ui.shopDays, state.marmitas, ui.shopIncludeMarmitas);
      const lines = [`🛒 *Lista de Compras NutriGuide (${ui.shopDays} dias — ${plan.shortLabel || plan.name})*`];
      items.forEach((it) => {
        const mark = (state.shoppingChecked && state.shoppingChecked[it.foodId]) ? '✅' : '⬜';
        const q = it.rawQty
          ? `${window.NutriFeatures.formatShopQty(it.rawQty, it.unit)} (${it.rawLabel})`
          : window.NutriFeatures.formatShopQty(it.totalQty, it.unit);
        lines.push(`${mark} ${it.name}: ${q}`);
      });
      const txt = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('Lista copiada para colar no WhatsApp!')).catch(() => showToast('Não foi possível copiar.'));
      } else {
        prompt('Copie sua lista:', txt);
      }
    },

    openRemindersModal,
    async saveReminders() {
      state.reminders = {
        water: !!(document.getElementById('rem-water') || {}).checked,
        caffeineCutoff: !!(document.getElementById('rem-caf') || {}).checked,
        meals: !!(document.getElementById('rem-meals') || {}).checked,
        fitdays: !!(document.getElementById('rem-fitdays') || {}).checked
      };
      saveState();
      const res = await window.NutriFeatures.syncNativeReminders(state.reminders, getPlan());
      closeModal();
      showToast(res.message);
    },

    openWeeklyBankModal,
    toggleWeeklyBank(v) { state.useWeeklyBank = !!v; saveState(); openWeeklyBankModal(); renderToday(); },
    setWeekendReserve(v) { state.weekendReserveKcal = Number(v) || 0; saveState(); openWeeklyBankModal(); renderToday(); },

    openSupplementsModal,
    toggleSupplement(suppId) {
      const day = getCurrentDay();
      if (!day.supps) day.supps = {};
      day.supps[suppId] = !day.supps[suppId];
      saveState();
      renderToday();
    },
    saveNewSupplement() {
      const inp = document.getElementById('new-supp-name');
      const name = (inp ? inp.value : '').trim();
      if (!name) { showToast('Digite o nome do suplemento.'); return; }
      state.supplements.push({ id: makeUid('sup'), name, tag: '', time: 'Diário' });
      saveState();
      openSupplementsModal();
      renderToday();
      showToast(`Adicionado: ${name}`);
    },
    removeSupplement(suppId) {
      state.supplements = (state.supplements || []).filter((s) => s.id !== suppId);
      saveState();
      openSupplementsModal();
      renderToday();
      showToast('Suplemento removido.');
    },

    copyYesterdayToToday() {
      const [y, m, d] = state.selectedDate.split('-').map(Number);
      const prev = new Date(y, m - 1, d - 1);
      const prevIso = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}-${String(prev.getDate()).padStart(2, '0')}`;
      const prevDay = state.days && state.days[prevIso];
      if (!prevDay || !prevDay.meals) {
        showToast('Nenhum registro encontrado no dia anterior.');
        return;
      }
      if (!confirm('Copiar refeições e porções do dia anterior para hoje (desmarcadas)?')) return;
      const cur = getCurrentDay();
      cur.planId = prevDay.planId || cur.planId;
      cur.meals = clone(prevDay.meals).map((meal) => ({
        ...meal,
        items: meal.items.map((it) => ({ ...it, uid: makeUid(meal.id), checked: false }))
      }));
      saveState();
      renderAll();
      showToast('Refeições de ontem copiadas para hoje!');
    },

    toggleDynamicTmb(v) {
      state.dynamicTmbAdjust = !!v;
      saveState();
      renderAll();
      showToast(v ? 'Ajuste dinâmico de TMB ativado!' : 'Meta fixa do plano mantida.');
    },

    openCookingConverterModal,
    setConvFood(fid) { ui.convFoodId = fid; renderCookingConverterModal(); },
    setConvDir(dir) { ui.convDir = dir; renderCookingConverterModal(); },
    setConvQty(val) { ui.convQty = Math.max(10, parseInt(val, 10) || 100); renderCookingConverterModal(); },

    openRestaurantModal,
    setRestPortion(m) { ui.restPortion = m; openRestaurantModal(); },
    addRestaurantPreset(presetId) {
      const p = window.NutriFeatures.RESTAURANT_PRESETS.find((x) => x.id === presetId);
      if (!p) return;
      const mult = ui.restPortion || 1.0;
      const sizeLbl = mult === 0.75 ? 'P' : (mult === 1.35 ? 'G' : 'M');
      const day = getCurrentDay();
      if (!day.extras) day.extras = [];
      day.extras.push({
        name: `${p.icon} ${p.name} (${sizeLbl})`,
        kcal: Math.round(p.kcal * mult),
        p: Math.round(p.p * mult),
        c: Math.round(p.c * mult),
        g: Math.round(p.g * mult)
      });
      saveState();
      closeModal();
      renderToday();
      showToast(`Registrado (${Math.round(p.kcal * mult)} kcal) — restante do dia rebalanceado!`);
    },

    openCloudSyncModal,
    async saveCloudConfig() {
      const token = (document.getElementById('cloud-token') || {}).value || '';
      const gistId = (document.getElementById('cloud-gist-id') || {}).value || '';
      const autoSync = !!(document.getElementById('cloud-auto') || {}).checked;
      window.NutriFeatures.saveCloudConfig({ token: token.trim(), gistId: gistId.trim(), autoSync, lastCloudSync: null });
      closeModal();
      if (token.trim()) {
        await window.NutriApp.cloudSyncPush();
      } else {
        renderBody();
        showToast('Configuração de nuvem limpa.');
      }
    },
    async cloudSyncPush() {
      showToast('☁️ Enviando backup para a nuvem...');
      const payload = {
        version: APP_VERSION,
        exportedAt: new Date().toISOString(),
        appState: state,
        healthState: window.HealthBridge.loadHealthState()
      };
      const res = await window.NutriFeatures.pushToGist(payload);
      renderBody();
      showToast(res.message);
    },
    async cloudSyncPull() {
      showToast('☁️ Baixando backup da nuvem...');
      const res = await window.NutriFeatures.pullFromGist();
      if (res.ok && res.data) {
        if (res.data.appState && res.data.appState.days) {
          state = res.data.appState;
          saveState();
        }
        if (res.data.healthState && res.data.healthState.history) {
          window.HealthBridge.saveHealthState(res.data.healthState);
        }
        renderAll();
      }
      showToast(res.message);
    },
    // === v3.5 AÇÕES (NUTRISCORE, BARCODE OFF, O QUE COMER, TIMER/JEJUM) ===
    openNutriScoreModal,
    openBarcodeScannerModal,
    startBarcodeCamera,
    triggerBarcodePhoto() {
      const el = document.getElementById('barcode-photo-input');
      if (el) { el.value = ''; el.click(); }
    },
    async scanBarcodeFromFile(input) {
      const file = input && input.files && input.files[0];
      if (!file) return;
      const status = document.getElementById('barcode-status');
      if (!('BarcodeDetector' in window)) {
        if (status) status.textContent = 'Leitor automático de imagem indisponível neste aparelho — digite o EAN abaixo.';
        showToast('Digite o código EAN manualmente.');
        return;
      }
      try {
        if (status) status.textContent = 'Lendo código de barras da foto...';
        const bmp = await createImageBitmap(file);
        const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
        const codes = await detector.detect(bmp);
        if (codes && codes.length && codes[0].rawValue) {
          await lookupBarcodeValue(codes[0].rawValue);
        } else {
          if (status) status.textContent = 'Nenhum código de barras detectado na foto. Tente aproximar mais ou digite o EAN.';
          showToast('Código não detectado na foto.');
        }
      } catch (e) {
        if (status) status.textContent = 'Erro ao ler a foto. Tente novamente ou digite o EAN.';
      }
    },
    stopBarcodeCameraBtn() {
      stopBarcodeCamera();
      const camBox = document.getElementById('barcode-cam-box');
      if (camBox) camBox.style.display = 'none';
      showToast('Câmera parada.');
    },
    setScanMeal(mid) { ui.scanMealId = mid; },
    async lookupManualBarcode() {
      const inp = document.getElementById('barcode-manual-input');
      const code = (inp ? inp.value : '').trim();
      if (!code) { showToast('Digite um código de barras.'); return; }
      await lookupBarcodeValue(code);
    },
    confirmAddScannedFood() {
      if (!ui.scanProduct || !ui.scanProduct.food) return;
      const f = ui.scanProduct.food;
      const qtyEl = document.getElementById('scan-qty-input');
      const qty = Math.max(5, parseInt(qtyEl ? qtyEl.value : '100', 10) || 100);
      if (!state.customFoods) state.customFoods = {};
      state.customFoods[f.id] = f;
      if (!window.FOODS[f.id]) {
        window.FOODS[f.id] = f;
        window.FOOD_SEARCH_INDEX.unshift(f);
      }
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === ui.scanMealId) || day.meals[0];
      if (meal) {
        meal.skipped = false;
        meal.items.push({ uid: makeUid(meal.id), foodId: f.id, qty, checked: false, userEdited: true });
      }
      recordRecentFood(f.id);
      saveState();
      closeModal();
      renderToday();
      showToast(`Adicionado: ${f.name} (${qty}g)`);
    },

    openWhatToEatModal,
    applySuggestionToMeal(sugId, mealId) {
      const sug = (ui.lastSuggestions || []).find((x) => x.id === sugId);
      if (!sug) return;
      if (sug.marmitaId) {
        window.NutriApp.applyMarmitaToMeal(mealId, sug.marmitaId);
        return;
      }
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      meal.skipped = false;
      meal.marmitaName = null;
      meal.items = sug.items.map((it) => ({
        uid: makeUid(meal.id),
        foodId: it.foodId,
        qty: it.qty,
        checked: false,
        userEdited: true
      }));
      saveState();
      closeModal();
      renderToday();
      showToast(`Sugestão aplicada em ${meal.name}!`);
    },

    openTimerFastingModal,
    setFastingGoal(h) { state.fastingGoalHours = h; saveState(); openTimerFastingModal(); },
    toggleFasting() {
      if (state.fastingStart) {
        state.fastingStart = null;
        showToast('Jejum encerrado!');
      } else {
        state.fastingStart = Date.now();
        showToast('Jejum iniciado!');
      }
      saveState();
      openTimerFastingModal();
    },
    startKitchenTimer(label, minutes) {
      const sec = Math.max(10, Math.round(minutes * 60));
      state.kitchenTimer = { label, endTime: Date.now() + sec * 1000 };
      saveState();
      startKitchenTicker();
      window.NutriFeatures.scheduleTimerNotification(label, sec);
      openTimerFastingModal();
      showToast(`Timer: ${label} (${minutes} min) iniciado!`);
    },
    startCustomKitchenTimer() {
      const raw = prompt('Quantos minutos para o timer de cozinha?', '10');
      if (!raw) return;
      const mins = parseFloat(raw.replace(',', '.'));
      if (!mins || mins <= 0) return;
      window.NutriApp.startKitchenTimer(`Preparo ${mins}m`, mins);
    },
    cancelKitchenTimer() {
      state.kitchenTimer = null;
      saveState();
      if (ui.timerInterval) { clearInterval(ui.timerInterval); ui.timerInterval = null; }
      const orbLbl = document.getElementById('orb-timer-lbl');
      if (orbLbl) orbLbl.textContent = 'Timer';
      openTimerFastingModal();
      showToast('Timer cancelado.');
    },
    // === v3.6 MENU RÁPIDO DE LOG DE REFEIÇÃO ===
    openQuickLogModal,
    setQuickLogMeal(mealId) { if (ui.quickLogCtx) { ui.quickLogCtx.mealId = mealId; renderQuickLogModal(true); } },
    setQuickLogTab(tab) { if (ui.quickLogCtx) { ui.quickLogCtx.tab = tab; renderQuickLogModal(true); } },
    setQuickLogQuery(q) { if (ui.quickLogCtx) { ui.quickLogCtx.query = q; renderQuickLogModal(false); } },
    setQuickLogQty(val) {
      if (!ui.quickLogCtx) return;
      ui.quickLogCtx.qty = Math.max(5, parseInt(val, 10) || 100);
      renderQuickLogModal(true);
    },
    setQuickLogFilter(fm) { if (ui.quickLogCtx) { ui.quickLogCtx.filterMode = fm; renderQuickLogModal(true); } },
    toggleQuickLogLactose(v) { if (ui.quickLogCtx) { ui.quickLogCtx.hideLactose = !!v; renderQuickLogModal(true); } },
    quickLogAddFood(foodId) {
      if (!ui.quickLogCtx) return;
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === ui.quickLogCtx.mealId);
      const f = window.FOODS[foodId];
      if (!meal || !f) return;
      const qty = ui.quickLogCtx.qty || 100;
      meal.skipped = false;
      meal.items.push({ uid: makeUid(meal.id), foodId, qty, checked: true, userEdited: true });
      state.lastMealAt = Date.now();
      state.fastingStart = null;
      recordRecentFood(foodId);
      saveState();
      renderToday();
      renderQuickLogModal(false);
      showToast(`+ ${f.name.split('(')[0].trim()} (${qty}${f.unit}) logado!`);
    },
    quickLogRemoveItem(mealId, uid) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      meal.items = meal.items.filter((i) => i.uid !== uid);
      saveState();
      renderToday();
      renderQuickLogModal(false);
    },
    quickLogApplyOption(mealId, optIdx) {
      const day = getCurrentDay();
      const plan = getPlan();
      const meal = day.meals.find((m) => m.id === mealId);
      const pm = plan.meals.find((x) => x.id === mealId);
      if (!meal || !pm || !pm.options[optIdx]) return;
      meal.optionIndex = optIdx;
      meal.marmitaName = null;
      meal.skipped = false;
      meal.items = pm.options[optIdx].items.map((it) => ({
        uid: makeUid(meal.id),
        foodId: it.foodId,
        qty: it.qty,
        checked: true,
        userEdited: false
      }));
      state.lastMealAt = Date.now();
      state.fastingStart = null;
      saveState();
      closeModal();
      renderAll();
      showToast(`${pm.options[optIdx].label} logada em ${meal.name}!`);
    },
    quickLogApplyMarmita(mealId, marmitaId) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      const marm = state.marmitas.find((x) => x.id === marmitaId);
      if (!meal || !marm) return;
      meal.skipped = false;
      meal.marmitaName = marm.name;
      meal.items = marm.items.map((it) => ({
        uid: makeUid('m'),
        foodId: it.foodId,
        qty: it.qty,
        checked: true,
        userEdited: false
      }));
      if (marm.stock > 0) marm.stock -= 1;
      state.lastMealAt = Date.now();
      state.fastingStart = null;
      saveState();
      closeModal();
      renderAll();
      showToast(`Marmita logada em ${meal.name}! (-1 pote)`);
    },
    closeModal
  };

  // ==================== GESTO DE VOLTAR (ANDROID / CAPACITOR) ====================
  let lastBackPressMs = 0;

  function setupBackNavigation() {
    const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (capApp && typeof capApp.addListener === 'function') {
      capApp.addListener('backButton', () => {
        const modal = document.getElementById('modal-overlay');
        if (modal && modal.classList.contains('open')) {
          closeModal();
          return;
        }
        if (state.activeTab !== 'today') {
          state.activeTab = 'today';
          saveState();
          renderAll();
          return;
        }
        const now = Date.now();
        if (now - lastBackPressMs < 2000) {
          capApp.exitApp();
        } else {
          lastBackPressMs = now;
          showToast('Toque em voltar novamente para sair');
        }
      });
    }
  }

  async function checkAutoOTA() {
    if (!location.protocol.startsWith('http')) return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.version && data.version !== APP_VERSION) {
        const lastReload = sessionStorage.getItem('nutriguide_ota_reloaded');
        if (lastReload === data.version) return;
        sessionStorage.setItem('nutriguide_ota_reloaded', data.version);
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        location.reload();
      }
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    setupBackNavigation();
    checkAutoOTA();
    if (state.kitchenTimer && state.kitchenTimer.endTime > Date.now()) startKitchenTicker();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      let swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (swReloaded) return;
        swReloaded = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.update().catch(() => {});
      }).catch(() => {});
    }
  });
})();
