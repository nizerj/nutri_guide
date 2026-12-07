// Base completa de alimentos (valores por 100g ou 100ml, sempre prontos/cozidos)
// 100% alinhada à genética Genera (Zero Lactose, Mediterrânea, Vit D/K/C, Luteína, Ômega-3)

window.FOOD_GROUPS = {
  protein: { id: 'protein', name: 'Proteínas', icon: '🍗', primaryMacro: 'p', color: '#3b82f6' },
  carb:    { id: 'carb',    name: 'Carboidratos (Almoço/Jantar)', icon: '🥔', primaryMacro: 'c', color: '#10b981' },
  bread:   { id: 'bread',   name: 'Carboidratos (Café/Lanche)', icon: '🍞', primaryMacro: 'c', color: '#14b8a6' },
  legume:  { id: 'legume',  name: 'Leguminosas', icon: '🫘', primaryMacro: 'c', color: '#84cc16' },
  fat:     { id: 'fat',     name: 'Gorduras Mediterrâneas', icon: '🫒', primaryMacro: 'g', color: '#f59e0b' },
  dairy:   { id: 'dairy',   name: 'Zero Lactose & Cálcio', icon: '🥛', primaryMacro: 'p', color: '#06b6d4' },
  fruit:   { id: 'fruit',   name: 'Frutas', icon: '🍓', primaryMacro: 'c', color: '#ec4899' },
  veg:     { id: 'veg',     name: 'Vegetais & Folhas (Livres)', icon: '🥬', primaryMacro: 'kcal', color: '#22c55e' }
};

