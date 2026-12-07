// NutriGuide v3.0 — Módulo de Recursos Avançados (10 Melhorias)
// Lista de Compras, Lembretes Nativos (Capacitor), Banco Semanal, Suplementos Genera,
// Favoritos/Recentes, Diet Break PPARG & TMB Dinâmica, Cru<->Cozido, Comi Fora,
// Relatório de Tendência 7d e Cloud Sync via GitHub Gist Privado.

window.NutriFeatures = (function () {
  // ==================== 4. SUPLEMENTOS GENERA ====================
  const DEFAULT_SUPPLEMENTS = [
    { id: 'creatina', name: 'Creatina 5g', tag: 'Força/Massa', time: 'Qualquer hora' },
    { id: 'omega3', name: 'Ômega-3 (2g)', tag: 'PPARG/Inflam.', time: 'Almoço/Jantar' },
    { id: 'vit_dk', name: 'Vit D3 + K2', tag: 'Genera DNA', time: 'Com azeite' },
    { id: 'calcio_mg', name: 'Cálcio + Magnésio', tag: 'MCM6/Ossos', time: 'Noite' },
    { id: 'zinco_vitc', name: 'Vit C / Zinco', tag: 'Pele/Imun.', time: 'Manhã' }
  ];

  // ==================== 7. FATORES CRU <-> COZIDO ====================
  // ratio = peso cozido / peso cru  (ex: frango 0.75 -> 100g cru = 75g grelhado; arroz 2.5 -> 100g cru = 250g cozido)
  const COOKING_FACTORS = {
    frango_peito:    { ratio: 0.75, cookedLabel: 'grelhado', rawLabel: 'cru' },
    tilapia:         { ratio: 0.80, cookedLabel: 'grelhado', rawLabel: 'cru' },
    salmao:          { ratio: 0.82, cookedLabel: 'assado',   rawLabel: 'cru' },
    patinho:         { ratio: 0.72, cookedLabel: 'grelhado', rawLabel: 'cru' },
    lombo_suino:     { ratio: 0.75, cookedLabel: 'assado',   rawLabel: 'cru' },
    sobrecoxa:       { ratio: 0.74, cookedLabel: 'assada',   rawLabel: 'crua' },
    arroz_integral:  { ratio: 2.50, cookedLabel: 'cozido',   rawLabel: 'cru' },
    feijao:          { ratio: 2.40, cookedLabel: 'cozido',   rawLabel: 'cru (grão)' },
    lentilha:        { ratio: 2.40, cookedLabel: 'cozida',   rawLabel: 'crua' },
    grao_de_bico:    { ratio: 2.20, cookedLabel: 'cozido',   rawLabel: 'cru' },
    macarrao_int:    { ratio: 2.30, cookedLabel: 'cozido',   rawLabel: 'cru' },
    quinoa:          { ratio: 2.80, cookedLabel: 'cozida',   rawLabel: 'crua' },
    cuscuz:          { ratio: 2.20, cookedLabel: 'cozido',   rawLabel: 'flocão seco' },
    batata_doce:     { ratio: 0.90, cookedLabel: 'assada',   rawLabel: 'crua' },
    batata_inglesa:  { ratio: 0.92, cookedLabel: 'cozida',   rawLabel: 'crua' },
    abobora_cabotia: { ratio: 0.88, cookedLabel: 'cozida',   rawLabel: 'crua' },
    mandioca:        { ratio: 1.05, cookedLabel: 'cozida',   rawLabel: 'crua' },
    mandioquinha:    { ratio: 0.95, cookedLabel: 'cozida',   rawLabel: 'crua' }
  };

  function getCookingInfo(foodId, cookedQty) {
    const cf = COOKING_FACTORS[foodId];
    if (!cf || !cookedQty) return null;
    const rawQty = Math.round(cookedQty / cf.ratio);
    return {
      rawQty,
      cookedQty: Math.round(cookedQty),
      ratio: cf.ratio,
      rawLabel: cf.rawLabel,
      cookedLabel: cf.cookedLabel
    };
  }

  // ==================== 8. MODO "COMI FORA / RESTAURANTE" ====================
  const RESTAURANT_PRESETS = [
    { id: 'pf_frango',   name: 'PF Frango + Arroz + Feijão + Salada', icon: '🍽️', kcal: 620, p: 46, c: 68, g: 16, lactose: false },
    { id: 'self_fit',    name: 'Self-Service Saudável (carne magra + legumes)', icon: '🥗', kcal: 540, p: 44, c: 52, g: 16, lactose: false },
    { id: 'churrasco',   name: 'Churrasco (Picanha/Alcatra + Farofa/Vinagrete)', icon: '🥩', kcal: 780, p: 54, c: 38, g: 44, lactose: false },
    { id: 'sushi_16',    name: 'Sushi / Combinado (16 peças c/ salmão)', icon: '🍣', kcal: 590, p: 30, c: 76, g: 16, lactose: false },
    { id: 'poke_salmao', name: 'Poke Bowl de Salmão (arroz + manga + abacate)', icon: '🥣', kcal: 640, p: 34, c: 66, g: 24, lactose: false },
    { id: 'burger_art',  name: 'Hambúrguer Artesanal (pão + blend + queijo)', icon: '🍔', kcal: 760, p: 38, c: 58, g: 40, lactose: true },
    { id: 'pizza_2',     name: 'Pizza Tradicional (2 fatias grandes)', icon: '🍕', kcal: 580, p: 24, c: 64, g: 24, lactose: true },
    { id: 'arabe',       name: 'Prato Árabe (Kibe assado + Homus + Tabule)', icon: '🥙', kcal: 610, p: 32, c: 60, g: 26, lactose: false },
    { id: 'massa_bol',   name: 'Macarrão à Bolonhesa (prato médio)', icon: '🍝', kcal: 650, p: 30, c: 82, g: 20, lactose: false },
    { id: 'tapioca_rua', name: 'Tapioca / Crepioca de Frango (rua)', icon: '🌮', kcal: 410, p: 28, c: 52, g: 10, lactose: false },
    { id: 'acai_300',    name: 'Açaí 300ml + Banana + Granola', icon: '🍨', kcal: 460, p: 7,  c: 74, g: 15, lactose: false },
    { id: 'cerveja_1',   name: 'Cerveja / Chopp (1 long neck / 350ml)', icon: '🍺', kcal: 150, p: 1,  c: 13, g: 0,  lactose: false }
  ];

  // ==================== 1. LISTA DE COMPRAS AUTOMÁTICA ====================
  function generateShoppingList(plan, daysCount, marmitas, includeMarmitaRestock) {
    const map = {};
    const add = (foodId, qty) => {
      const f = window.FOODS[foodId];
      if (!f || !qty) return;
      if (!map[foodId]) {
        map[foodId] = { foodId, name: f.name, group: f.group, unit: f.unit, totalQty: 0, rawQty: null };
      }
      map[foodId].totalQty += qty;
    };

    if (plan && plan.meals) {
      plan.meals.forEach((meal) => {
        const opt = meal.options && meal.options[0];
        if (!opt) return;
        opt.items.forEach((it) => add(it.foodId, it.qty * daysCount));
      });
    }

    if (includeMarmitaRestock && Array.isArray(marmitas)) {
      marmitas.forEach((m) => {
        const missing = Math.max(0, 3 - (m.stock || 0));
        if (missing > 0 && Array.isArray(m.items)) {
          m.items.forEach((it) => add(it.foodId, it.qty * missing));
        }
      });
    }

    const list = Object.values(map).map((item) => {
      const cf = getCookingInfo(item.foodId, item.totalQty);
      item.rawQty = cf ? cf.rawQty : null;
      item.rawLabel = cf ? cf.rawLabel : null;
      return item;
    });

    const groupOrder = ['protein', 'carb', 'legume', 'bread', 'dairy', 'fruit', 'veg', 'fat', 'other'];
    list.sort((a, b) => {
      const ga = groupOrder.indexOf(a.group);
      const gb = groupOrder.indexOf(b.group);
      if (ga !== gb) return ga - gb;
      return b.totalQty - a.totalQty;
    });
    return list;
  }

  function formatShopQty(qty, unit) {
    const q = Math.round(qty);
    if (unit === 'g' && q >= 1000) return `${(q / 1000).toFixed(2).replace('.', ',')} kg`;
    if (unit === 'ml' && q >= 1000) return `${(q / 1000).toFixed(2).replace('.', ',')} L`;
    return `${q} ${unit}`;
  }

  // ==================== 2. LEMBRETES NATIVOS (CAPACITOR) ====================
  const DEFAULT_REMINDERS = {
    water: false,
    caffeineCutoff: false,
    meals: false,
    fitdays: false
  };

  function getNotifPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) || null;
  }

  async function syncNativeReminders(cfg, plan) {
    const plugin = getNotifPlugin();
    if (!plugin) {
      return {
        ok: true,
        native: false,
        message: 'Preferências salvas! Os alertas nativos disparam automaticamente no APK Android.'
      };
    }

    try {
      const perm = await plugin.requestPermissions();
      if (perm.display !== 'granted') {
        return { ok: false, native: true, message: 'Permissão de notificações negada no Android.' };
      }

      // Limpa agendamentos anteriores do NutriGuide (IDs 100..199)
      const pending = await plugin.getPending();
      const toCancel = (pending.notifications || []).filter((n) => n.id >= 100 && n.id < 200);
      if (toCancel.length) {
        await plugin.cancel({ notifications: toCancel.map((n) => ({ id: n.id })) });
      }

      const notifications = [];
      let nextId = 101;
      const pushDaily = (hour, minute, title, body) => {
        notifications.push({
          id: nextId++,
          title,
          body,
          schedule: { on: { hour, minute }, allowWhileIdle: true }
        });
      };

      if (cfg.water) {
        const targetL = ((plan && plan.targets && plan.targets.waterMl) || 3800) / 1000;
        [8, 10, 12, 14, 16, 18, 20].forEach((h) => {
          pushDaily(h, 0, '💧 Hora de beber água — NutriGuide', `Beba 500 ml agora para bater sua meta de ${targetL.toFixed(1)} L hoje!`);
        });
      }
      if (cfg.caffeineCutoff) {
        pushDaily(11, 55, '☕ Corte de Cafeína às 12h (ADORA2A)', 'Último aviso para café/mate! Sem cafeína após 12h para proteger seu sono.');
      }
      if (cfg.meals) {
        pushDaily(8, 0, '🍳 Café da Manhã — NutriGuide', 'Hora do café zero lactose. Marque no checklist!');
        pushDaily(12, 30, '🥗 Almoço — NutriGuide', 'Hora do almoço ou marmita. Proteína + vegetais!');
        pushDaily(16, 30, '🍎 Lanche da Tarde — NutriGuide', 'Bata sua proteína da tarde para evitar fome à noite.');
        pushDaily(20, 0, '🍽️ Jantar — NutriGuide', 'Última refeição principal. Feche os macros do dia!');
      }
      if (cfg.fitdays) {
        pushDaily(7, 30, '⚖️ Pesagem Fitdays', 'Pese em jejum na Fitdays e sincronize no Health Connect.');
      }

      if (notifications.length) {
        await plugin.schedule({ notifications });
      }
      return {
        ok: true,
        native: true,
        message: notifications.length
          ? `${notifications.length} lembretes diários agendados no Android!`
          : 'Todos os lembretes nativos foram desativados.'
      };
    } catch (e) {
      return { ok: false, native: true, message: 'Erro ao agendar notificações: ' + (e && e.message ? e.message : e) };
    }
  }

  // ==================== 3. BANCO DE CALORIAS SEMANAL ====================
  function getWeekDates(selectedDateIso) {
    const [y, m, d] = selectedDateIso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const dow = dt.getDay(); // 0=Dom, 1=Seg ...
    const diffToMon = dow === 0 ? -6 : 1 - dow;
    const monday = new Date(y, m - 1, d + diffToMon);
    const arr = [];
    for (let i = 0; i < 7; i++) {
      const cur = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
      arr.push({
        iso,
        dow: cur.getDay(),
        label: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][cur.getDay()]
      });
    }
    return arr;
  }

  function computeWeeklyBank(state, selectedDateIso, computeDayConsumedFn, getPlanFn) {
    const week = getWeekDates(selectedDateIso);
    const reserve = Number(state.weekendReserveKcal || 0); // kcal guardadas por dia útil (Seg-Sex)
    let totalTarget = 0;
    let totalConsumedBeforeToday = 0;
    let loggedPastDays = 0;
    let pastTarget = 0;

    const rows = week.map((w) => {
      const dayObj = state.days && state.days[w.iso];
      const plan = getPlanFn(dayObj ? dayObj.planId : state.activePlan);
      const isWeekend = w.dow === 0 || w.dow === 6;
      const baseTarget = plan.targets.kcal;
      const plannedTarget = reserve > 0
        ? (isWeekend ? Math.round(baseTarget + (reserve * 5) / 2) : Math.max(1300, baseTarget - reserve))
        : baseTarget;
      const consumed = dayObj ? computeDayConsumedFn(w.iso) : 0;
      totalTarget += baseTarget;

      if (w.iso < selectedDateIso && consumed > 0) {
        loggedPastDays += 1;
        totalConsumedBeforeToday += consumed;
        pastTarget += plannedTarget;
      }

      return {
        iso: w.iso,
        label: w.label,
        isWeekend,
        isSelected: w.iso === selectedDateIso,
        plannedTarget,
        consumed: Math.round(consumed)
      };
    });

    const balanceKcal = Math.round(pastTarget - totalConsumedBeforeToday); // >0 = economizou; <0 = excedeu
    const remainingDaysCount = rows.filter((r) => r.iso >= selectedDateIso).length || 1;
    const selectedRow = rows.find((r) => r.isSelected);
    const weekendShift = selectedRow ? (selectedRow.plannedTarget - getPlanFn().targets.kcal) : 0;

    // Ajuste diário sugerido pelo saldo dos dias anteriores (limitado a +-250 kcal/dia)
    const carryPerDay = loggedPastDays > 0
      ? Math.max(-250, Math.min(250, Math.round(balanceKcal / remainingDaysCount)))
      : 0;

    return {
      rows,
      totalTarget,
      loggedPastDays,
      balanceKcal,
      weekendShift,
      carryPerDay,
      appliedDeltaToday: (state.useWeeklyBank ? carryPerDay : 0) + weekendShift
    };
  }

  // ==================== 6. DIET BREAK (PPARG) & TMB DINÂMICA ====================
  function computeCuttingStatus(state) {
    const keys = Object.keys(state.days || {}).sort();
    let streakCutting = 0;
    let streakSuper = 0;
    for (let i = keys.length - 1; i >= 0; i--) {
      const d = state.days[keys[i]];
      if (!d) continue;
      if (d.planId === 'super_cutting') {
        streakSuper += 1;
        streakCutting += 1;
      } else if (d.planId === 'cutting') {
        streakCutting += 1;
        if (streakSuper > 0) break;
      } else {
        break;
      }
    }
    const needBreakSuper = streakSuper >= 14;
    const needBreakCut = streakCutting >= 28;
    return {
      streakCutting,
      streakSuper,
      shouldSuggestBreak: needBreakSuper || needBreakCut,
      reason: needBreakSuper
        ? `${streakSuper} dias em Super Cutting — hora de fazer 7 dias de Diet Break (PPARG) em Manutenção!`
        : (needBreakCut ? `${streakCutting} dias seguidos em Cutting — faça 7 dias de Diet Break (PPARG) para proteger a TMB.` : null)
    };
  }

  function getDynamicTmbDeltaKcal(state, healthState) {
    if (!state.dynamicTmbAdjust) return 0;
    const baselineBmr = (window.USER_PROFILE && window.USER_PROFILE.baselineFitdays && window.USER_PROFILE.baselineFitdays.bmrKcal) || 1953;
    const latest = window.HealthBridge.getLatestBody(healthState);
    if (!latest || !latest.bmrKcal) return 0;
    const diff = Math.round(latest.bmrKcal - baselineBmr);
    return Math.max(-300, Math.min(300, diff));
  }

  // ==================== 9. RELATÓRIO SEMANAL & TENDÊNCIA ====================
  function computeEvolutionReport(state, healthState, computeDayConsumedFn) {
    const hist = (healthState && healthState.history) || [];
    const sorted = hist.slice().sort((a, b) => a.date.localeCompare(b.date));
    const latest = sorted[sorted.length - 1] || window.USER_PROFILE.baselineFitdays;

    // Média móvel de até 7 pesagens mais recentes
    const recentW = sorted.slice(-7);
    const movingAvgWeight = recentW.length
      ? Math.round((recentW.reduce((s, x) => s + x.weightKg, 0) / recentW.length) * 10) / 10
      : latest.weightKg;

    // Taxa semanal (kg/semana) se houver >= 2 pesagens em datas diferentes
    let weeklyRateKg = null;
    if (sorted.length >= 2) {
      const first = sorted[Math.max(0, sorted.length - 7)];
      const daysDiff = Math.max(1, (new Date(latest.date) - new Date(first.date)) / 86400000);
      weeklyRateKg = Math.round(((latest.weightKg - first.weightKg) / daysDiff) * 7 * 100) / 100;
    }

    // Média calórica real dos últimos 7 dias logados
    const today = new Date();
    let kcalSum = 0;
    let kcalDays = 0;
    for (let i = 0; i < 7; i++) {
      const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const c = computeDayConsumedFn(iso);
      if (c > 200) {
        kcalSum += c;
        kcalDays += 1;
      }
    }
    const avgRealKcal = kcalDays ? Math.round(kcalSum / kcalDays) : null;

    // Projeção para meta 80 kg
    const goalKg = 80.0;
    const remainingKg = Math.max(0, Math.round((movingAvgWeight - goalKg) * 10) / 10);
    let etaText = 'Registre 2+ pesagens Fitdays para projetar data';
    if (remainingKg === 0) {
      etaText = '🎉 Meta de 80 kg atingida!';
    } else if (weeklyRateKg !== null && weeklyRateKg < -0.1) {
      const weeks = Math.ceil(remainingKg / Math.abs(weeklyRateKg));
      const etaDate = new Date(Date.now() + weeks * 7 * 86400000);
      etaText = `~${weeks} sem (previsão ${etaDate.toLocaleDateString('pt-BR')})`;
    } else {
      const estWeeks = Math.ceil(remainingKg / 0.75);
      etaText = `~${estWeeks} sem no ritmo de −0,75 kg/sem`;
    }

    return {
      movingAvgWeight,
      weeklyRateKg,
      avgRealKcal,
      kcalDays,
      remainingKg,
      etaText
    };
  }

  // ==================== 10. CLOUD SYNC (GITHUB GIST PRIVADO) ====================
  const GIST_CFG_KEY = 'nutriguide_gist_sync_v1';
  const GIST_FILENAME = 'nutriguide-cloud-backup.json';

  function loadCloudConfig() {
    try {
      const raw = localStorage.getItem(GIST_CFG_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { token: '', gistId: '', autoSync: false, lastCloudSync: null };
  }

  function saveCloudConfig(cfg) {
    try {
      localStorage.setItem(GIST_CFG_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  async function pushToGist(payload) {
    const cfg = loadCloudConfig();
    if (!cfg.token) return { ok: false, message: 'Configure seu GitHub Token (escopo gist) primeiro.' };

    const headers = {
      'Authorization': `token ${cfg.token.trim()}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };

    const body = {
      description: 'NutriGuide — Backup em Nuvem Automático',
      public: false,
      files: {
        [GIST_FILENAME]: { content: JSON.stringify(payload, null, 2) }
      }
    };

    try {
      const url = cfg.gistId
        ? `https://api.github.com/gists/${cfg.gistId.trim()}`
        : 'https://api.github.com/gists';
      const method = cfg.gistId ? 'PATCH' : 'POST';

      const res = await fetch(url, { method, headers, body: JSON.stringify(body) });
      if (!res.ok) {
        const errTxt = await res.text();
        return { ok: false, message: `Erro GitHub (${res.status}): ${errTxt.slice(0, 90)}` };
      }
      const data = await res.json();
      cfg.gistId = data.id;
      cfg.lastCloudSync = new Date().toISOString();
      saveCloudConfig(cfg);
      return { ok: true, gistId: data.id, message: '☁️ Backup salvo na nuvem com sucesso!' };
    } catch (e) {
      return { ok: false, message: 'Falha de rede ao enviar para a nuvem.' };
    }
  }

  async function pullFromGist() {
    const cfg = loadCloudConfig();
    if (!cfg.token || !cfg.gistId) {
      return { ok: false, message: 'Informe o GitHub Token e o Gist ID (ou envie 1 backup primeiro).' };
    }
    try {
      const res = await fetch(`https://api.github.com/gists/${cfg.gistId.trim()}`, {
        headers: {
          'Authorization': `token ${cfg.token.trim()}`,
          'Accept': 'application/vnd.github+json'
        }
      });
      if (!res.ok) return { ok: false, message: `Erro ao baixar Gist (${res.status}).` };
      const data = await res.json();
      const file = data.files && data.files[GIST_FILENAME];
      if (!file || !file.content) return { ok: false, message: 'Arquivo de backup não encontrado no Gist.' };
      const parsed = JSON.parse(file.content);
      cfg.lastCloudSync = new Date().toISOString();
      saveCloudConfig(cfg);
      return { ok: true, data: parsed, message: '☁️ Dados restaurados da nuvem!' };
    } catch (e) {
      return { ok: false, message: 'Erro ao ler backup da nuvem.' };
    }
  }

  return {
    DEFAULT_SUPPLEMENTS,
    COOKING_FACTORS,
    RESTAURANT_PRESETS,
    DEFAULT_REMINDERS,
    getCookingInfo,
    generateShoppingList,
    formatShopQty,
    syncNativeReminders,
    getWeekDates,
    computeWeeklyBank,
    computeCuttingStatus,
    getDynamicTmbDeltaKcal,
    computeEvolutionReport,
    loadCloudConfig,
    saveCloudConfig,
    pushToGist,
    pullFromGist
  };
})();
