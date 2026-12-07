// NutriGuide — Guia Interativo de Dieta com Rebalanceamento Dinâmico, Marmitas, Trocas & Health Connect

(function () {
  const APP_KEY = 'nutriguide_state_v1';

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

  function buildDayFromPlan(planId) {
    const plan = window.DIET_PLANS[planId] || window.DIET_PLANS.sustainable;
    const meals = plan.meals.map((m) => ({
      id: m.id,
      name: m.name,
      time: m.time,
      optionIndex: 0,
      skipped: false,
      marmitaName: null,
      items: m.options[0].items.map((it, idx) => ({
        uid: `${m.id}_${idx}_${Date.now().toString(36)}`,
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
      activeTab: 'today',
      selectedDate: todayKey(),
      days: {},
      marmitas: clone(window.DEFAULT_MARMITAS)
    };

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
    marmitaSearch: '',
    draftMarmita: null,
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

  function getPlan() {
    const day = getCurrentDay();
    return window.DIET_PLANS[day.planId || state.activePlan] || window.DIET_PLANS.sustainable;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ==================== MOTOR DE REBALANCEAMENTO INTELIGENTE ====================
  function sumItemsMacros(items, qtyGetter) {
    return items.reduce((acc, it) => {
      const q = qtyGetter ? qtyGetter(it) : it.qty;
      const m = window.calcItemMacros(it.foodId, q);
      acc.kcal += m.kcal;
      acc.p += m.p;
      acc.c += m.c;
      acc.g += m.g;
      acc.fib += m.fib;
      return acc;
    }, { kcal: 0, p: 0, c: 0, g: 0, fib: 0 });
  }

  function computeDayView() {
    const day = getCurrentDay();
    const plan = getPlan();
    const targets = plan.targets;

    // 1. Consumido (itens marcados + extras)
    const consumed = { kcal: 0, p: 0, c: 0, g: 0, fib: 0 };
    let skippedCount = 0;
    let checkedItemsCount = 0;
    let totalActiveItems = 0;

    day.meals.forEach((meal) => {
      if (meal.skipped) {
        skippedCount++;
        return;
      }
      meal.items.forEach((it) => {
        totalActiveItems++;
        if (it.checked) {
          checkedItemsCount++;
          const m = window.calcItemMacros(it.foodId, it.qty);
          consumed.kcal += m.kcal;
          consumed.p += m.p;
          consumed.c += m.c;
          consumed.g += m.g;
          consumed.fib += m.fib;
        }
      });
    });

    (day.extras || []).forEach((ex) => {
      consumed.kcal += ex.kcal || 0;
      consumed.p += ex.p || 0;
      consumed.c += ex.c || 0;
      consumed.g += ex.g || 0;
    });

    // 2. Planejado restante (itens ainda não marcados em refeições não puladas)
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

    // 3. Fatores de rebalanceamento para itens pendentes escaláveis
    const remainingBudget = {
      kcal: Math.max(0, targets.kcal - consumed.kcal - pendingFixed.kcal),
      p: Math.max(0, targets.p - consumed.p - pendingFixed.p),
      c: Math.max(0, targets.c - consumed.c - pendingFixed.c),
      g: Math.max(0, targets.g - consumed.g - pendingFixed.g)
    };

    const rawDeltaKcal = Math.round((consumed.kcal + pendingFixed.kcal + pendingScalable.kcal) - targets.kcal);
    const shouldRebalance = state.autoRebalance && pendingItemsCount > 0 && Math.abs(rawDeltaKcal) >= 45;

    function clampScale(v) {
      return Math.max(0.45, Math.min(1.55, v));
    }

    const kcalScale = pendingScalable.kcal > 0 ? clampScale(remainingBudget.kcal / pendingScalable.kcal) : 1;
    const scales = {
      p: pendingScalable.p > 10 ? clampScale((remainingBudget.p / pendingScalable.p) * 0.6 + kcalScale * 0.4) : kcalScale,
      c: pendingScalable.c > 10 ? clampScale((remainingBudget.c / pendingScalable.c) * 0.65 + kcalScale * 0.35) : kcalScale,
      g: pendingScalable.g > 5  ? clampScale((remainingBudget.g / pendingScalable.g) * 0.65 + kcalScale * 0.35) : kcalScale
    };

    // Calcula quantidade efetiva de cada item (com ajuste sugerido se rebalanceado)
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
        const grp = window.FOOD_GROUPS[f.group];
        const macroKey = grp ? grp.primaryMacro : 'c';
        const factor = scales[macroKey] || kcalScale;
        const step = f.unit === 'ml' && f.group === 'fat' ? 1 : (f.step <= 10 ? 5 : 5);
        const minQ = f.unit === 'ml' && f.group === 'fat' ? 2 : 10;
        let newQty = Math.max(minQ, Math.round((it.qty * factor) / step) * step);
        if (Math.abs(newQty - it.qty) >= step) {
          rebalancedCount++;
          effectiveMap[it.uid] = { qty: newQty, adjusted: true };
        } else {
          effectiveMap[it.uid] = { qty: it.qty, adjusted: false };
        }
      });
    });

    // Mensagem explicativa do rebalanceamento
    let rebalanceMsg = null;
    if (shouldRebalance && rebalancedCount > 0) {
      if (rawDeltaKcal > 0) {
        rebalanceMsg = {
          type: 'reduce',
          text: `Você está +${rawDeltaKcal} kcal acima do previsto. Reduzimos automaticamente as porções das refeições restantes para manter sua meta de ${targets.kcal} kcal.`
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
        text: `Meta diária ultrapassada em +${Math.round(consumed.kcal - targets.kcal)} kcal. Priorize apenas proteína magra e salada livre se ainda sentir fome.`
      };
    }

    return {
      day,
      plan,
      targets,
      consumed: {
        kcal: Math.round(consumed.kcal),
        p: Math.round(consumed.p),
        c: Math.round(consumed.c),
        g: Math.round(consumed.g),
        fib: Math.round(consumed.fib)
      },
      effectiveMap,
      rebalanceMsg,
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
      pill.textContent = plan.id === 'cutting' ? '🔥 Cutting 1.800' : '🌿 Sustentável 2.150';
      pill.classList.toggle('cutting', plan.id === 'cutting');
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

    const kcalPct = Math.min(100, Math.round((consumed.kcal / targets.kcal) * 100));
    const remKcal = targets.kcal - consumed.kcal;
    const waterPct = Math.min(100, Math.round((day.waterMl / targets.waterMl) * 100));
    const dashOffset = 251.2 - (251.2 * kcalPct) / 100;

    const pPct = Math.min(100, Math.round((consumed.p / targets.p) * 100));
    const cPct = Math.min(100, Math.round((consumed.c / targets.c) * 100));
    const gPct = Math.min(100, Math.round((consumed.g / targets.g) * 100));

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
          ? `<span class="qty-old">${it.qty}${f.unit}</span> <span class="qty-adj">${eff.qty}${f.unit}</span>`
          : `<span class="qty-cur">${it.qty}${f.unit}</span>`;

        return `
          <div class="food-row ${it.checked ? 'checked' : ''} ${eff.adjusted ? 'rebalanced' : ''}">
            <button class="check-box ${it.checked ? 'on' : ''}" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')" aria-label="Marcar ${f.name}">
              ${it.checked ? '✓' : ''}
            </button>
            <div class="food-info" onclick="NutriApp.toggleItem('${meal.id}', '${it.uid}')">
              <div class="food-name">${f.name}</div>
              <div class="food-sub">${qtyBadge} • ${m.kcal} kcal • P ${m.p}g • C ${m.c}g • G ${m.g}g</div>
            </div>
            <div class="food-actions">
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', -1)" title="Diminuir">−</button>
              <button class="mini-btn" onclick="NutriApp.stepQty('${meal.id}', '${it.uid}', 1)" title="Aumentar">+</button>
              <button class="mini-btn swap" onclick="NutriApp.openSwapModal('${meal.id}', '${it.uid}')" title="Trocar ingrediente">⇄</button>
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
                <h3>${meal.name}</h3>
                ${meal.marmitaName ? `<span class="chip chip-amber">🍱 ${meal.marmitaName}</span>` : ''}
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
              <strong>${ex.name}</strong>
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

        <div class="summary-footer">
          <label class="switch-row">
            <input type="checkbox" ${state.autoRebalance ? 'checked' : ''} onchange="NutriApp.toggleAutoRebalance(this.checked)">
            <span>Auto-ajustar porções restantes</span>
          </label>
          <button class="text-btn" onclick="NutriApp.openExtraModal()">+ Extra</button>
        </div>

        ${rebalanceMsg ? `<div class="rebalance-banner ${rebalanceMsg.type}">⚡ ${rebalanceMsg.text}</div>` : ''}
      </section>

      <section class="card water-card">
        <div class="water-head">
          <div>
            <strong>💧 Hidratação</strong>
            <span class="muted-sm"> • Meta ${(targets.waterMl / 1000).toFixed(1)} L (Bioimpedância: 47,8%)</span>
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
    const q = (ui.marmitaSearch || '').toLowerCase();
    const list = state.marmitas.filter((m) => !q || m.name.toLowerCase().includes(q) || (m.notes || '').toLowerCase().includes(q));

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
              <h3>${m.name}</h3>
              <div class="muted-sm">${m.category || 'Prato pronto'} • <strong>${tot.kcal} kcal</strong> (P ${Math.round(tot.p)}g • C ${Math.round(tot.c)}g • G ${Math.round(tot.g)}g)</div>
            </div>
            <div class="stock-ctrl">
              <button class="mini-btn" onclick="NutriApp.stepMarmitaStock('${m.id}', -1)">−</button>
              <span class="stock-num">${m.stock || 0} potes</span>
              <button class="mini-btn" onclick="NutriApp.stepMarmitaStock('${m.id}', 1)">+</button>
            </div>
          </div>
          <p class="marmita-ings">${ingText}</p>
          ${m.notes ? `<p class="muted-sm" style="margin-top:4px;">📝 ${m.notes}</p>` : ''}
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
          <p class="muted-sm">Guarde seus pratos prontos, controle o estoque e aplique em qualquer refeição com 1 toque.</p>
        </div>
        <button class="btn-primary sm" onclick="NutriApp.openMarmitaEditor(null)">+ Nova</button>
      </div>
      <input type="search" class="search-input" placeholder="Buscar marmita..." value="${ui.marmitaSearch}" oninput="NutriApp.setMarmitaSearch(this.value)">
      ${cards || '<div class="empty-state">Nenhuma marmita encontrada. Crie a sua primeira!</div>'}
    `;
  }

  // -------------------- ABA 3: TROCAS / SUBSTITUIÇÕES --------------------
  function renderSubs() {
    const container = document.getElementById('tab-subs');
    const groupsHtml = Object.values(window.FOOD_GROUPS).map((g) => `
      <button class="opt-pill ${ui.subGroup === g.id ? 'active' : ''}" onclick="NutriApp.setSubGroup('${g.id}')">${g.icon} ${g.name.split(' ')[0]}</button>
    `).join('');

    const groupFoods = Object.values(window.FOODS).filter((f) => f.group === ui.subGroup);
    if (!groupFoods.find((f) => f.id === ui.subBaseFood) && groupFoods.length) {
      ui.subBaseFood = groupFoods[0].id;
      ui.subBaseQty = ui.subGroup === 'fat' ? 10 : (ui.subGroup === 'bread' ? 50 : 120);
    }

    const baseFood = window.FOODS[ui.subBaseFood];
    const baseMacros = window.calcItemMacros(ui.subBaseFood, ui.subBaseQty);
    const search = (ui.subSearch || '').toLowerCase();

    const rows = groupFoods
      .filter((f) => !search || f.name.toLowerCase().includes(search))
      .map((f) => {
        const eqQty = window.calcEquivalentQty(ui.subBaseFood, ui.subBaseQty, f.id);
        const eqMacros = window.calcItemMacros(f.id, eqQty);
        const tags = (f.tags || []).map((t) => `<span class="chip">${t}</span>`).join('');
        return `
          <div class="sub-row ${f.id === ui.subBaseFood ? 'is-base' : ''}">
            <div class="sub-left">
              <div class="food-name">${f.name}</div>
              <div class="muted-sm">${eqMacros.kcal} kcal • P ${eqMacros.p}g • C ${eqMacros.c}g • G ${eqMacros.g}g</div>
              <div class="tag-row">${tags}</div>
            </div>
            <div class="sub-qty">${eqQty}${f.unit}</div>
          </div>
        `;
      }).join('');

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h2>⇄ Calculadora de Substituições</h2>
          <p class="muted-sm">Escolha o alimento e a quantidade para ver a equivalência exata no mesmo grupo.</p>
        </div>
      </div>

      <div class="opt-row wrap">${groupsHtml}</div>

      <section class="card calc-box">
        <div class="calc-row">
          <select class="select-input" onchange="NutriApp.setSubBaseFood(this.value)">
            ${groupFoods.map((f) => `<option value="${f.id}" ${f.id === ui.subBaseFood ? 'selected' : ''}>${f.name}</option>`).join('')}
          </select>
          <div class="qty-input-wrap">
            <input type="number" class="num-input" value="${ui.subBaseQty}" min="5" max="1000" step="5" onchange="NutriApp.setSubBaseQty(this.value)">
            <span>${baseFood ? baseFood.unit : 'g'}</span>
          </div>
        </div>
        <div class="muted-sm" style="margin-top:6px;">
          Base selecionada: <strong>${baseMacros.kcal} kcal</strong> • P ${baseMacros.p}g • C ${baseMacros.c}g • G ${baseMacros.g}g
        </div>
      </section>

      <input type="search" class="search-input" placeholder="Filtrar neste grupo..." value="${ui.subSearch}" oninput="NutriApp.setSubSearch(this.value)">

      <section class="card sub-list">${rows}</section>
    `;
  }

  // -------------------- ABA 4: CORPO, FITDAYS & DNA --------------------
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
              <strong>${w.title}</strong>
              <div class="muted-sm">${w.sourceApp} • ${w.durationMinutes} min ${w.distanceKm ? `• ${w.distanceKm} km` : ''}</div>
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
          <p class="muted-sm">Bioimpedância vinculada ao Health Connect + seu perfil Genera.</p>
        </div>
      </div>

      <section class="card hc-card">
        <div class="hc-top">
          <div>
            <strong>Health Connect &amp; Balança Fitdays</strong>
            <div class="muted-sm">
              ${hs.lastSync ? `Última sync: ${new Date(hs.lastSync).toLocaleString('pt-BR')}` : (nativeHC ? 'Pronto para conectar ao Health Connect' : 'Modo Web/PWA • Instale o APK Android para sync automático')}
            </div>
          </div>
          <span class="chip ${hs.connected ? 'chip-green' : ''}">${hs.connected ? 'Conectado' : (nativeHC ? 'Nativo' : 'Web')}</span>
        </div>
        <div class="hc-btns">
          <button class="btn-primary sm" onclick="NutriApp.syncHealthConnect()">↻ Sincronizar Health Connect</button>
          <button class="btn-outline sm" onclick="NutriApp.openFitdaysModal()">+ Registrar Fitdays</button>
        </div>
        <div class="hc-tip">
          💡 <strong>Dica Fitdays:</strong> No app <em>Fitdays</em>, vá em <strong>Conta → Configurações → Health Connect</strong> e ative a sincronização. Suas pesagens cairão aqui automaticamente!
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
          <h3>Evolução de Peso (kg)</h3>
          <span class="muted-sm">${latest.source || 'Fitdays'} • ${latest.date}</span>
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

  function openSwapModal(mealId, itemUid) {
    const day = getCurrentDay();
    const meal = day.meals.find((m) => m.id === mealId);
    const item = meal && meal.items.find((i) => i.uid === itemUid);
    if (!item) return;

    const curFood = window.FOODS[item.foodId];
    const alternatives = Object.values(window.FOODS).filter((f) => f.group === curFood.group && f.id !== curFood.id);

    const html = `
      <p class="muted-sm" style="margin-bottom:10px;">
        Substituindo <strong>${curFood.name} (${item.qty}${curFood.unit})</strong> por equivalente do mesmo grupo:
      </p>
      <div class="swap-list">
        ${alternatives.map((alt) => {
          const eqQty = window.calcEquivalentQty(curFood.id, item.qty, alt.id);
          const m = window.calcItemMacros(alt.id, eqQty);
          return `
            <button class="swap-opt" onclick="NutriApp.confirmSwap('${mealId}', '${itemUid}', '${alt.id}', ${eqQty})">
              <div>
                <strong>${alt.name}</strong>
                <div class="muted-sm">${m.kcal} kcal • P ${m.p}g • C ${m.c}g • G ${m.g}g</div>
              </div>
              <span class="sub-qty">${eqQty}${alt.unit}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    openModal('Trocar Ingrediente', html);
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
                <strong>${m.name}</strong>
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
      <p class="muted-sm" style="margin-bottom:10px;">Em qual refeição de hoje você vai consumir <strong>${m.name}</strong>?</p>
      <div class="swap-list">
        ${day.meals.map((meal) => `
          <button class="swap-opt" onclick="NutriApp.applyMarmitaToMeal('${meal.id}', '${marmitaId}')">
            <div><strong>${meal.time} • ${meal.name}</strong></div>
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
    renderMarmitaEditorModal();
  }

  function renderMarmitaEditorModal() {
    const d = ui.draftMarmita;
    const tot = sumItemsMacros(d.items);
    const allFoodsOpts = Object.values(window.FOODS)
      .map((f) => `<option value="${f.id}">${f.name} (${f.unit})</option>`).join('');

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
                <span class="draft-name">${f ? f.name : it.foodId}</span>
                <input type="number" class="num-input sm" value="${it.qty}" min="1" step="5" onchange="NutriApp.updateDraftItemQty(${idx}, this.value)">
                <span class="muted-sm">${f ? f.unit : 'g'}</span>
                <button class="mini-btn" onclick="NutriApp.removeDraftItem(${idx})">✕</button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="add-ing-row">
          <select id="draft-add-food" class="select-input">${allFoodsOpts}</select>
          <input id="draft-add-qty" type="number" class="num-input sm" value="100" min="5" step="5">
          <button class="btn-outline sm" onclick="NutriApp.addDraftItem()">+ Add</button>
        </div>

        <button class="btn-primary full" onclick="NutriApp.saveDraftMarmita()">Salvar Marmita</button>
      </div>
    `;
    openModal(d.name ? 'Editar Marmita' : 'Nova Marmita', html);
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
    openModal('Adicionar Extra', html);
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

  function formatDateBR(iso) {
    if (iso === todayKey()) return 'Hoje • ' + iso.split('-').reverse().slice(0, 2).join('/');
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ==================== AÇÕES PÚBLICAS ====================
  window.NutriApp = {
    setTab(tab) {
      state.activeTab = tab;
      saveState();
      renderAll();
    },
    toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    },
    togglePlan() {
      const next = state.activePlan === 'sustainable' ? 'cutting' : 'sustainable';
      state.activePlan = next;
      const day = getCurrentDay();
      day.planId = next;
      // Atualiza refeições ainda não marcadas para as porções do novo plano
      const newPlan = window.DIET_PLANS[next];
      day.meals.forEach((meal) => {
        const hasChecked = meal.items.some((i) => i.checked);
        if (!hasChecked && !meal.marmitaName) {
          const pm = newPlan.meals.find((x) => x.id === meal.id);
          if (pm) {
            meal.name = pm.name;
            const opt = pm.options[meal.optionIndex] || pm.options[0];
            meal.items = opt.items.map((it, idx) => ({
              uid: `${meal.id}_${idx}_${Date.now().toString(36)}`,
              foodId: it.foodId,
              qty: it.qty,
              checked: false,
              userEdited: false
            }));
          }
        }
      });
      saveState();
      renderAll();
      showToast(`Plano alterado: ${newPlan.name} (${newPlan.targets.kcal} kcal)`);
    },
    toggleAutoRebalance(val) {
      state.autoRebalance = !!val;
      saveState();
      renderToday();
      showToast(val ? 'Rebalanceamento automático ativado' : 'Rebalanceamento automático desativado');
    },
    shiftDate(delta) {
      const [y, m, d] = state.selectedDate.split('-').map(Number);
      const dt = new Date(y, m - 1, d + delta);
      const ny = dt.getFullYear();
      const nm = String(dt.getMonth() + 1).padStart(2, '0');
      const nd = String(dt.getDate()).padStart(2, '0');
      state.selectedDate = `${ny}-${nm}-${nd}`;
      saveState();
      renderToday();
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
        // Consolida a quantidade rebalanceada quando o usuário marca como consumido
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
    selectMealOption(mealId, optIdx) {
      const day = getCurrentDay();
      const plan = getPlan();
      const meal = day.meals.find((m) => m.id === mealId);
      const pm = plan.meals.find((x) => x.id === mealId);
      if (!meal || !pm || !pm.options[optIdx]) return;
      meal.optionIndex = optIdx;
      meal.marmitaName = null;
      meal.skipped = false;
      meal.items = pm.options[optIdx].items.map((it, idx) => ({
        uid: `${meal.id}_${idx}_${Date.now().toString(36)}`,
        foodId: it.foodId,
        qty: it.qty,
        checked: false,
        userEdited: false
      }));
      saveState();
      renderToday();
    },
    openSwapModal,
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
      showToast(`Trocado para ${window.FOODS[newFoodId].name} (${newQty}${window.FOODS[newFoodId].unit})`);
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
      meal.items = marm.items.map((it, idx) => ({
        uid: `m_${idx}_${Date.now().toString(36)}`,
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
    setMarmitaSearch(val) {
      ui.marmitaSearch = val;
      renderMarmitas();
    },
    openMarmitaEditor,
    addDraftItem() {
      const fid = document.getElementById('draft-add-food').value;
      const qty = Math.max(1, parseInt(document.getElementById('draft-add-qty').value, 10) || 100);
      ui.draftMarmita.name = document.getElementById('marm-name').value;
      ui.draftMarmita.category = document.getElementById('marm-cat').value;
      ui.draftMarmita.stock = parseInt(document.getElementById('marm-stock').value, 10) || 0;
      ui.draftMarmita.notes = document.getElementById('marm-notes').value;
      ui.draftMarmita.items.push({ foodId: fid, qty });
      renderMarmitaEditorModal();
    },
    updateDraftItemQty(idx, val) {
      ui.draftMarmita.name = document.getElementById('marm-name').value;
      ui.draftMarmita.items[idx].qty = Math.max(1, parseInt(val, 10) || 10);
      renderMarmitaEditorModal();
    },
    removeDraftItem(idx) {
      ui.draftMarmita.name = document.getElementById('marm-name').value;
      ui.draftMarmita.items.splice(idx, 1);
      renderMarmitaEditorModal();
    },
    saveDraftMarmita() {
      const d = ui.draftMarmita;
      d.name = (document.getElementById('marm-name').value || '').trim();
      d.category = document.getElementById('marm-cat').value;
      d.stock = Math.max(0, parseInt(document.getElementById('marm-stock').value, 10) || 0);
      d.notes = (document.getElementById('marm-notes').value || '').trim();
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
    setSubGroup(g) { ui.subGroup = g; ui.subSearch = ''; renderSubs(); },
    setSubBaseFood(fid) { ui.subBaseFood = fid; renderSubs(); },
    setSubBaseQty(q) { ui.subBaseQty = Math.max(5, parseInt(q, 10) || 100); renderSubs(); },
    setSubSearch(s) { ui.subSearch = s; renderSubs(); },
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
    closeModal
  };

  // Inicialização
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