window.FOODS = {
  // === PROTEÍNAS ===
  frango_peito:     { id: 'frango_peito', name: 'Peito de frango grelhado', group: 'protein', unit: 'g', kcal: 160, p: 30.0, c: 0, g: 3.2, fib: 0, step: 10, tags: ['Magro'] },
  tilapia:          { id: 'tilapia', name: 'Filé de tilápia/merluza grelhado', group: 'protein', unit: 'g', kcal: 128, p: 26.0, c: 0, g: 2.6, fib: 0, step: 10, tags: ['Ultra-magro'] },
  salmao:           { id: 'salmao', name: 'Salmão assado/grelhado', group: 'protein', unit: 'g', kcal: 205, p: 23.0, c: 0, g: 12.0, fib: 0, step: 10, tags: ['Ômega-3', 'Vit D'] },
  sardinha:         { id: 'sardinha', name: 'Sardinha assada/em água', group: 'protein', unit: 'g', kcal: 185, p: 24.0, c: 0, g: 9.5, fib: 0, step: 10, tags: ['Ômega-3', 'Vit D', 'Cálcio'] },
  atum_agua:        { id: 'atum_agua', name: 'Atum sólido em água (escorrido)', group: 'protein', unit: 'g', kcal: 116, p: 26.0, c: 0, g: 1.0, fib: 0, step: 10, tags: ['Ultra-magro'] },
  patinho:          { id: 'patinho', name: 'Patinho moído / alcatra limpa', group: 'protein', unit: 'g', kcal: 170, p: 29.0, c: 0, g: 5.5, fib: 0, step: 10, tags: ['Zinco', 'Ferro'] },
  lombo_suino:      { id: 'lombo_suino', name: 'Lombo / mignon suíno grelhado', group: 'protein', unit: 'g', kcal: 165, p: 28.0, c: 0, g: 5.2, fib: 0, step: 10, tags: ['Magro'] },
  sobrecoxa:        { id: 'sobrecoxa', name: 'Sobrecoxa sem pele assada', group: 'protein', unit: 'g', kcal: 195, p: 25.5, c: 0, g: 9.8, fib: 0, step: 10, tags: ['Suculento'] },
  ovo_inteiro:      { id: 'ovo_inteiro', name: 'Ovo inteiro (1 unid = 50g)', group: 'protein', unit: 'g', kcal: 145, p: 12.6, c: 0.8, g: 10.0, fib: 0, step: 50, tags: ['Luteína', 'Vit D'] },
  clara_ovo:        { id: 'clara_ovo', name: 'Clara de ovo (1 clara = 32g)', group: 'protein', unit: 'g', kcal: 52, p: 10.9, c: 0.7, g: 0.2, fib: 0, step: 30, tags: ['Proteína pura'] },
  tofu_firme:       { id: 'tofu_firme', name: 'Tofu firme', group: 'protein', unit: 'g', kcal: 95, p: 13.0, c: 2.0, g: 4.5, fib: 1.0, step: 20, tags: ['Zero Lactose', 'Cálcio'] },
  whey_iso:         { id: 'whey_iso', name: 'Whey Protein Isolado (Zero Lactose)', group: 'protein', unit: 'g', kcal: 375, p: 84.0, c: 5.0, g: 2.5, fib: 0, step: 5, tags: ['Zero Lactose'] },
  prot_vegetal:     { id: 'prot_vegetal', name: 'Proteína Vegetal (ervilha/arroz)', group: 'protein', unit: 'g', kcal: 370, p: 78.0, c: 8.0, g: 3.5, fib: 3.0, step: 5, tags: ['Zero Lactose', 'Pele'] },

  // === CARBOIDRATOS ALMOÇO/JANTAR ===
  arroz_integral:   { id: 'arroz_integral', name: 'Arroz integral/parboilizado cozido', group: 'carb', unit: 'g', kcal: 124, p: 2.6, c: 25.8, g: 1.0, fib: 2.2, step: 10, tags: ['Fibras'] },
  batata_doce:      { id: 'batata_doce', name: 'Batata-doce cozida/assada', group: 'carb', unit: 'g', kcal: 86, p: 1.6, c: 20.1, g: 0.1, fib: 3.0, step: 15, tags: ['Baixo IG'] },
  batata_inglesa:   { id: 'batata_inglesa', name: 'Batata inglesa cozida/airfryer', group: 'carb', unit: 'g', kcal: 77, p: 1.9, c: 17.5, g: 0.1, fib: 1.8, step: 15, tags: ['Alta Saciedade'] },
  abobora_cabotia:  { id: 'abobora_cabotia', name: 'Abóbora cabotiá cozida/assada', group: 'carb', unit: 'g', kcal: 48, p: 1.4, c: 10.8, g: 0.3, fib: 2.5, step: 20, tags: ['Alto Volume', 'Betacaroteno'] },
  mandioquinha:     { id: 'mandioquinha', name: 'Mandioquinha / inhame cozido', group: 'carb', unit: 'g', kcal: 98, p: 1.5, c: 23.0, g: 0.2, fib: 2.0, step: 15, tags: ['Leve'] },
  mandioca:         { id: 'mandioca', name: 'Mandioca / aipim cozido', group: 'carb', unit: 'g', kcal: 125, p: 0.8, c: 30.1, g: 0.3, fib: 1.6, step: 15, tags: ['Energia'] },
  macarrao_int:     { id: 'macarrao_int', name: 'Macarrão integral cozido', group: 'carb', unit: 'g', kcal: 126, p: 5.0, c: 25.5, g: 0.9, fib: 3.5, step: 15, tags: ['Fibras'] },
  quinoa:           { id: 'quinoa', name: 'Quinoa cozida', group: 'carb', unit: 'g', kcal: 120, p: 4.4, c: 21.3, g: 1.9, fib: 2.8, step: 15, tags: ['+Proteína'] },
  cuscuz:           { id: 'cuscuz', name: 'Cuscuz de milho cozido', group: 'carb', unit: 'g', kcal: 112, p: 2.2, c: 24.5, g: 0.6, fib: 1.5, step: 15, tags: ['Prático'] },
  milho_verde:      { id: 'milho_verde', name: 'Milho verde cozido', group: 'carb', unit: 'g', kcal: 96, p: 3.4, c: 21.0, g: 1.2, fib: 2.7, step: 15, tags: ['Luteína'] },

  // === CARBOIDRATOS CAFÉ/LANCHE ===
  pao_integral:     { id: 'pao_integral', name: 'Pão 100% integral (1 fatia = 25g)', group: 'bread', unit: 'g', kcal: 250, p: 10.0, c: 46.0, g: 3.0, fib: 6.5, step: 25, tags: ['Fibras'] },
  aveia:            { id: 'aveia', name: 'Aveia em flocos / farelo', group: 'bread', unit: 'g', kcal: 370, p: 13.5, c: 63.0, g: 7.0, fib: 10.0, step: 5, tags: ['Colesterol', 'Fibras'] },
  tapioca:          { id: 'tapioca', name: 'Goma de tapioca hidratada', group: 'bread', unit: 'g', kcal: 240, p: 0.2, c: 59.0, g: 0, fib: 0.5, step: 10, tags: ['Sem glúten'] },
  tortilha_int:     { id: 'tortilha_int', name: 'Tortilha / Rap10 integral', group: 'bread', unit: 'g', kcal: 285, p: 8.5, c: 50.0, g: 5.5, fib: 5.0, step: 45, tags: ['Prático'] },
  biscoito_arroz:   { id: 'biscoito_arroz', name: 'Biscoito de arroz integral', group: 'bread', unit: 'g', kcal: 380, p: 7.5, c: 81.0, g: 2.5, fib: 3.5, step: 10, tags: ['Alto Volume'] },
  granola_zero:     { id: 'granola_zero', name: 'Granola sem açúcar', group: 'bread', unit: 'g', kcal: 390, p: 10.0, c: 64.0, g: 10.0, fib: 8.0, step: 10, tags: ['Fibras'] },

  // === LEGUMINOSAS ===
  feijao:           { id: 'feijao', name: 'Feijão carioca/preto cozido', group: 'legume', unit: 'g', kcal: 78, p: 4.8, c: 14.0, g: 0.5, fib: 6.5, step: 15, tags: ['Fibras', 'Ferro'] },
  lentilha:         { id: 'lentilha', name: 'Lentilha cozida', group: 'legume', unit: 'g', kcal: 93, p: 6.5, c: 16.3, g: 0.4, fib: 7.9, step: 15, tags: ['Fibras', 'Zinco'] },
  grao_de_bico:     { id: 'grao_de_bico', name: 'Grão-de-bico cozido', group: 'legume', unit: 'g', kcal: 120, p: 6.8, c: 19.5, g: 2.0, fib: 5.5, step: 15, tags: ['Saciedade'] },
  ervilha:          { id: 'ervilha', name: 'Ervilha cozida', group: 'legume', unit: 'g', kcal: 81, p: 5.4, c: 14.5, g: 0.4, fib: 5.1, step: 15, tags: ['Luteína'] },
  edamame:          { id: 'edamame', name: 'Edamame (soja verde cozida)', group: 'legume', unit: 'g', kcal: 121, p: 11.9, c: 8.9, g: 5.2, fib: 5.2, step: 15, tags: ['+Proteína'] },

  // === GORDURAS MEDITERRÂNEAS ===
  azeite:           { id: 'azeite', name: 'Azeite de oliva extravirgem', group: 'fat', unit: 'ml', kcal: 884, p: 0, c: 0, g: 100.0, fib: 0, step: 2, tags: ['PPARG', 'Vit D/K'] },
  abacate:          { id: 'abacate', name: 'Abacate fresco', group: 'fat', unit: 'g', kcal: 160, p: 2.0, c: 8.5, g: 14.7, fib: 6.7, step: 10, tags: ['Saciedade'] },
  pasta_amendoim:   { id: 'pasta_amendoim', name: 'Pasta de amendoim integral', group: 'fat', unit: 'g', kcal: 588, p: 25.0, c: 20.0, g: 50.0, fib: 6.0, step: 5, tags: ['Sem açúcar'] },
  tahine:           { id: 'tahine', name: 'Tahine (pasta de gergelim)', group: 'fat', unit: 'g', kcal: 595, p: 17.0, c: 21.0, g: 53.0, fib: 9.0, step: 5, tags: ['Cálcio'] },
  castanha_para:    { id: 'castanha_para', name: 'Castanha-do-pará (1 unid = 5g)', group: 'fat', unit: 'g', kcal: 656, p: 14.3, c: 12.3, g: 66.4, fib: 7.5, step: 5, tags: ['Selênio'] },
  amendoas_nozes:   { id: 'amendoas_nozes', name: 'Amêndoas / nozes / pistache', group: 'fat', unit: 'g', kcal: 600, p: 19.0, c: 18.0, g: 54.0, fib: 10.0, step: 5, tags: ['Ômega-3', 'Luteína'] },
  semente_abobora:  { id: 'semente_abobora', name: 'Semente de abóbora sem sal', group: 'fat', unit: 'g', kcal: 559, p: 30.0, c: 11.0, g: 49.0, fib: 6.0, step: 5, tags: ['Zinco', 'Pele'] },
  chia_linhaca:     { id: 'chia_linhaca', name: 'Chia ou linhaça dourada', group: 'fat', unit: 'g', kcal: 486, p: 17.0, c: 42.0, g: 31.0, fib: 34.0, step: 5, tags: ['Ômega-3', 'Fibras'] },
  azeitonas:        { id: 'azeitonas', name: 'Azeitonas verdes/pretas', group: 'fat', unit: 'g', kcal: 145, p: 1.0, c: 3.8, g: 15.0, fib: 3.3, step: 15, tags: ['Mediterrâneo'] },
  chocolate_70:     { id: 'chocolate_70', name: 'Chocolate amargo 70%–85%', group: 'fat', unit: 'g', kcal: 560, p: 8.0, c: 34.0, g: 42.0, fib: 11.0, step: 5, tags: ['Antioxidante'] },

  // === ZERO LACTOSE & CÁLCIO ===
  iogurte_zl:       { id: 'iogurte_zl', name: 'Iogurte natural desnatado Zero Lactose', group: 'dairy', unit: 'g', kcal: 52, p: 4.8, c: 6.0, g: 0.4, fib: 0, step: 20, tags: ['Zero Lactose', 'Cálcio'] },
  cottage_zl:       { id: 'cottage_zl', name: 'Queijo cottage Zero Lactose', group: 'dairy', unit: 'g', kcal: 96, p: 11.5, c: 3.2, g: 3.5, fib: 0, step: 20, tags: ['Zero Lactose', '+Proteína'] },
  minas_zl:         { id: 'minas_zl', name: 'Queijo minas frescal Zero Lactose', group: 'dairy', unit: 'g', kcal: 205, p: 17.5, c: 2.5, g: 14.0, fib: 0, step: 10, tags: ['Zero Lactose', 'Cálcio'] },
  ricota_zl:        { id: 'ricota_zl', name: 'Ricota fresca Zero Lactose', group: 'dairy', unit: 'g', kcal: 140, p: 12.0, c: 3.5, g: 8.5, fib: 0, step: 15, tags: ['Zero Lactose'] },
  requeijao_zl:     { id: 'requeijao_zl', name: 'Requeijão light Zero Lactose', group: 'dairy', unit: 'g', kcal: 185, p: 11.0, c: 4.0, g: 14.0, fib: 0, step: 10, tags: ['Zero Lactose'] },
  leite_zl:         { id: 'leite_zl', name: 'Leite desnatado Zero Lactose', group: 'dairy', unit: 'ml', kcal: 35, p: 3.4, c: 5.0, g: 0.2, fib: 0, step: 50, tags: ['Zero Lactose', 'Cálcio'] },
  bebida_vegetal:   { id: 'bebida_vegetal', name: 'Bebida vegetal fortificada s/ açúcar', group: 'dairy', unit: 'ml', kcal: 28, p: 1.5, c: 2.0, g: 1.5, fib: 0.5, step: 50, tags: ['Zero Lactose', 'Cálcio'] },
  parmesao:         { id: 'parmesao', name: 'Queijo parmesão curado', group: 'dairy', unit: 'g', kcal: 392, p: 35.0, c: 3.0, g: 26.0, fib: 0, step: 5, tags: ['Traços Lact.', 'Cálcio'] },

  // === FRUTAS ===
  morango:          { id: 'morango', name: 'Morango fresco', group: 'fruit', unit: 'g', kcal: 32, p: 0.7, c: 7.7, g: 0.3, fib: 2.0, step: 25, tags: ['Vit C', 'Alto Volume'] },
  kiwi:             { id: 'kiwi', name: 'Kiwi (1 unid = 90g)', group: 'fruit', unit: 'g', kcal: 61, p: 1.1, c: 14.7, g: 0.5, fib: 3.0, step: 30, tags: ['Vit C'] },
  laranja:          { id: 'laranja', name: 'Laranja com bagaço (1 unid = 140g)', group: 'fruit', unit: 'g', kcal: 47, p: 0.9, c: 11.8, g: 0.1, fib: 2.4, step: 35, tags: ['Vit C'] },
  banana:           { id: 'banana', name: 'Banana prata (1 unid = 70g)', group: 'fruit', unit: 'g', kcal: 89, p: 1.1, c: 22.8, g: 0.3, fib: 2.6, step: 20, tags: ['Pré-treino'] },
  melao_melancia:   { id: 'melao_melancia', name: 'Melão ou melancia', group: 'fruit', unit: 'g', kcal: 32, p: 0.7, c: 7.8, g: 0.2, fib: 0.7, step: 50, tags: ['Hidratação', 'Alto Volume'] },
  abacaxi:          { id: 'abacaxi', name: 'Abacaxi fresco', group: 'fruit', unit: 'g', kcal: 50, p: 0.5, c: 13.1, g: 0.1, fib: 1.4, step: 25, tags: ['Vit C'] },
  maca_pera:        { id: 'maca_pera', name: 'Maçã ou pera com casca', group: 'fruit', unit: 'g', kcal: 54, p: 0.3, c: 14.2, g: 0.2, fib: 2.6, step: 30, tags: ['Colesterol'] },
  mamao:            { id: 'mamao', name: 'Mamão papaia', group: 'fruit', unit: 'g', kcal: 43, p: 0.5, c: 10.8, g: 0.3, fib: 1.7, step: 30, tags: ['Betacaroteno'] },
  goiaba:           { id: 'goiaba', name: 'Goiaba vermelha', group: 'fruit', unit: 'g', kcal: 68, p: 2.6, c: 14.3, g: 1.0, fib: 5.4, step: 25, tags: ['Vit C', 'Fibras'] },
  frutas_roxas:     { id: 'frutas_roxas', name: 'Mirtilo / amora / uva roxa', group: 'fruit', unit: 'g', kcal: 58, p: 0.8, c: 14.5, g: 0.3, fib: 3.0, step: 25, tags: ['Anti-DOMS'] },
  acerola:          { id: 'acerola', name: 'Acerola fresca/polpa s/ açúcar', group: 'fruit', unit: 'g', kcal: 32, p: 0.4, c: 7.7, g: 0.3, fib: 1.1, step: 30, tags: ['Campeã Vit C'] },

  // === VEGETAIS & FOLHAS (LIVRES) ===
  salada_verde:     { id: 'salada_verde', name: 'Salada verde-escura (rúcula, couve, alface, pepino, tomate)', group: 'veg', unit: 'g', kcal: 20, p: 1.5, c: 3.5, g: 0.2, fib: 2.2, step: 50, tags: ['Vit K', 'Luteína', 'Livre'] },
  brocolis_legumes: { id: 'brocolis_legumes', name: 'Brócolis + abobrinha + cenoura/couve-flor', group: 'veg', unit: 'g', kcal: 32, p: 2.2, c: 6.0, g: 0.3, fib: 2.8, step: 30, tags: ['Vit K', 'Vit C', 'Livre'] },
  espinafre_couve:  { id: 'espinafre_couve', name: 'Espinafre ou couve refogada/crua', group: 'veg', unit: 'g', kcal: 28, p: 2.9, c: 4.0, g: 0.4, fib: 2.6, step: 25, tags: ['Vit K', 'Luteína'] },
  pimentao_tomate:  { id: 'pimentao_tomate', name: 'Pimentão amarelo/vermelho + tomate', group: 'veg', unit: 'g', kcal: 26, p: 1.0, c: 5.5, g: 0.2, fib: 1.8, step: 25, tags: ['Vit C'] },
  cha_calmante:     { id: 'cha_calmante', name: 'Chá calmante s/ cafeína (camomila/melissa)', group: 'veg', unit: 'ml', kcal: 0, p: 0, c: 0, g: 0, fib: 0, step: 50, tags: ['ADORA2A', 'Sono'] }
};

