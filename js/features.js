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

  // ==================== 11. NUTRISCORE DIÁRIO (0-100, ESTILO SAMSUNG HEALTH) ====================
  function computeNutriScore(view, day, state) {
    const t = view.targets;
    const c = view.consumed;

    // Proteína (30 pts)
    const protPts = Math.min(30, Math.round((c.p / Math.max(1, t.p)) * 30));

    // Calorias (25 pts — recompensa aderência até 108%, penaliza excesso acima disso)
    const kcalRatio = c.kcal / Math.max(1, t.kcal);
    let kcalPts = 0;
    if (kcalRatio <= 1.08) kcalPts = Math.min(25, Math.round(kcalRatio * 25));
    else kcalPts = Math.max(0, Math.round(25 - (kcalRatio - 1.08) * 60));

    // Hidratação (20 pts)
    const waterPts = Math.min(20, Math.round(((day.waterMl || 0) / Math.max(1, t.waterMl)) * 20));

    // Fibras & Micronutrientes (10 pts)
    const microRatio = (
      Math.min(1, c.fib / 35) +
      Math.min(1, c.vitC / 150) +
      Math.min(1, c.ca / 1000) +
      Math.min(1, c.zn / 11)
    ) / 4;
    const microPts = Math.round(microRatio * 10);

    // Suplementos (10 pts)
    const supps = state.supplements || [];
    const checkedSupps = day.supps ? supps.filter((s) => day.supps[s.id]).length : 0;
    const suppPts = supps.length ? Math.round((checkedSupps / supps.length) * 10) : 10;

    // Zero Lactose (5 pts)
    const lacPts = view.hasLactoseToday ? 0 : 5;

    const total = Math.max(0, Math.min(100, protPts + kcalPts + waterPts + microPts + suppPts + lacPts));
    let status = 'Começando';
    let color = 'blue';
    if (total >= 85) { status = 'Excelente'; color = 'green'; }
    else if (total >= 60) { status = 'No caminho'; color = 'green'; }
    else if (total >= 30) { status = 'Em progresso'; color = 'amber'; }

    // Dica inteligente prioritária
    let nextTip = 'Dia impecável! Todas as metas principais encaminhadas.';
    if (view.hasLactoseToday) {
      nextTip = 'Item com lactose detectado hoje — prefira alternativas Zero Lactose (MCM6).';
    } else if (c.kcal === 0 && (day.waterMl || 0) === 0) {
      nextTip = 'Comece registrando sua primeira refeição e 500 ml de água.';
    } else if (waterPts < 12) {
      const faltaMl = Math.max(0, t.waterMl - (day.waterMl || 0));
      nextTip = `Faltam ${(faltaMl / 1000).toFixed(1).replace('.', ',')} L de água para fechar os 20 pts de hidratação.`;
    } else if (protPts < 24) {
      nextTip = `Faltam ${Math.max(0, t.p - c.p)}g de proteína para maximizar saciedade e massa magra.`;
    } else if (suppPts < 10 && supps.length > 0) {
      nextTip = `Marque os ${supps.length - checkedSupps} suplementos restantes para +${10 - suppPts} pts.`;
    } else if (microPts < 7) {
      nextTip = 'Adicione folhas verdes ou fruta rica em Vit C para elevar seus micronutrientes.';
    }

    return {
      total,
      status,
      color,
      nextTip,
      breakdown: [
        { label: 'Proteína', pts: protPts, max: 30 },
        { label: 'Calorias', pts: kcalPts, max: 25 },
        { label: 'Hidratação', pts: waterPts, max: 20 },
        { label: 'Micronutrientes', pts: microPts, max: 10 },
        { label: 'Suplementos', pts: suppPts, max: 10 },
        { label: 'Zero Lactose', pts: lacPts, max: 5 }
      ]
    };
  }

  // ==================== 12. LEITOR DE CÓDIGO DE BARRAS (OPEN FOOD FACTS) ====================
  async function fetchOpenFoodFacts(barcode) {
    const clean = String(barcode || '').replace(/\D/g, '');
    if (clean.length < 6) {
      return { ok: false, message: 'Código de barras inválido. Digite pelo menos 8 dígitos (EAN).' };
    }
    try {
      const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(clean)}.json?fields=product_name,product_name_pt,brands,nutriments,ingredients_text,ingredients_text_pt,allergens_tags,serving_size`;
      const res = await fetch(url);
      if (!res.ok) return { ok: false, message: 'Não foi possível consultar o Open Food Facts.' };
      const json = await res.json();
      if (!json || json.status !== 1 || !json.product) {
        return { ok: false, message: `Produto ${clean} não encontrado no Open Food Facts.` };
      }
      const p = json.product;
      const n = p.nutriments || {};
      const rawName = (p.product_name_pt || p.product_name || 'Produto escaneado').trim();
      const brand = (p.brands || '').split(',')[0].trim();
      const name = brand && !rawName.toLowerCase().includes(brand.toLowerCase()) ? `${rawName} (${brand})` : rawName;

      const kcal = Math.round(Number(n['energy-kcal_100g'] || n['energy-kcal'] || (n.energy_100g ? n.energy_100g / 4.184 : 0)) || 0);
      const prot = Math.round((Number(n.proteins_100g || 0)) * 10) / 10;
      const carb = Math.round((Number(n.carbohydrates_100g || 0)) * 10) / 10;
      const fat  = Math.round((Number(n.fat_100g || 0)) * 10) / 10;
      const fib  = Math.round((Number(n.fiber_100g || 0)) * 10) / 10;
      const ca   = Math.round(Number(n.calcium_100g || 0) * 1000); // g -> mg se vier em g

      const ingText = (p.ingredients_text_pt || p.ingredients_text || '').toLowerCase();
      const normAll = (name + ' ' + ingText).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const isExplicitZeroLac = /zero\s*lactose|sem\s*lactose|0%\s*lactose|lacfree|nolac/.test(normAll);
      const allergens = Array.isArray(p.allergens_tags) ? p.allergens_tags : [];
      const hasMilkAllergen = allergens.some((a) => /milk|leite|lactose/i.test(a)) || /\b(leite|lactose|soro de leite|caseina|manteiga|creme de leite|queijo|requeijao)\b/.test(normAll);
      const lactose = !isExplicitZeroLac && hasMilkAllergen;

      const group = prot >= 15 ? 'protein' : (fat >= 20 && carb < 25 ? 'fat' : (carb >= 15 ? 'carb' : 'other'));
      const food = {
        id: 'off_' + clean,
        name,
        group,
        unit: 'g',
        kcal,
        p: prot,
        c: carb,
        g: fat,
        fib,
        vitC: 0,
        ca: ca > 2000 ? Math.round(ca / 1000) : ca,
        zn: 0,
        step: 10,
        lactose,
        source: 'OFF',
        tags: lactose ? ['OpenFoodFacts', 'Contém Lactose'] : ['OpenFoodFacts', 'Zero Lactose'],
        _norm: window.normText(name + ' ' + clean)
      };

      return { ok: true, food, servingSize: p.serving_size || '100g', ingredients: p.ingredients_text_pt || p.ingredients_text || '' };
    } catch (e) {
      return { ok: false, message: 'Erro de conexão ao consultar Open Food Facts.' };
    }
  }

  // ==================== 13. ASSISTENTE "O QUE COMER AGORA?" ====================
  function suggestMealsForRemaining(remKcal, remP, remC, remG, marmitas) {
    const rK = Math.max(120, Math.round(remKcal));
    const rP = Math.max(15, Math.round(remP));
    const rC = Math.max(0, Math.round(remC));
    const suggestions = [];

    // 1. Melhor Marmita em Estoque
    const inStock = (marmitas || []).filter((m) => (m.stock || 0) > 0);
    if (inStock.length) {
      let best = null;
      let bestDiff = Infinity;
      inStock.forEach((m) => {
        const tot = m.items.reduce((acc, it) => {
          const mac = window.calcItemMacros(it.foodId, it.qty);
          acc.kcal += mac.kcal; acc.p += mac.p; acc.c += mac.c; acc.g += mac.g;
          return acc;
        }, { kcal: 0, p: 0, c: 0, g: 0 });
        const diff = Math.abs(tot.kcal - rK);
        if (diff < bestDiff) { bestDiff = diff; best = { m, tot }; }
      });
      if (best) {
        suggestions.push({
          id: 'sug_marmita',
          badge: `Em estoque (${best.m.stock} potes)`,
          title: best.m.name,
          desc: 'Pronta para aquecer — encaixa melhor no seu saldo atual.',
          kcal: Math.round(best.tot.kcal),
          p: Math.round(best.tot.p),
          c: Math.round(best.tot.c),
          g: Math.round(best.tot.g),
          marmitaId: best.m.id,
          items: best.m.items
        });
      }
    }

    // 2. Prato Salgado Rápido (Frango + Batata Inglesa/Arroz + Salada)
    const frangoQty = Math.max(80, Math.min(220, Math.round((rP * 0.82) / 0.32 / 10) * 10));
    const frangoMac = window.calcItemMacros('frango_peito', frangoQty);
    const leftKcal2 = Math.max(40, rK - frangoMac.kcal - 30);
    const carbFoodId = rK < 420 ? 'batata_inglesa' : 'arroz_integral';
    const carbFood = window.FOODS[carbFoodId];
    const carbQty = Math.max(60, Math.min(240, Math.round((leftKcal2 / (carbFood.kcal / 100)) / 10) * 10));
    const items2 = [
      { foodId: 'frango_peito', qty: frangoQty },
      { foodId: carbFoodId, qty: carbQty },
      { foodId: 'salada_verde', qty: 120 }
    ];
    if (remG >= 10) items2.push({ foodId: 'azeite', qty: 6 });
    const tot2 = items2.reduce((a, it) => { const m = window.calcItemMacros(it.foodId, it.qty); a.kcal += m.kcal; a.p += m.p; a.c += m.c; a.g += m.g; return a; }, { kcal: 0, p: 0, c: 0, g: 0 });
    suggestions.push({
      id: 'sug_prato',
      badge: 'Prato Proteico',
      title: `Frango (${frangoQty}g) + ${carbFoodId === 'batata_inglesa' ? 'Batata' : 'Arroz'} (${carbQty}g)`,
      desc: 'Calculado nas gramas exatas para bater sua proteína restante.',
      kcal: Math.round(tot2.kcal),
      p: Math.round(tot2.p),
      c: Math.round(tot2.c),
      g: Math.round(tot2.g),
      items: items2
    });

    // 3. Bowl / Lanche Rápido Zero Lactose (Whey + Iogurte ZL + Morango + Aveia)
    const wheyQty = Math.max(20, Math.min(45, Math.round((Math.min(rP, 40) * 0.78) / 0.84 / 5) * 5));
    const items3 = [
      { foodId: 'whey_iso', qty: wheyQty },
      { foodId: 'iogurte_zl', qty: 170 },
      { foodId: 'morango', qty: 150 }
    ];
    if (rC >= 30 && rK >= 320) items3.push({ foodId: 'aveia', qty: 25 });
    const tot3 = items3.reduce((a, it) => { const m = window.calcItemMacros(it.foodId, it.qty); a.kcal += m.kcal; a.p += m.p; a.c += m.c; a.g += m.g; return a; }, { kcal: 0, p: 0, c: 0, g: 0 });
    suggestions.push({
      id: 'sug_bowl',
      badge: 'Lanche / Ceia (2 min)',
      title: `Bowl Whey (${wheyQty}g) + Iogurte ZL + Morango`,
      desc: 'Zero lactose, alta saciedade e pronto em 2 minutos.',
      kcal: Math.round(tot3.kcal),
      p: Math.round(tot3.p),
      c: Math.round(tot3.c),
      g: Math.round(tot3.g),
      items: items3
    });

    return suggestions;
  }

  // ==================== 14. TIMER DE COZINHA & JANELA DE JEJUM ====================
  const KITCHEN_PRESETS = [
    { id: 'ovo_mollet', label: 'Ovo Mollet', minutes: 6 },
    { id: 'ovo_cozido', label: 'Ovo Cozido', minutes: 9 },
    { id: 'frango_air', label: 'Frango Airfryer', minutes: 15 },
    { id: 'batata_air', label: 'Batata Airfryer', minutes: 18 },
    { id: 'arroz',      label: 'Arroz Panela', minutes: 20 }
  ];

  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.25, 0.5].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.18, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.22);
      });
    } catch (_) {}
  }

  async function scheduleTimerNotification(label, durationSec) {
    const plugin = getNotifPlugin();
    if (!plugin) return;
    try {
      await plugin.cancel({ notifications: [{ id: 250 }] });
      await plugin.schedule({
        notifications: [{
          id: 250,
          title: `Timer concluído: ${label}`,
          body: 'Seu preparo na cozinha está pronto!',
          schedule: { at: new Date(Date.now() + durationSec * 1000), allowWhileIdle: true }
        }]
      });
    } catch (_) {}
  }

  return {
    DEFAULT_SUPPLEMENTS,
    COOKING_FACTORS,
    RESTAURANT_PRESETS,
    DEFAULT_REMINDERS,
    KITCHEN_PRESETS,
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
    pullFromGist,
    computeNutriScore,
    fetchOpenFoodFacts,
    suggestMealsForRemaining,
    playTimerChime,
    scheduleTimerNotification
  };
})();
