// NutriGuide v2.1 — Guia Interativo de Dieta (4 Modos, TBCA 5.100+ alimentos, Rebalanceamento Universal, Marmitas, Health Connect/Fitdays)

(function () {
  const APP_KEY = 'nutriguide_state_v1';
  const APP_VERSION = '2.1.0';
  let uidCounter = 1;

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
    swapCtx: null,       // { mealId, itemUid, query, allGroups, hideLactose }
    addFoodCtx: null,    // { mealId, query, hideLactose }
    toastTimer: null
  };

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
    const bonusKcal = (key === todayKey()) ? getActiveBonusKcal(plan) : 0;
    const targets = {
      kcal: plan.targets.kcal + bonusKcal,
      p: plan.targets.p,
      c: plan.targets.c + Math.round((bonusKcal * 0.75) / 4),
      g: plan.targets.g + Math.round((bonusKcal * 0.25) / 9),
      waterMl: plan.targets.waterMl,
      steps: plan.targets.steps,
      bonusKcal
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
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#0b1117' : '#f8fafc');
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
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
      pill.textContent = (plan.shortLabel || plan.name) + ' ▾';
      pill.classList.toggle('super', plan.id === 'super_cutting');
      pill.classList.toggle('cutting', plan.id === 'cutting');
      pill.classList.toggle('maint', plan.id === 'maintenance');
    }

    if (state.activeTab === 'today') renderToday();
    else if (state.activeTab === 'marmitas') renderMarmitas();
    else if (state.activeTab === 'subs') renderSubs();
    else if (state.activeTab === 'body') renderBody();
  }

  // -------------------- ABA 1: HOJE --------------------
  function renderToday() {
    const view = computeDayView();
    const { day, plan, targets, consumed, effectiveMap, rebalanceMsg } = view;
    const container = document.getElementById('tab-today');

    const kcalPct = Math.min(100, Math.round((consumed.kcal / Math.max(1, targets.kcal)) * 100));
    const remKcal = targets.kcal - consumed.kcal;
    const waterPct = Math.min(100, Math.round((day.waterMl / targets.waterMl) * 100));
    const dashOffset = 251.2 - (251.2 * kcalPct) / 100;

    const pPct = Math.min(100, Math.round((consumed.p / targets.p) * 100));
    const cPct = Math.min(100, Math.round((consumed.c / targets.c) * 100));
    const gPct = Math.min(100, Math.round((consumed.g / targets.g) * 100));

    // Micronutrientes Genéticos (Genera DNA Targets)
    const fibPct = Math.min(100, Math.round((consumed.fib / 35) * 100));
    const vitCPct = Math.min(100, Math.round((consumed.vitC / 150) * 100));
    const caPct = Math.min(100, Math.round((consumed.ca / 1000) * 100));
    const znPct = Math.min(100, Math.round((consumed.zn / 11) * 100));

    const mealsHtml = day.meals.map((meal) => {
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

        const lacBadge = f.lactose ? `<span class="chip chip-red">⚠️ Lactose</span>` : '';

        return `
          <div class="food-row ${it.checked ? 'checked' : ''} ${eff.adjusted ? 'rebalanced' : ''}">
            <button class="check-box ${it.checked ? 'on' : ''}" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')" aria-label="Marcar ${escapeHtml(f.name)}">
              ${it.checked ? '✓' : ''}
            </button>
            <div class="food-info" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')">
              <div class="food-name">${escapeHtml(f.name)} ${lacBadge}</div>
              <div class="food-sub">${qtyBadge} • ${m.kcal} kcal • P ${m.p}g • C ${m.c}g • G ${m.g}g</div>
            </div>
            <div class="food-actions">
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', -1)" title="Diminuir">−</button>
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', 1)" title="Aumentar">+</button>
              <button class="mini-btn swap" onclick="NutriApp.openSwapModal('${meal.id}', '${it.uid}')" title="Trocar ingrediente (TBCA)">⇄</button>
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
                ${meal.marmitaName ? `<span class="chip chip-amber">🍱 ${escapeHtml(meal.marmitaName)}</span>` : ''}
              </div>
              <div class="meal-meta">
                ${meal.skipped ? 'Pulada • calorias redistribuídas' : `${mealTotals.kcal} kcal • P ${Math.round(mealTotals.p)}g • C ${Math.round(mealTotals.c)}g • G ${Math.round(mealTotals.g)}g`}
              </div>
            </div>
            <div class="meal-top-btns">
              ${!meal.skipped ? `<button class="icon-pill ${allChecked ? 'done' : ''}" onclick="NutriApp.toggleWholeMeal('${meal.id}')" title="Marcar prato completo">${allChecked ? '✓ Feito' : '✓ Tudo'}</button>` : ''}
              <button class="icon-pill ghost" onclick="NutriApp.toggleSkipMeal('${meal.id}')" title="Pular / Restaurar">${meal.skipped ? 'Restaurar' : 'Pular'}</button>
            </div>
          </div>

          ${!meal.skipped ? `
            <div class="opt-row">
              ${optionsPills}
              <button class="opt-pill marmita-btn" onclick="NutriApp.openPickMarmitaModal('${meal.id}')">🍱 Marmita</button>
              <button class="opt-pill add-item-btn" onclick="NutriApp.openAddFoodToMealModal('${meal.id}')">+ TBCA</button>
            </div>
            <div class="food-list">${itemsHtml}</div>
          ` : ''}
        </section>
      `;
    }).join('');

    const extrasHtml = (day.extras || []).length ? `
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
            <button class="mini-btn" onclick="NutriApp.removeExtra(${i})">✕</button>
          </div>
        `).join('')}
      </section>
    ` : '';

    container.innerHTML = `
      <div class="date-strip">
        <button class="mini-btn" onclick="NutriApp.shiftDate(-1)">‹</button>
        <div class="date-label">${formatDateBR(state.selectedDate)}</div>
        <button class="mini-btn" onclick="NutriApp.shiftDate(1)">›</button>
      </div>

      <section class="card summary-card">
        <div class="summary-top">
          <div class="ring-wrap">
            <svg viewBox="0 0 96 96" class="kcal-ring">
              <circle cx="48" cy="48" r="40" class="ring-bg"/>
              <circle cx="48" cy="48" r="40" class="ring-fg ${remKcal < -80 ? 'over' : ''}"
                stroke-dasharray="251.2" stroke-dashoffset="${dashOffset}"/>
            </svg>
            <div class="ring-center">
              <div class="ring-val">${consumed.kcal}</div>
              <div class="ring-lbl">/ ${targets.kcal}</div>
            </div>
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

        <!-- Rastreador de Micronutrientes Genéticos (Genera DNA) -->
        <div class="micro-strip">
          <div class="micro-pill"><span>Fibras</span><strong>${consumed.fib}/35g</strong><div class="mini-bar"><div style="width:${fibPct}%"></div></div></div>
          <div class="micro-pill"><span>Vit C</span><strong>${consumed.vitC}/150mg</strong><div class="mini-bar"><div style="width:${vitCPct}%"></div></div></div>
          <div class="micro-pill"><span>Cálcio</span><strong>${consumed.ca}/1000mg</strong><div class="mini-bar"><div style="width:${caPct}%"></div></div></div>
          <div class="micro-pill"><span>Zinco</span><strong>${consumed.zn}/11mg</strong><div class="mini-bar"><div style="width:${znPct}%"></div></div></div>
        </div>

        <div class="summary-footer">
          <label class="switch-row">
            <input type="checkbox" ${state.autoRebalance ? 'checked' : ''} onchange="NutriApp.toggleAutoRebalance(this.checked)">
            <span>Auto-ajustar porções</span>
          </label>
          <div style="display:flex;gap:10px;align-items:center;">
            ${targets.bonusKcal > 0 ? `<span class="chip chip-green">+${targets.bonusKcal} kcal ativo</span>` : ''}
            <button class="text-btn" onclick="NutriApp.openExtraModal()">+ Extra</button>
          </div>
        </div>

        ${rebalanceMsg ? `<div class="rebalance-banner ${rebalanceMsg.type}">⚡ ${rebalanceMsg.text}</div>` : ''}
      </section>

      <section class="card water-card">
        <div class="water-head">
          <div>
            <strong>💧 Hidratação</strong>
            <span class="muted-sm"> • Meta ${(targets.waterMl / 1000).toFixed(1)} L</span>
          </div>
          <strong class="water-val">${(day.waterMl / 1000).toFixed(2)} L</strong>
        </div>
        <div class="bar"><div class="bar-fill water" style="width:${waterPct}%"></div></div>
        <div class="water-btns">
          <button class="chip-btn" onclick="NutriApp.addWater(250)">+250 ml</button>
          <button class="chip-btn" onclick="NutriApp.addWater(500)">+500 ml</button>
          <button class="chip-btn ghost" onclick="NutriApp.addWater(-250)">−250 ml</button>
        </div>
      </section>

      ${mealsHtml}
      ${extrasHtml}

      <div class="bottom-actions">
        <button class="btn-outline" onclick="NutriApp.resetDay()">↻ Resetar dia</button>
      </div>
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
          ${m.notes ? `<p class="muted-sm" style="margin-top:4px;">📝 ${escapeHtml(m.notes)}</p>` : ''}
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
          <h2>🍱 Minhas Marmitas</h2>
          <p class="muted-sm">Guarde pratos prontos usando qualquer alimento da TBCA, controle o estoque e aplique em 1 toque.</p>
        </div>
        <button class="btn-primary sm" onclick="NutriApp.openMarmitaEditor(null)">+ Nova</button>
      </div>
      <input type="search" class="search-input" placeholder="Buscar marmita..." value="${escapeHtml(ui.marmitaSearch)}" oninput="NutriApp.setMarmitaSearch(this.value)">
      ${cards || '<div class="empty-state">Nenhuma marmita encontrada. Crie a sua primeira!</div>'}
    `;
  }

  // -------------------- ABA 3: TROCAS / SUBSTITUIÇÕES (TBCA COMPLETA) --------------------
  function renderSubs() {
    const container = document.getElementById('tab-subs');
    const groupsHtml = Object.values(window.FOOD_GROUPS).map((g) => `
      <button class="opt-pill ${ui.subGroup === g.id ? 'active' : ''}" onclick="NutriApp.setSubGroup('${g.id}')">${g.icon} ${g.name.split(' ')[0]}</button>
    `).join('');

    const curatedGroupFoods = Object.values(window.FOODS).filter((f) => f.curated && f.group === ui.subGroup);
    const baseFood = window.FOODS[ui.subBaseFood] || curatedGroupFoods[0] || window.FOOD_SEARCH_INDEX[0];
    if (baseFood && baseFood.id !== ui.subBaseFood) ui.subBaseFood = baseFood.id;

    const baseMacros = window.calcItemMacros(ui.subBaseFood, ui.subBaseQty);
    const results = window.searchFoods(ui.subSearch, {
      group: ui.subAllGroups ? 'all' : ui.subGroup,
      hideLactose: state.hideLactoseDefault,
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

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>⚖️ Corpo, Fitdays &amp; DNA</h2>
          <p class="muted-sm">Bioimpedância Health Connect + histórico 7 dias + DNA Genera.</p>
        </div>
      </div>

      <section class="card hc-card">
        <div class="hc-top">
          <div>
            <strong>Health Connect &amp; Balança Fitdays</strong>
            <div class="muted-sm">
              ${hs.lastSync ? `Última sync: ${new Date(hs.lastSync).toLocaleString('pt-BR')}` : (nativeHC ? 'Pronto para conectar ao Health Connect' : 'Modo Web/PWA • Instale o APK para sync automático')}
            </div>
          </div>
          <span class="chip ${hs.connected ? 'chip-green' : ''}">${hs.connected ? 'Conectado' : (nativeHC ? 'Nativo' : 'Web')}</span>
        </div>
        <div class="hc-btns">
          <button class="btn-primary sm" onclick="NutriApp.syncHealthConnect()">↻ Sincronizar Health Connect</button>
          <button class="btn-outline sm" onclick="NutriApp.openFitdaysModal()">+ Registrar Fitdays</button>
        </div>
        <label class="switch-row" style="margin-top:10px;">
          <input type="checkbox" ${state.useActiveBonus ? 'checked' : ''} onchange="NutriApp.toggleActiveBonus(this.checked)">
          <span>Somar bônus de calorias ativas (Health Connect) na meta do dia</span>
        </label>
        <div class="hc-tip">
          💡 <strong>Fitdays:</strong> No app <em>Fitdays</em>, vá em <strong>Conta → Configurações → Health Connect</strong> e ative a sincronização.
        </div>
      </section>

      <section class="kpi-grid-app">
        <div class="kpi-tile"><span class="kpi-l">Peso</span><strong>${latest.weightKg} kg</strong><span class="muted-sm">Meta: 76–80 kg</span></div>
        <div class="kpi-tile"><span class="kpi-l">Gordura</span><strong>${latest.bodyFatPct}%</strong><span class="muted-sm">${latest.fatMassKg} kg</span></div>
        <div class="kpi-tile"><span class="kpi-l">Massa Magra</span><strong>${latest.leanMassKg} kg</strong><span class="muted-sm">Músculo ${latest.muscleMassKg} kg</span></div>
        <div class="kpi-tile"><span class="kpi-l">Água Corp.</span><strong>${latest.waterPct}%</strong><span class="muted-sm">Alvo: &gt;55%</span></div>
        <div class="kpi-tile"><span class="kpi-l">Visceral</span><strong>${latest.visceralFat}</strong><span class="muted-sm">Alvo: &lt;8,0</span></div>
        <div class="kpi-tile"><span class="kpi-l">TMB / IMC</span><strong>${latest.bmrKcal}</strong><span class="muted-sm">IMC ${latest.bmi}</span></div>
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
          <h3>Evolução de Peso (kg)</h3>
          <span class="muted-sm">${escapeHtml(latest.source || 'Fitdays')} • ${latest.date}</span>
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
        <h3 style="margin-bottom:8px;">🧬 Resumo Genético (Genera)</h3>
        <div class="dna-list">${dnaHtml}</div>
      </section>

      <section class="card">
        <div class="section-head">
          <h3>☁️ Backup &amp; Atualização Automática (v${APP_VERSION})</h3>
        </div>
        <p class="muted-sm" style="margin-bottom:9px;">O app carrega direto do GitHub Pages (igual ao Life Sheet) e atualiza sem precisar reinstalar o APK.</p>
        <div class="hc-btns">
          <button class="btn-outline sm" onclick="NutriApp.exportBackup()">⬇ Exportar Backup</button>
          <button class="btn-outline sm" onclick="NutriApp.triggerImportBackup()">⬆ Importar</button>
          <button class="btn-primary sm" onclick="NutriApp.forceOTAUpdate()">↻ Atualizar App</button>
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
    document.getElementById('modal-overlay').classList.remove('open');
  }

  // Modal de Troca Universal (TBCA + Curados, mesmo grupo ou todos os grupos)
  function openSwapModal(mealId, itemUid) {
    ui.swapCtx = { mealId, itemUid, query: '', allGroups: false, hideLactose: state.hideLactoseDefault };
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
    const results = window.searchFoods(ctx.query, {
      group: ctx.allGroups ? 'all' : curFood.group,
      excludeId: curFood.id,
      hideLactose: ctx.hideLactose,
      limit: 40
    });

    const listHtml = results.map((alt) => {
      const sub = window.calcSmartSubstitution(curFood.id, item.qty, alt.id);
      const warns = sub.warnings.map((w) => `<span class="chip chip-red">${w}</span>`).join('');
      return `
        <button class="swap-opt" onclick="NutriApp.confirmSwap('${ctx.mealId}', '${ctx.itemUid}', '${alt.id}', ${sub.qty})">
          <div style="min-width:0;flex:1;">
            <strong>${escapeHtml(alt.name)}</strong>
            <div class="muted-sm">${sub.macros.kcal} kcal • P ${sub.macros.p}g • C ${sub.macros.c}g • G ${sub.macros.g}g</div>
            <div class="tag-row"><span class="chip chip-green">Por ${sub.mode}</span>${alt.source ? '<span class="chip">TBCA</span>' : ''}${warns}</div>
          </div>
          <span class="sub-qty">${sub.qty}${alt.unit}</span>
        </button>
      `;
    }).join('');

    if (openFresh) {
      const html = `
        <p class="muted-sm" style="margin-bottom:8px;">
          Trocando <strong>${escapeHtml(curFood.name)} (${item.qty}${curFood.unit})</strong>:
        </p>
        <input id="swap-search-input" type="search" class="search-input" placeholder="Buscar qualquer alimento na TBCA..." value="${escapeHtml(ctx.query)}" oninput="NutriApp.updateSwapSearch(this.value)">
        <div class="filter-bar" style="margin-bottom:8px;">
          <label class="switch-row"><input type="checkbox" ${ctx.allGroups ? 'checked' : ''} onchange="NutriApp.toggleSwapAllGroups(this.checked)"><span>Todos os grupos</span></label>
          <label class="switch-row"><input type="checkbox" ${ctx.hideLactose ? 'checked' : ''} onchange="NutriApp.toggleSwapHideLactose(this.checked)"><span>Sem lactose</span></label>
        </div>
        <div id="swap-results-box" class="swap-list">${listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>'}</div>
      `;
      openModal('Trocar Ingrediente (TBCA)', html);
    } else {
      const box = document.getElementById('swap-results-box');
      if (box) box.innerHTML = listHtml || '<div class="empty-state">Nenhum alimento encontrado.</div>';
    }
  }

  // Modal para Adicionar Qualquer Alimento TBCA Direto na Refeição
  function openAddFoodToMealModal(mealId) {
    ui.addFoodCtx = { mealId, query: '', hideLactose: state.hideLactoseDefault };
    renderAddFoodModalContent(true);
  }

  function renderAddFoodModalContent(openFresh) {
    const ctx = ui.addFoodCtx;
    if (!ctx) return;
    const results = window.searchFoods(ctx.query, { group: 'all', hideLactose: ctx.hideLactose, limit: 40 });
    const listHtml = results.map((f) => `
      <button class="swap-opt" onclick="NutriApp.addFoodToMeal('${ctx.mealId}', '${f.id}')">
        <div style="min-width:0;flex:1;">
          <strong>${escapeHtml(f.name)}</strong>
          <div class="muted-sm">100${f.unit}: ${f.kcal} kcal • P ${f.p}g • C ${f.c}g • G ${f.g}g</div>
          ${f.lactose ? '<span class="chip chip-red">⚠️ Lactose</span>' : ''}
        </div>
        <span class="chip chip-green">+ Add</span>
      </button>
    `).join('');

    if (openFresh) {
      const html = `
        <div class="calc-row" style="margin-bottom:8px;">
          <input id="addfood-search" type="search" class="search-input" style="margin:0;flex:1;" placeholder="Buscar na TBCA (ex: arroz, picanha, açaí)..." oninput="NutriApp.updateAddFoodSearch(this.value)">
          <div class="qty-input-wrap" style="width:92px;">
            <input id="addfood-qty" type="number" class="num-input" value="100" min="5" step="5">
            <span>g</span>
          </div>
        </div>
        <label class="switch-row" style="margin-bottom:8px;"><input type="checkbox" ${ctx.hideLactose ? 'checked' : ''} onchange="NutriApp.toggleAddFoodHideLactose(this.checked)"><span>Ocultar alimentos com lactose (MCM6)</span></label>
        <div id="addfood-results" class="swap-list">${listHtml}</div>
      `;
      openModal('Adicionar Alimento TBCA', html);
    } else {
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
    const cards = order.map((pid) => {
      const p = window.DIET_PLANS[pid];
      if (!p) return '';
      const active = pid === currentId;
      const t = p.targets;
      return `
        <button class="plan-card-opt ${active ? 'active' : ''} accent-${p.accent || 'green'}" onclick="NutriApp.selectPlan('${pid}')">
          <div class="plan-card-head">
            <strong>${escapeHtml(p.shortLabel || p.name)}</strong>
            <span class="plan-card-badge">${active ? '✓ Ativo' : escapeHtml(p.badge || '')}</span>
          </div>
          <div class="plan-card-desc">${escapeHtml(p.desc || p.subtitle || '')}</div>
          <div class="plan-card-macros">
            <span>🔥 ${t.kcal} kcal</span>
            <span>P ${t.p}g</span>
            <span>C ${t.c}g</span>
            <span>G ${t.g}g</span>
            <span>💧 ${(t.waterMl / 1000).toFixed(1)}L</span>
          </div>
        </button>
      `;
    }).join('');
    openModal('Escolher Modo de Dieta', `
      <p class="muted-sm" style="margin-bottom:10px;">
        Todos os 4 protocolos respeitam sua genética Genera (Zero Lactose, base mediterrânea e cafeína até 12h). Refeições já marcadas hoje são preservadas.
      </p>
      <div class="plan-card-list">${cards}</div>
    `);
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
      day.waterMl = Math.max(0, (day.waterMl || 0) + ml);
      saveState();
      renderToday();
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
      saveState();
      closeModal();
      renderToday();
      const nf = window.FOODS[newFoodId];
      showToast(`Trocado: ${nf.name} (${newQty}${nf.unit})`);
    },
    openAddFoodToMealModal,
    updateAddFoodSearch(q) { if (ui.addFoodCtx) { ui.addFoodCtx.query = q; renderAddFoodModalContent(false); } },
    toggleAddFoodHideLactose(v) { if (ui.addFoodCtx) { ui.addFoodCtx.hideLactose = !!v; renderAddFoodModalContent(false); } },
    addFoodToMeal(mealId, foodId) {
      const day = getCurrentDay();
      const meal = day.meals.find((m) => m.id === mealId);
      if (!meal) return;
      const qtyEl = document.getElementById('addfood-qty');
      const qty = Math.max(5, parseInt(qtyEl ? qtyEl.value : '100', 10) || 100);
      meal.skipped = false;
      meal.items.push({ uid: makeUid(meal.id), foodId, qty, checked: false, userEdited: true });
      saveState();
      closeModal();
      renderToday();
      showToast(`Adicionado ${window.FOODS[foodId].name} (${qty}${window.FOODS[foodId].unit})`);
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
    closeModal
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.update().catch(() => {});
      }).catch(() => {});
    }
  });
})();
