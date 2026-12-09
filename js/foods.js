// Base unificada: Alimentos Curados do Plano (Zero Lactose / Genera) + Base Completa TBCA (5.116 alimentos USP)
// + Motor Universal de Substituição e Busca Sem Acentos

window.FOOD_GROUPS = {
  protein: { id: 'protein', name: 'Proteínas', icon: '🍗', primaryMacro: 'p', color: '#3b82f6' },
  carb:    { id: 'carb',    name: 'Carboidratos (Almoço/Jantar)', icon: '🥔', primaryMacro: 'c', color: '#10b981' },
  bread:   { id: 'bread',   name: 'Pães, Grãos & Café', icon: '🍞', primaryMacro: 'c', color: '#14b8a6' },
  legume:  { id: 'legume',  name: 'Leguminosas', icon: '🫘', primaryMacro: 'c', color: '#84cc16' },
  fat:     { id: 'fat',     name: 'Gorduras & Sementes', icon: '🫒', primaryMacro: 'g', color: '#f59e0b' },
  dairy:   { id: 'dairy',   name: 'Laticínios & Zero Lactose', icon: '🥛', primaryMacro: 'p', color: '#06b6d4' },
  fruit:   { id: 'fruit',   name: 'Frutas', icon: '🍓', primaryMacro: 'c', color: '#ec4899' },
  veg:     { id: 'veg',     name: 'Vegetais & Folhas', icon: '🥬', primaryMacro: 'kcal', color: '#22c55e' },
  other:   { id: 'other',   name: 'Outros / Pratos TBCA', icon: '🍽️', primaryMacro: 'kcal', color: '#8b5cf6' }
};