window.calcItemMacros = function (foodId, qty) {
  const f = window.FOODS[foodId];
  if (!f || !qty || qty <= 0) return { kcal: 0, p: 0, c: 0, g: 0, fib: 0 };
  const mult = qty / 100;
  return {
    kcal: Math.round(f.kcal * mult),
    p: Math.round(f.p * mult * 10) / 10,
    c: Math.round(f.c * mult * 10) / 10,
    g: Math.round(f.g * mult * 10) / 10,
    fib: Math.round((f.fib || 0) * mult * 10) / 10
  };
};

// Calcula gramagem equivalente ao trocar foodA (qtyA) por foodB
window.calcEquivalentQty = function (fromId, fromQty, toId) {
  const a = window.FOODS[fromId];
  const b = window.FOODS[toId];
  if (!a || !b) return fromQty;
  const groupInfo = window.FOOD_GROUPS[a.group];
  const macro = groupInfo ? groupInfo.primaryMacro : 'kcal';

  let ratio = 1;
  if (macro !== 'kcal' && a[macro] > 0 && b[macro] > 0) {
    ratio = a[macro] / b[macro];
  } else if (a.kcal > 0 && b.kcal > 0) {
    ratio = a.kcal / b.kcal;
  }

  let raw = fromQty * ratio;
  const step = b.step && b.step <= 15 ? b.step : 5;
  const rounded = Math.max(step, Math.round(raw / step) * step);
  return rounded;
};