// Alimentos curados da dieta (com micronutrientes: vitC mg, ca mg, zn mg por 100g)
window.FOODS = {
  // === PROTEÍNAS ===
  frango_peito:     { id: 'frango_peito', name: 'Peito de frango grelhado', group: 'protein', unit: 'g', kcal: 159, p: 32.0, c: 0, g: 2.5, fib: 0, vitC: 0, ca: 5, zn: 0.8, step: 10, curated: true, tags: ['Magro'] },
  tilapia:          { id: 'tilapia', name: 'Filé de tilápia/merluza grelhado', group: 'protein', unit: 'g', kcal: 128, p: 26.0, c: 0, g: 2.6, fib: 0, vitC: 0, ca: 36, zn: 0.9, step: 10, curated: true, tags: ['Ultra-magro'] },
  salmao:           { id: 'salmao', name: 'Salmão assado/grelhado', group: 'protein', unit: 'g', kcal: 229, p: 24.0, c: 0, g: 14.0, fib: 0, vitC: 0, ca: 29, zn: 0.6, step: 10, curated: true, tags: ['Ômega-3', 'Vit D'] },
  sardinha:         { id: 'sardinha', name: 'Sardinha assada/em água', group: 'protein', unit: 'g', kcal: 164, p: 32.2, c: 0, g: 3.0, fib: 0, vitC: 0, ca: 438, zn: 1.8, step: 10, curated: true, tags: ['Ômega-3', 'Vit D', 'Cálcio'] },
  atum_agua:        { id: 'atum_agua', name: 'Atum sólido em água (escorrido)', group: 'protein', unit: 'g', kcal: 116, p: 26.0, c: 0, g: 1.0, fib: 0, vitC: 0, ca: 7, zn: 0.5, step: 10, curated: true, tags: ['Ultra-magro'] },
  patinho:          { id: 'patinho', name: 'Patinho moído / alcatra limpa grelhado', group: 'protein', unit: 'g', kcal: 219, p: 35.9, c: 0, g: 7.3, fib: 0, vitC: 0, ca: 5, zn: 8.1, step: 10, curated: true, tags: ['Zinco', 'Ferro'] },
  lombo_suino:      { id: 'lombo_suino', name: 'Lombo / mignon suíno assado', group: 'protein', unit: 'g', kcal: 210, p: 35.7, c: 0, g: 6.4, fib: 0, vitC: 0, ca: 20, zn: 1.8, step: 10, curated: true, tags: ['Magro'] },
  sobrecoxa:        { id: 'sobrecoxa', name: 'Sobrecoxa sem pele assada', group: 'protein', unit: 'g', kcal: 233, p: 29.2, c: 0, g: 12.0, fib: 0, vitC: 0, ca: 12, zn: 2.2, step: 10, curated: true, tags: ['Suculento'] },
  ovo_inteiro:      { id: 'ovo_inteiro', name: 'Ovo inteiro cozido/mexido (1 un = 50g)', group: 'protein', unit: 'g', kcal: 146, p: 13.3, c: 0.6, g: 9.5, fib: 0, vitC: 0, ca: 49, zn: 1.2, step: 50, curated: true, tags: ['Luteína', 'Vit D'] },
  clara_ovo:        { id: 'clara_ovo', name: 'Clara de ovo (1 clara = 32g)', group: 'protein', unit: 'g', kcal: 59, p: 13.4, c: 0, g: 0.1, fib: 0, vitC: 0, ca: 6, zn: 0, step: 30, curated: true, tags: ['Proteína pura'] },
  tofu_firme:       { id: 'tofu_firme', name: 'Tofu firme', group: 'protein', unit: 'g', kcal: 76, p: 8.1, c: 1.9, g: 4.8, fib: 0.8, vitC: 0, ca: 200, zn: 0.9, step: 20, curated: true, tags: ['Zero Lactose', 'Cálcio'] },
  whey_iso:         { id: 'whey_iso', name: 'Whey Protein Isolado (Zero Lactose)', group: 'protein', unit: 'g', kcal: 375, p: 84.0, c: 5.0, g: 2.5, fib: 0, vitC: 0, ca: 350, zn: 1.0, step: 5, curated: true, tags: ['Zero Lactose'] },
  prot_vegetal:     { id: 'prot_vegetal', name: 'Proteína Vegetal (ervilha/arroz)', group: 'protein', unit: 'g', kcal: 370, p: 78.0, c: 8.0, g: 3.5, fib: 3.0, vitC: 0, ca: 120, zn: 2.5, step: 5, curated: true, tags: ['Zero Lactose', 'Pele'] },

  // === CARBOIDRATOS ALMOÇO/JANTAR ===
  arroz_integral:   { id: 'arroz_integral', name: 'Arroz integral/parboilizado cozido', group: 'carb', unit: 'g', kcal: 124, p: 2.6, c: 25.8, g: 1.0, fib: 2.7, vitC: 0, ca: 5, zn: 0.7, step: 10, curated: true, tags: ['Fibras'] },
  batata_doce:      { id: 'batata_doce', name: 'Batata-doce cozida/assada', group: 'carb', unit: 'g', kcal: 77, p: 0.6, c: 18.4, g: 0.1, fib: 2.2, vitC: 23.8, ca: 17, zn: 0.1, step: 15, curated: true, tags: ['Baixo IG', 'Vit C'] },
  batata_inglesa:   { id: 'batata_inglesa', name: 'Batata inglesa cozida/airfryer', group: 'carb', unit: 'g', kcal: 52, p: 1.2, c: 11.9, g: 0.1, fib: 1.3, vitC: 3.8, ca: 4, zn: 0.2, step: 15, curated: true, tags: ['Alta Saciedade'] },
  abobora_cabotia:  { id: 'abobora_cabotia', name: 'Abóbora cabotiá cozida/assada', group: 'carb', unit: 'g', kcal: 48, p: 1.4, c: 10.8, g: 0.7, fib: 2.5, vitC: 7.5, ca: 8, zn: 0.3, step: 20, curated: true, tags: ['Alto Volume', 'Betacaroteno'] },
  mandioquinha:     { id: 'mandioquinha', name: 'Mandioquinha / inhame cozido', group: 'carb', unit: 'g', kcal: 80, p: 0.9, c: 18.9, g: 0.2, fib: 1.8, vitC: 17.1, ca: 12, zn: 0.4, step: 15, curated: true, tags: ['Leve'] },
  mandioca:         { id: 'mandioca', name: 'Mandioca / aipim cozido', group: 'carb', unit: 'g', kcal: 125, p: 0.6, c: 30.1, g: 0.3, fib: 1.6, vitC: 11.1, ca: 19, zn: 0.2, step: 15, curated: true, tags: ['Energia'] },
  macarrao_int:     { id: 'macarrao_int', name: 'Macarrão integral cozido', group: 'carb', unit: 'g', kcal: 126, p: 5.0, c: 25.5, g: 0.9, fib: 3.5, vitC: 0, ca: 15, zn: 0.8, step: 15, curated: true, tags: ['Fibras'] },
  quinoa:           { id: 'quinoa', name: 'Quinoa cozida', group: 'carb', unit: 'g', kcal: 120, p: 4.4, c: 21.3, g: 1.9, fib: 2.8, vitC: 0, ca: 17, zn: 1.1, step: 15, curated: true, tags: ['+Proteína'] },
  cuscuz:           { id: 'cuscuz', name: 'Cuscuz de milho cozido', group: 'carb', unit: 'g', kcal: 113, p: 2.2, c: 25.3, g: 0.7, fib: 2.1, vitC: 0, ca: 2, zn: 0.2, step: 15, curated: true, tags: ['Prático'] },
  milho_verde:      { id: 'milho_verde', name: 'Milho verde cozido/drenado', group: 'carb', unit: 'g', kcal: 98, p: 3.2, c: 17.1, g: 2.4, fib: 4.6, vitC: 1.7, ca: 2, zn: 0.5, step: 15, curated: true, tags: ['Luteína'] },

  // === CARBOIDRATOS CAFÉ/LANCHE ===
  pao_integral:     { id: 'pao_integral', name: 'Pão 100% integral (1 fatia = 25g)', group: 'bread', unit: 'g', kcal: 253, p: 9.4, c: 49.9, g: 3.7, fib: 6.9, vitC: 0, ca: 132, zn: 1.6, step: 25, curated: true, tags: ['Fibras'] },
  aveia:            { id: 'aveia', name: 'Aveia em flocos / farelo', group: 'bread', unit: 'g', kcal: 394, p: 13.9, c: 66.6, g: 8.5, fib: 9.1, vitC: 0, ca: 48, zn: 2.6, step: 5, curated: true, tags: ['Colesterol', 'Fibras'] },
  tapioca:          { id: 'tapioca', name: 'Goma de tapioca hidratada', group: 'bread', unit: 'g', kcal: 240, p: 0.2, c: 59.0, g: 0, fib: 0.5, vitC: 0, ca: 10, zn: 0.1, step: 10, curated: true, tags: ['Sem glúten'] },
  tortilha_int:     { id: 'tortilha_int', name: 'Tortilha / Rap10 integral', group: 'bread', unit: 'g', kcal: 285, p: 8.5, c: 50.0, g: 5.5, fib: 5.0, vitC: 0, ca: 80, zn: 0.9, step: 45, curated: true, tags: ['Prático'] },
  biscoito_arroz:   { id: 'biscoito_arroz', name: 'Biscoito de arroz integral', group: 'bread', unit: 'g', kcal: 380, p: 7.5, c: 81.0, g: 2.5, fib: 3.5, vitC: 0, ca: 12, zn: 1.2, step: 10, curated: true, tags: ['Alto Volume'] },
  granola_zero:     { id: 'granola_zero', name: 'Granola sem açúcar', group: 'bread', unit: 'g', kcal: 390, p: 10.0, c: 64.0, g: 10.0, fib: 8.0, vitC: 0, ca: 55, zn: 2.0, step: 10, curated: true, tags: ['Fibras'] },

  // === LEGUMINOSAS ===
  feijao:           { id: 'feijao', name: 'Feijão carioca/preto cozido', group: 'legume', unit: 'g', kcal: 76, p: 4.8, c: 13.6, g: 0.5, fib: 8.5, vitC: 0, ca: 27, zn: 0.7, step: 15, curated: true, tags: ['Fibras', 'Ferro'] },
  lentilha:         { id: 'lentilha', name: 'Lentilha cozida', group: 'legume', unit: 'g', kcal: 93, p: 6.3, c: 16.3, g: 0.5, fib: 7.9, vitC: 0, ca: 16, zn: 1.1, step: 15, curated: true, tags: ['Fibras', 'Zinco'] },
  grao_de_bico:     { id: 'grao_de_bico', name: 'Grão-de-bico cozido', group: 'legume', unit: 'g', kcal: 120, p: 6.8, c: 19.5, g: 2.0, fib: 5.5, vitC: 0, ca: 49, zn: 1.5, step: 15, curated: true, tags: ['Saciedade'] },
  ervilha:          { id: 'ervilha', name: 'Ervilha cozida', group: 'legume', unit: 'g', kcal: 74, p: 4.6, c: 13.4, g: 0.4, fib: 5.1, vitC: 0, ca: 22, zn: 0.9, step: 15, curated: true, tags: ['Luteína'] },
  edamame:          { id: 'edamame', name: 'Edamame (soja verde cozida)', group: 'legume', unit: 'g', kcal: 121, p: 11.9, c: 8.9, g: 5.2, fib: 5.2, vitC: 6.1, ca: 63, zn: 1.4, step: 15, curated: true, tags: ['+Proteína'] },

  // === GORDURAS MEDITERRÂNEAS ===
  azeite:           { id: 'azeite', name: 'Azeite de oliva extravirgem', group: 'fat', unit: 'ml', kcal: 884, p: 0, c: 0, g: 100.0, fib: 0, vitC: 0, ca: 0, zn: 0, step: 2, curated: true, tags: ['PPARG', 'Vit D/K'] },
  abacate:          { id: 'abacate', name: 'Abacate fresco', group: 'fat', unit: 'g', kcal: 96, p: 1.2, c: 6.0, g: 8.4, fib: 6.3, vitC: 8.7, ca: 8, zn: 0.2, step: 10, curated: true, tags: ['Saciedade'] },
  pasta_amendoim:   { id: 'pasta_amendoim', name: 'Pasta de amendoim integral', group: 'fat', unit: 'g', kcal: 588, p: 25.0, c: 20.0, g: 50.0, fib: 6.0, vitC: 0, ca: 43, zn: 2.9, step: 5, curated: true, tags: ['Sem açúcar'] },
  tahine:           { id: 'tahine', name: 'Tahine (pasta de gergelim)', group: 'fat', unit: 'g', kcal: 595, p: 17.0, c: 21.0, g: 53.0, fib: 9.0, vitC: 0, ca: 426, zn: 4.6, step: 5, curated: true, tags: ['Cálcio'] },
  castanha_para:    { id: 'castanha_para', name: 'Castanha-do-pará (1 un = 5g)', group: 'fat', unit: 'g', kcal: 643, p: 14.5, c: 15.1, g: 63.5, fib: 7.9, vitC: 0, ca: 146, zn: 4.2, step: 5, curated: true, tags: ['Selênio'] },
  amendoas_nozes:   { id: 'amendoas_nozes', name: 'Amêndoas / nozes / pistache', group: 'fat', unit: 'g', kcal: 600, p: 18.0, c: 18.0, g: 54.0, fib: 10.0, vitC: 0, ca: 180, zn: 2.6, step: 5, curated: true, tags: ['Ômega-3', 'Luteína'] },
  semente_abobora:  { id: 'semente_abobora', name: 'Semente de abóbora sem sal', group: 'fat', unit: 'g', kcal: 559, p: 30.0, c: 11.0, g: 49.0, fib: 6.0, vitC: 0, ca: 46, zn: 7.8, step: 5, curated: true, tags: ['Zinco', 'Pele'] },
  chia_linhaca:     { id: 'chia_linhaca', name: 'Chia ou linhaça dourada', group: 'fat', unit: 'g', kcal: 495, p: 14.1, c: 43.3, g: 32.3, fib: 33.5, vitC: 0, ca: 211, zn: 4.4, step: 5, curated: true, tags: ['Ômega-3', 'Fibras'] },
  azeitonas:        { id: 'azeitonas', name: 'Azeitonas verdes/pretas', group: 'fat', unit: 'g', kcal: 137, p: 0.9, c: 4.1, g: 14.2, fib: 3.8, vitC: 0, ca: 46, zn: 0.1, step: 15, curated: true, tags: ['Mediterrâneo'] },
  chocolate_70:     { id: 'chocolate_70', name: 'Chocolate amargo 70%–85%', group: 'fat', unit: 'g', kcal: 560, p: 8.0, c: 34.0, g: 42.0, fib: 11.0, vitC: 0, ca: 55, zn: 2.5, step: 5, curated: true, tags: ['Antioxidante'] },

  // === ZERO LACTOSE & CÁLCIO ===
  iogurte_zl:       { id: 'iogurte_zl', name: 'Iogurte natural desnatado Zero Lactose', group: 'dairy', unit: 'g', kcal: 41, p: 3.8, c: 5.8, g: 0.3, fib: 0, vitC: 0.3, ca: 157, zn: 0.5, step: 20, curated: true, tags: ['Zero Lactose', 'Cálcio'] },
  cottage_zl:       { id: 'cottage_zl', name: 'Queijo cottage Zero Lactose', group: 'dairy', unit: 'g', kcal: 96, p: 11.5, c: 3.2, g: 3.5, fib: 0, vitC: 0, ca: 83, zn: 0.4, step: 20, curated: true, tags: ['Zero Lactose', '+Proteína'] },
  minas_zl:         { id: 'minas_zl', name: 'Queijo minas frescal Zero Lactose', group: 'dairy', unit: 'g', kcal: 205, p: 17.4, c: 3.2, g: 14.0, fib: 0, vitC: 0, ca: 579, zn: 0.3, step: 10, curated: true, tags: ['Zero Lactose', 'Cálcio'] },
  ricota_zl:        { id: 'ricota_zl', name: 'Ricota fresca Zero Lactose', group: 'dairy', unit: 'g', kcal: 140, p: 12.6, c: 3.8, g: 8.1, fib: 0, vitC: 0, ca: 253, zn: 0.5, step: 15, curated: true, tags: ['Zero Lactose'] },
  requeijao_zl:     { id: 'requeijao_zl', name: 'Requeijão light Zero Lactose', group: 'dairy', unit: 'g', kcal: 185, p: 11.0, c: 4.0, g: 14.0, fib: 0, vitC: 0, ca: 220, zn: 1.0, step: 10, curated: true, tags: ['Zero Lactose'] },
  leite_zl:         { id: 'leite_zl', name: 'Leite desnatado Zero Lactose', group: 'dairy', unit: 'ml', kcal: 35, p: 3.4, c: 5.0, g: 0.2, fib: 0, vitC: 0, ca: 134, zn: 0.4, step: 50, curated: true, tags: ['Zero Lactose', 'Cálcio'] },
  bebida_vegetal:   { id: 'bebida_vegetal', name: 'Bebida vegetal fortificada s/ açúcar', group: 'dairy', unit: 'ml', kcal: 28, p: 1.5, c: 2.0, g: 1.5, fib: 0.5, vitC: 0, ca: 120, zn: 0.3, step: 50, curated: true, tags: ['Zero Lactose', 'Cálcio'] },
  parmesao:         { id: 'parmesao', name: 'Queijo parmesão curado', group: 'dairy', unit: 'g', kcal: 453, p: 35.6, c: 1.7, g: 33.5, fib: 0, vitC: 0, ca: 992, zn: 4.4, step: 5, curated: true, tags: ['Traços Lact.', 'Cálcio'] },

  // === FRUTAS ===
  morango:          { id: 'morango', name: 'Morango fresco', group: 'fruit', unit: 'g', kcal: 30, p: 0.9, c: 6.8, g: 0.3, fib: 1.7, vitC: 63.6, ca: 11, zn: 0.2, step: 25, curated: true, tags: ['Vit C', 'Alto Volume'] },
  kiwi:             { id: 'kiwi', name: 'Kiwi (1 un = 90g)', group: 'fruit', unit: 'g', kcal: 51, p: 1.3, c: 11.5, g: 0.6, fib: 2.7, vitC: 70.8, ca: 24, zn: 0.1, step: 30, curated: true, tags: ['Vit C'] },
  laranja:          { id: 'laranja', name: 'Laranja com bagaço (1 un = 140g)', group: 'fruit', unit: 'g', kcal: 45, p: 1.0, c: 11.5, g: 0.1, fib: 1.8, vitC: 56.9, ca: 35, zn: 0.1, step: 35, curated: true, tags: ['Vit C'] },
  banana:           { id: 'banana', name: 'Banana prata (1 un = 70g)', group: 'fruit', unit: 'g', kcal: 98, p: 1.3, c: 26.0, g: 0.1, fib: 2.0, vitC: 21.6, ca: 8, zn: 0.1, step: 20, curated: true, tags: ['Pré-treino'] },
  melao_melancia:   { id: 'melao_melancia', name: 'Melão ou melancia', group: 'fruit', unit: 'g', kcal: 31, p: 0.8, c: 7.8, g: 0.1, fib: 0.3, vitC: 7.4, ca: 6, zn: 0.1, step: 50, curated: true, tags: ['Hidratação', 'Alto Volume'] },
  abacaxi:          { id: 'abacaxi', name: 'Abacaxi fresco', group: 'fruit', unit: 'g', kcal: 48, p: 0.9, c: 12.3, g: 0.1, fib: 1.0, vitC: 34.6, ca: 22, zn: 0.1, step: 25, curated: true, tags: ['Vit C'] },
  maca_pera:        { id: 'maca_pera', name: 'Maçã ou pera com casca', group: 'fruit', unit: 'g', kcal: 56, p: 0.3, c: 15.2, g: 0.1, fib: 2.0, vitC: 2.4, ca: 5, zn: 0.1, step: 30, curated: true, tags: ['Colesterol'] },
  mamao:            { id: 'mamao', name: 'Mamão papaia', group: 'fruit', unit: 'g', kcal: 40, p: 0.5, c: 10.4, g: 0.1, fib: 1.0, vitC: 82.2, ca: 22, zn: 0.1, step: 30, curated: true, tags: ['Vit C', 'Betacaroteno'] },
  goiaba:           { id: 'goiaba', name: 'Goiaba vermelha', group: 'fruit', unit: 'g', kcal: 54, p: 1.1, c: 13.0, g: 0.4, fib: 6.2, vitC: 80.6, ca: 4, zn: 0.1, step: 25, curated: true, tags: ['Vit C', 'Fibras'] },
  frutas_roxas:     { id: 'frutas_roxas', name: 'Mirtilo / amora / uva roxa', group: 'fruit', unit: 'g', kcal: 53, p: 0.7, c: 13.6, g: 0.2, fib: 2.0, vitC: 9.0, ca: 10, zn: 0.1, step: 25, curated: true, tags: ['Anti-DOMS'] },
  acerola:          { id: 'acerola', name: 'Acerola fresca/polpa s/ açúcar', group: 'fruit', unit: 'g', kcal: 33, p: 0.9, c: 8.0, g: 0.2, fib: 1.5, vitC: 941.4, ca: 13, zn: 0.1, step: 30, curated: true, tags: ['Campeã Vit C'] },

  // === VEGETAIS & FOLHAS (LIVRES) ===
  salada_verde:     { id: 'salada_verde', name: 'Salada verde-escura (rúcula, couve, alface, pepino, tomate)', group: 'veg', unit: 'g', kcal: 17, p: 1.6, c: 3.1, g: 0.2, fib: 2.0, vitC: 35.0, ca: 75, zn: 0.3, step: 50, curated: true, tags: ['Vit K', 'Luteína', 'Livre'] },
  brocolis_legumes: { id: 'brocolis_legumes', name: 'Brócolis + abobrinha + cenoura/couve-flor', group: 'veg', unit: 'g', kcal: 25, p: 1.8, c: 4.8, g: 0.3, fib: 2.8, vitC: 30.0, ca: 38, zn: 0.2, step: 30, curated: true, tags: ['Vit K', 'Vit C', 'Livre'] },
  espinafre_couve:  { id: 'espinafre_couve', name: 'Espinafre ou couve refogada/crua', group: 'veg', unit: 'g', kcal: 24, p: 2.5, c: 3.8, g: 0.4, fib: 2.8, vitC: 48.0, ca: 115, zn: 0.4, step: 25, curated: true, tags: ['Vit K', 'Luteína', 'Cálcio'] },
  pimentao_tomate:  { id: 'pimentao_tomate', name: 'Pimentão amarelo/vermelho + tomate', group: 'veg', unit: 'g', kcal: 24, p: 1.1, c: 5.0, g: 0.2, fib: 1.6, vitC: 110.0, ca: 9, zn: 0.2, step: 25, curated: true, tags: ['Vit C'] },
  cha_calmante:     { id: 'cha_calmante', name: 'Chá calmante s/ cafeína (camomila/melissa)', group: 'veg', unit: 'ml', kcal: 1, p: 0, c: 0.2, g: 0, fib: 0, vitC: 0, ca: 2, zn: 0, step: 50, curated: true, tags: ['ADORA2A', 'Sono'] }
};

// Normalização sem acentos para busca ultra-rápida
window.normText = function (s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

// Stemming leve em português (plural -> singular) para facilitar buscas naturais
function ptStem(tok) {
  if (tok.length <= 3) return tok;
  if (tok.endsWith('oes')) return tok.slice(0, -3) + 'ao'; // feijoes -> feijao
  if (tok.endsWith('aes')) return tok.slice(0, -3) + 'ao'; // paes -> pao
  if (tok.endsWith('is') && tok.length > 4) return tok.slice(0, -2) + 'l'; // pasteis -> pastel
  if (tok.endsWith('es') && tok.length > 4 && !tok.endsWith('tes')) return tok.slice(0, -1);
  if (tok.endsWith('s') && !tok.endsWith('ss') && !tok.endsWith('us')) return tok.slice(0, -1);
  return tok;
}

// Sinônimos brasileiros comuns -> termos reais da TBCA/curados
const FOOD_SYNONYMS = {
  aipim: ['mandioca'],
  macaxeira: ['mandioca'],
  bife: ['patinho', 'alcatra', 'bovina', 'contrafile'],
  carne: ['patinho', 'bovina', 'alcatra', 'acem'],
  peixe: ['tilapia', 'salmao', 'sardinha', 'atum', 'merluza'],
  whey: ['whey', 'proteina'],
  shake: ['whey', 'proteina'],
  zl: ['zero lactose'],
  crepioca: ['tapioca', 'ovo'],
  pure: ['batata'],
  salada: ['salada', 'alface', 'rucula', 'tomate'],
  verdura: ['salada', 'brocolis', 'espinafre', 'couve'],
  legume: ['brocolis', 'abobrinha', 'cenoura'],
  castanha: ['castanha', 'amendoas', 'nozes'],
  paozinho: ['pao'],
  omelete: ['ovo']
};

// Distância de edição <= 1 (ultra-rápida) para tolerar erros de digitação (ex: "aroz", "frnago", "batta")
function isEditDist1(a, b) {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  if (la === lb) {
    let diff = 0;
    for (let i = 0; i < la; i++) {
      if (a[i] !== b[i]) {
        // Permite transposição adjacente (ex: "frnago" vs "frango")
        if (i + 1 < la && a[i] === b[i + 1] && a[i + 1] === b[i]) {
          i++;
          diff++;
        } else {
          diff++;
        }
        if (diff > 1) return false;
      }
    }
    return diff <= 1;
  }
  const s = la < lb ? a : b;
  const l = la < lb ? b : a;
  let i = 0, j = 0, diff = 0;
  while (i < s.length && j < l.length) {
    if (s[i] === l[j]) { i++; j++; }
    else { diff++; j++; if (diff > 1) return false; }
  }
  return true;
}

// Hidrata os 5.116 alimentos oficiais da TBCA dentro de window.FOODS
window.FOOD_SEARCH_INDEX = [];

function indexFoodTokens(f) {
  f._norm = window.normText(f.name + ' ' + (f.tags || []).join(' '));
  f._nameNorm = window.normText(f.name);
  f._words = f._nameNorm.split(/[^a-z0-9]+/).filter(Boolean);
}

(function hydrateTBCA() {
  // Indexa curados primeiro
  Object.values(window.FOODS).forEach((f) => {
    f.lactose = false;
    indexFoodTokens(f);
    window.FOOD_SEARCH_INDEX.push(f);
  });

  if (Array.isArray(window.TBCA_DATA)) {
    for (let i = 0; i < window.TBCA_DATA.length; i++) {
      const row = window.TBCA_DATA[i];
      // [code, name, group, kcal, p, c, g, fib, vitC, ca, zn, lactose]
      const id = 'tbca_' + row[0];
      const tags = ['TBCA'];
      if (row[11]) tags.push('⚠️ Lactose');
      if (row[8] >= 25) tags.push('Vit C');
      if (row[9] >= 100) tags.push('Cálcio');
      if (row[10] >= 2.0) tags.push('Zinco');
      if (row[7] >= 5.0) tags.push('Fibras');

      const unit = (row[2] === 'fat' && /óleo|azeite/i.test(row[1])) ? 'ml' : 'g';
      const step = row[2] === 'fat' ? 5 : 10;

      const food = {
        id,
        code: row[0],
        name: row[1],
        group: row[2] || 'other',
        unit,
        kcal: row[3],
        p: row[4],
        c: row[5],
        g: row[6],
        fib: row[7],
        vitC: row[8],
        ca: row[9],
        zn: row[10],
        lactose: !!row[11],
        step,
        curated: false,
        source: 'TBCA',
        tags
      };
      indexFoodTokens(food);
      window.FOODS[id] = food;
      window.FOOD_SEARCH_INDEX.push(food);
    }
  }
})();

window.calcItemMacros = function (foodId, qty) {
  const f = window.FOODS[foodId];
  if (!f || !qty || qty <= 0) return { kcal: 0, p: 0, c: 0, g: 0, fib: 0, vitC: 0, ca: 0, zn: 0 };
  const mult = qty / 100;
  return {
    kcal: Math.round(f.kcal * mult),
    p: Math.round(f.p * mult * 10) / 10,
    c: Math.round(f.c * mult * 10) / 10,
    g: Math.round(f.g * mult * 10) / 10,
    fib: Math.round((f.fib || 0) * mult * 10) / 10,
    vitC: Math.round((f.vitC || 0) * mult * 10) / 10,
    ca: Math.round((f.ca || 0) * mult),
    zn: Math.round((f.zn || 0) * mult * 10) / 10
  };
};

// Identifica o macro dominante de qualquer alimento (por contribuição calórica)
window.getDominantMacro = function (food) {
  if (!food) return 'kcal';
  const pK = (food.p || 0) * 4;
  const cK = (food.c || 0) * 4;
  const gK = (food.g || 0) * 9;
  const tot = pK + cK + gK;
  if (tot < 15) return 'kcal';
  if (pK >= cK && pK >= gK && food.p >= 6) return 'p';
  if (cK >= pK && cK >= gK && food.c >= 6) return 'c';
  if (gK >= pK && gK >= cK && food.g >= 5) return 'g';
  return 'kcal';
};

// Algoritmo Universal de Substituição: entende QUALQUER troca entre quaisquer 2 alimentos (Curados ou TBCA)
window.calcSmartSubstitution = function (fromId, fromQty, toId) {
  const a = window.FOODS[fromId];
  const b = window.FOODS[toId];
  if (!a || !b) return { qty: fromQty, mode: 'Peso', macros: window.calcItemMacros(toId, fromQty), warnings: [] };

  const domA = window.getDominantMacro(a);
  const domB = window.getDominantMacro(b);
  const warnings = [];
  let ratio = 1;
  let mode = 'Calorias';

  // Se ambos compartilham o mesmo macro dominante com densidade útil, iguala pelo macro principal
  if (domA === domB && domA !== 'kcal' && a[domA] > 0 && b[domA] >= 4) {
    ratio = a[domA] / b[domA];
    mode = domA === 'p' ? 'Proteína' : (domA === 'c' ? 'Carboidrato' : 'Gordura');
  } else if (a.kcal >= 15 && b.kcal >= 15) {
    // Troca entre grupos diferentes ou alimento misto -> equivalência calórica inteligente
    ratio = a.kcal / b.kcal;
    mode = 'Calorias';
    if (domA !== domB && domA !== 'kcal' && domB !== 'kcal') {
      warnings.push('Perfil macro diferente (equivalência calórica)');
    }
  } else {
    ratio = 1;
    mode = 'Porção';
  }

  let raw = fromQty * ratio;
  const maxCap = (b.group === 'veg' || b.kcal < 40) ? 400 : (b.group === 'fat' ? 120 : 500);
  const minCap = (b.group === 'fat' && b.kcal > 500) ? 2 : 5;
  raw = Math.max(minCap, Math.min(maxCap, raw));

  const step = (b.unit === 'ml' && b.group === 'fat') ? 2 : 5;
  const qty = Math.max(minCap, Math.round(raw / step) * step);

  if (b.lactose) {
    warnings.push('⚠️ Contém Lactose (Gene MCM6)');
  }

  return {
    qty,
    mode,
    macros: window.calcItemMacros(toId, qty),
    warnings
  };
};

// Compatibilidade com chamadas antigas
window.calcEquivalentQty = function (fromId, fromQty, toId) {
  return window.calcSmartSubstitution(fromId, fromQty, toId).qty;
};

// Busca inteligente otimizada: sem acentos, plural/singular, sinônimos BR, tolerância a erros de digitação e boost de favoritos/recentes
window.searchFoods = function (query, opts) {
  opts = opts || {};
  const group = opts.group || 'all';
  const excludeId = opts.excludeId || null;
  const hideLactose = !!opts.hideLactose;
  const limit = opts.limit || 45;
  const favSet = opts.favorites ? new Set(opts.favorites) : null;
  const recList = Array.isArray(opts.recentFoods) ? opts.recentFoods : null;

  const qNorm = window.normText(query).trim();
  const rawTokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
  const wantsRaw = rawTokens.some((t) => t === 'cru' || t === 'crua');

  // Prepara variantes por token (original + stem + sinônimos)
  const tokenVariants = rawTokens.map((t) => {
    const stem = ptStem(t);
    const set = new Set([t, stem]);
    if (FOOD_SYNONYMS[t]) FOOD_SYNONYMS[t].forEach((s) => set.add(s));
    if (FOOD_SYNONYMS[stem]) FOOD_SYNONYMS[stem].forEach((s) => set.add(s));
    return { orig: t, stem, variants: [...set] };
  });

  const results = [];
  const idx = window.FOOD_SEARCH_INDEX;

  for (let i = 0; i < idx.length; i++) {
    const f = idx[i];
    if (excludeId && f.id === excludeId) continue;
    if (group !== 'all' && f.group !== group) continue;
    if (hideLactose && f.lactose) continue;

    if (!f._nameNorm) indexFoodTokens(f);

    let score = f.curated ? 160 : 0;
    if (favSet && favSet.has(f.id)) score += 140;
    if (recList) {
      const rIdx = recList.indexOf(f.id);
      if (rIdx >= 0) score += Math.max(30, 95 - rIdx * 5);
    }

    if (tokenVariants.length > 0) {
      let ok = true;
      for (let t = 0; t < tokenVariants.length; t++) {
        const tv = tokenVariants[t];
        let matched = false;
        let bestTokScore = 0;

        for (let v = 0; v < tv.variants.length; v++) {
          const term = tv.variants[v];
          const posName = f._nameNorm.indexOf(term);
          if (posName !== -1) {
            matched = true;
            if (posName === 0) bestTokScore = Math.max(bestTokScore, v === 0 ? 280 : 190);
            else if (f._nameNorm[posName - 1] === ' ' || f._nameNorm[posName - 1] === ',' || f._nameNorm[posName - 1] === '/') {
              bestTokScore = Math.max(bestTokScore, v === 0 ? 140 : 95);
            } else {
              bestTokScore = Math.max(bestTokScore, 45);
            }
            break;
          }
          if (f._norm.indexOf(term) !== -1) {
            matched = true;
            bestTokScore = Math.max(bestTokScore, 35);
            break;
          }
        }

        // Tolerância a 1 erro de digitação para tokens >= 4 letras (ex: "aroz", "frnago", "batta")
        if (!matched && tv.orig.length >= 4 && f._words) {
          for (let w = 0; w < f._words.length; w++) {
            const word = f._words[w];
            if (word.length >= 4 && (isEditDist1(tv.orig, word) || isEditDist1(tv.stem, word))) {
              matched = true;
              bestTokScore = Math.max(bestTokScore, w === 0 ? 90 : 50);
              break;
            }
          }
        }

        if (!matched) { ok = false; break; }
        score += bestTokScore;
      }
      if (!ok) continue;

      // Prefere alimentos prontos para consumo (cozido/grelhado/assado) antes de "cru" (salvo se o usuário digitou "cru")
      if (!wantsRaw) {
        if (/\b(cozid|grelhad|assad|refogad)/.test(f._nameNorm)) score += 35;
        if (/\b(cru|crua)\b/.test(f._nameNorm)) score -= 25;
      }

      // Prefere nomes mais curtos/diretos
      score -= Math.min(45, Math.floor(f.name.length / 3));
    } else if (!f.curated) {
      score -= 20;
    }

    results.push({ f, score });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit).map((r) => r.f);
};
