// Planos Personalizados (Sustentável 2.150 kcal + Cutting Agressivo 1.800 kcal)
// + Marmitas padrão + Perfil Fitdays/Genera de João Victor Nizer

window.USER_PROFILE = {
  name: 'João Victor Nizer',
  age: 23,
  heightCm: 176,
  sex: 'M',
  goalWeightMin: 76,
  goalWeightMax: 80,
  baselineFitdays: {
    date: '2026-12-07',
    source: 'Fitdays (Inicial)',
    weightKg: 96.1,
    bmi: 31.0,
    bodyFatPct: 30.9,
    fatMassKg: 29.7,
    leanMassKg: 66.4,
    muscleMassKg: 62.2,
    boneMassKg: 3.5,
    waterPct: 47.8,
    visceralFat: 11.2,
    bmrKcal: 1953,
    bodyAge: 27
  }
};

window.DNA_TRAITS = [
  { gene: 'PPARG (C,G)', title: 'Dieta Mediterrânea', status: 'good', tip: 'Excelente resposta a azeite, peixes, grãos integrais e vegetais. Atenção a reganho pós-dieta: use Diet Break.' },
  { gene: 'FTO (A,T / C,T)', title: 'Saciedade & Sem Low Carb', status: 'warn', tip: 'Menor saciedade e pior IMC em low carb extrema. Mantenha carboidratos complexos, alto volume e proteína em toda refeição.' },
  { gene: 'MCM6 (G,G)', title: 'Zero Lactose', status: 'alert', tip: 'Predisposição à intolerância à lactose. 100% do cardápio usa laticínios zero lactose ou bebidas vegetais fortificadas.' },
  { gene: 'ADORA2A (C,C)', title: 'Cafeína & Ansiedade', status: 'warn', tip: 'Limite a 1 café pequeno até 12h. Evite termogênicos e pré-treinos estimulantes.' },
  { gene: 'GC / VKORC1 / SLC23A1', title: 'Vitaminas D, K e C', status: 'alert', tip: 'Tendência a níveis baixos. Consuma verde-escuros com azeite (Vit K), cítricos/morango (Vit C) e avalie D3 sérica.' },
  { gene: 'ARMS2 & WNT16', title: 'Visão & Densidade Óssea', status: 'warn', tip: 'Priorize luteína (espinafre, gema), ômega-3 e 1.000 mg/dia de cálcio sem lactose + musculação.' },
  { gene: 'PPARD / CNTF / ACTN3', title: 'Força & Hipertrofia', status: 'good', tip: 'Ótima genética para ganhar/preservar massa muscular! Musculação pesada 4–5x/sem protege seus 62,2 kg de músculo.' },
  { gene: 'IGF2-AS (G,G)', title: 'Dor Pós-Treino (DOMS)', status: 'warn', tip: 'Maior dor muscular pós-treino. Capriche na proteína pós-treino, ômega-3, cúrcuma e hidratação.' }
];

window.DIET_PLANS = {
  sustainable: {
    id: 'sustainable',
    name: 'Sustentável',
    badge: '2.150 kcal • 0,5–0,7 kg/sem',
    accent: '#10b981',
    targets: { kcal: 2150, p: 168, c: 220, g: 65, waterMl: 3800, steps: 9000 },
    meals: [
      {
        id: 'cafe', name: 'Café da Manhã', time: '07:30',
        options: [
          {
            label: 'A • Mediterrâneo',
            items: [
              { foodId: 'ovo_inteiro', qty: 100 },
              { foodId: 'clara_ovo', qty: 65 },
              { foodId: 'espinafre_couve', qty: 30 },
              { foodId: 'azeite', qty: 4 },
              { foodId: 'pao_integral', qty: 50 },
              { foodId: 'iogurte_zl', qty: 170 },
              { foodId: 'aveia', qty: 15 },
              { foodId: 'kiwi', qty: 90 }
            ]
          },
          {
            label: 'B • Crepioca Chia',
            items: [
              { foodId: 'ovo_inteiro', qty: 100 },
              { foodId: 'clara_ovo', qty: 65 },
              { foodId: 'tapioca', qty: 30 },
              { foodId: 'chia_linhaca', qty: 5 },
              { foodId: 'minas_zl', qty: 40 },
              { foodId: 'laranja', qty: 140 },
              { foodId: 'aveia', qty: 15 }
            ]
          },
          {
            label: 'C • Mingau Proteico',
            items: [
              { foodId: 'aveia', qty: 45 },
              { foodId: 'leite_zl', qty: 200 },
              { foodId: 'whey_iso', qty: 30 },
              { foodId: 'pasta_amendoim', qty: 10 },
              { foodId: 'morango', qty: 120 }
            ]
          }
        ]
      },
      {
        id: 'almoco', name: 'Almoço Mediterrâneo', time: '12:30',
        options: [
          {
            label: 'A • Frango Padrão',
            items: [
              { foodId: 'salada_verde', qty: 150 },
              { foodId: 'azeite', qty: 10 },
              { foodId: 'frango_peito', qty: 140 },
              { foodId: 'arroz_integral', qty: 130 },
              { foodId: 'feijao', qty: 100 },
              { foodId: 'brocolis_legumes', qty: 100 },
              { foodId: 'laranja', qty: 140 }
            ]
          },
          {
            label: 'B • Salmão Ômega-3',
            items: [
              { foodId: 'salada_verde', qty: 150 },
              { foodId: 'azeite', qty: 4 },
              { foodId: 'salmao', qty: 150 },
              { foodId: 'batata_doce', qty: 150 },
              { foodId: 'grao_de_bico', qty: 90 },
              { foodId: 'brocolis_legumes', qty: 100 },
              { foodId: 'kiwi', qty: 90 }
            ]
          },
          {
            label: 'C • Patinho + Zinco',
            items: [
              { foodId: 'salada_verde', qty: 150 },
              { foodId: 'azeite', qty: 10 },
              { foodId: 'patinho', qty: 140 },
              { foodId: 'arroz_integral', qty: 130 },
              { foodId: 'feijao', qty: 100 },
              { foodId: 'espinafre_couve', qty: 100 },
              { foodId: 'goiaba', qty: 110 }
            ]
          }
        ]
      },
      {
        id: 'lanche', name: 'Lanche / Pré-Treino', time: '16:30',
        options: [
          {
            label: 'A • Shake + Banana',
            items: [
              { foodId: 'whey_iso', qty: 30 },
              { foodId: 'banana', qty: 70 },
              { foodId: 'aveia', qty: 20 },
              { foodId: 'chia_linhaca', qty: 5 }
            ]
          },
          {
            label: 'B • Sanduíche Natural',
            items: [
              { foodId: 'pao_integral', qty: 50 },
              { foodId: 'frango_peito', qty: 80 },
              { foodId: 'requeijao_zl', qty: 20 },
              { foodId: 'maca_pera', qty: 120 }
            ]
          },
          {
            label: 'C • Bowl Iogurte',
            items: [
              { foodId: 'iogurte_zl', qty: 170 },
              { foodId: 'whey_iso', qty: 20 },
              { foodId: 'morango', qty: 120 },
              { foodId: 'semente_abobora', qty: 10 }
            ]
          }
        ]
      },
      {
        id: 'jantar', name: 'Jantar Pós-Treino', time: '20:00',
        options: [
          {
            label: 'A • Prato Quente',
            items: [
              { foodId: 'tilapia', qty: 150 },
              { foodId: 'azeite', qty: 10 },
              { foodId: 'batata_doce', qty: 160 },
              { foodId: 'arroz_integral', qty: 60 },
              { foodId: 'brocolis_legumes', qty: 150 }
            ]
          },
          {
            label: 'B • Omelete Rápida',
            items: [
              { foodId: 'ovo_inteiro', qty: 150 },
              { foodId: 'clara_ovo', qty: 65 },
              { foodId: 'minas_zl', qty: 30 },
              { foodId: 'batata_doce', qty: 150 },
              { foodId: 'salada_verde', qty: 120 }
            ]
          },
          {
            label: 'C • Bowl Grão-de-Bico',
            items: [
              { foodId: 'frango_peito', qty: 140 },
              { foodId: 'grao_de_bico', qty: 110 },
              { foodId: 'arroz_integral', qty: 100 },
              { foodId: 'azeite', qty: 10 },
              { foodId: 'salada_verde', qty: 120 }
            ]
          }
        ]
      },
      {
        id: 'ceia', name: 'Ceia Leve', time: '22:00',
        options: [
          {
            label: 'A • Morango + Castanhas',
            items: [
              { foodId: 'cha_calmante', qty: 200 },
              { foodId: 'morango', qty: 100 },
              { foodId: 'amendoas_nozes', qty: 10 }
            ]
          },
          {
            label: 'B • Iogurte + Linhaça',
            items: [
              { foodId: 'cha_calmante', qty: 200 },
              { foodId: 'iogurte_zl', qty: 100 },
              { foodId: 'chia_linhaca', qty: 5 }
            ]
          },
          {
            label: 'C • Maçã + Calda Whey',
            items: [
              { foodId: 'cha_calmante', qty: 200 },
              { foodId: 'maca_pera', qty: 100 },
              { foodId: 'whey_iso', qty: 15 }
            ]
          }
        ]
      }
    ]
  },

  cutting: {
    id: 'cutting',
    name: 'Cutting Agressivo',
    badge: '1.800 kcal • ~1 kg/sem',
    accent: '#f59e0b',
    targets: { kcal: 1800, p: 178, c: 168, g: 46, waterMl: 4200, steps: 11000 },
    meals: [
      {
        id: 'cafe', name: 'Café da Manhã Proteico', time: '07:30',
        options: [
          {
            label: 'A • Omelete + Bowl',
            items: [
              { foodId: 'ovo_inteiro', qty: 50 },
              { foodId: 'clara_ovo', qty: 140 },
              { foodId: 'espinafre_couve', qty: 30 },
              { foodId: 'azeite', qty: 2 },
              { foodId: 'pao_integral', qty: 25 },
              { foodId: 'iogurte_zl', qty: 170 },
              { foodId: 'aveia', qty: 10 },
              { foodId: 'morango', qty: 150 }
            ]
          },
          {
            label: 'B • Crepioca Enxuta',
            items: [
              { foodId: 'ovo_inteiro', qty: 50 },
              { foodId: 'clara_ovo', qty: 140 },
              { foodId: 'tapioca', qty: 25 },
              { foodId: 'chia_linhaca', qty: 5 },
              { foodId: 'cottage_zl', qty: 50 },
              { foodId: 'melao_melancia', qty: 200 }
            ]
          },
          {
            label: 'C • Mingau Cutting',
            items: [
              { foodId: 'aveia', qty: 30 },
              { foodId: 'whey_iso', qty: 35 },
              { foodId: 'morango', qty: 150 },
              { foodId: 'chia_linhaca', qty: 5 }
            ]
          }
        ]
      },
      {
        id: 'almoco', name: 'Almoço Alto Volume', time: '12:30',
        options: [
          {
            label: 'A • Frango + Arroz/Feijão',
            items: [
              { foodId: 'salada_verde', qty: 180 },
              { foodId: 'azeite', qty: 6 },
              { foodId: 'frango_peito', qty: 150 },
              { foodId: 'arroz_integral', qty: 90 },
              { foodId: 'feijao', qty: 70 },
              { foodId: 'brocolis_legumes', qty: 130 },
              { foodId: 'abacaxi', qty: 100 }
            ]
          },
          {
            label: 'B • Salmão + Batata',
            items: [
              { foodId: 'salada_verde', qty: 180 },
              { foodId: 'salmao', qty: 150 },
              { foodId: 'batata_inglesa', qty: 160 },
              { foodId: 'brocolis_legumes', qty: 150 },
              { foodId: 'kiwi', qty: 90 }
            ]
          },
          {
            label: 'C • Patinho + Couve',
            items: [
              { foodId: 'salada_verde', qty: 180 },
              { foodId: 'azeite', qty: 5 },
              { foodId: 'patinho', qty: 150 },
              { foodId: 'arroz_integral', qty: 90 },
              { foodId: 'feijao', qty: 70 },
              { foodId: 'espinafre_couve', qty: 120 },
              { foodId: 'morango', qty: 150 }
            ]
          }
        ]
      },
      {
        id: 'lanche', name: 'Lanche / Pré-Treino', time: '16:30',
        options: [
          {
            label: 'A • Shake Limpo',
            items: [
              { foodId: 'whey_iso', qty: 35 },
              { foodId: 'banana', qty: 60 },
              { foodId: 'aveia', qty: 10 },
              { foodId: 'chia_linhaca', qty: 5 }
            ]
          },
          {
            label: 'B • Sanduíche Magro',
            items: [
              { foodId: 'pao_integral', qty: 50 },
              { foodId: 'frango_peito', qty: 90 },
              { foodId: 'cottage_zl', qty: 30 },
              { foodId: 'salada_verde', qty: 60 }
            ]
          },
          {
            label: 'C • Bowl Gelado',
            items: [
              { foodId: 'iogurte_zl', qty: 170 },
              { foodId: 'whey_iso', qty: 25 },
              { foodId: 'morango', qty: 120 }
            ]
          }
        ]
      },
      {
        id: 'jantar', name: 'Jantar Anti-Catabólico', time: '20:00',
        options: [
          {
            label: 'A • Frango/Tilápia + Abóbora',
            items: [
              { foodId: 'frango_peito', qty: 150 },
              { foodId: 'azeite', qty: 8 },
              { foodId: 'abobora_cabotia', qty: 200 },
              { foodId: 'brocolis_legumes', qty: 160 }
            ]
          },
          {
            label: 'B • Omeletão + Batata',
            items: [
              { foodId: 'ovo_inteiro', qty: 100 },
              { foodId: 'clara_ovo', qty: 160 },
              { foodId: 'cottage_zl', qty: 40 },
              { foodId: 'batata_inglesa', qty: 160 },
              { foodId: 'salada_verde', qty: 150 }
            ]
          },
          {
            label: 'C • Creme Proteico',
            items: [
              { foodId: 'abobora_cabotia', qty: 220 },
              { foodId: 'frango_peito', qty: 160 },
              { foodId: 'espinafre_couve', qty: 80 },
              { foodId: 'azeite', qty: 6 }
            ]
          }
        ]
      },
      {
        id: 'ceia', name: 'Ceia Anti-Fome', time: '22:00',
        options: [
          {
            label: 'A • Cottage + Chá',
            items: [
              { foodId: 'cha_calmante', qty: 250 },
              { foodId: 'cottage_zl', qty: 100 }
            ]
          },
          {
            label: 'B • Morango + Iogurte',
            items: [
              { foodId: 'cha_calmante', qty: 250 },
              { foodId: 'iogurte_zl', qty: 100 },
              { foodId: 'morango', qty: 150 }
            ]
          },
          {
            label: 'C • Leite Vegetal + Whey',
            items: [
              { foodId: 'bebida_vegetal', qty: 200 },
              { foodId: 'whey_iso', qty: 15 }
            ]
          }
        ]
      }
    ]
  }
};

window.DEFAULT_MARMITAS = [
  {
    id: 'marm_frango_med',
    name: 'Marmita Mediterrânea (Frango + Arroz + Feijão)',
    category: 'Almoço / Jantar',
    stock: 4,
    notes: 'Temperar frango com cúrcuma, alho e alecrim. Finalizar com azeite na hora de comer.',
    items: [
      { foodId: 'frango_peito', qty: 150 },
      { foodId: 'arroz_integral', qty: 120 },
      { foodId: 'feijao', qty: 90 },
      { foodId: 'brocolis_legumes', qty: 120 },
      { foodId: 'azeite', qty: 8 }
    ]
  },
  {
    id: 'marm_cutting_batata',
    name: 'Marmita Cutting (Frango + Batata Inglesa + Brócolis)',
    category: 'Almoço / Jantar',
    stock: 3,
    notes: 'Altíssima saciedade para dias de cutting agressivo (FTO).',
    items: [
      { foodId: 'frango_peito', qty: 150 },
      { foodId: 'batata_inglesa', qty: 160 },
      { foodId: 'brocolis_legumes', qty: 150 },
      { foodId: 'azeite', qty: 6 }
    ]
  },
  {
    id: 'marm_patinho_abobora',
    name: 'Marmita Patinho Moído + Purê de Abóbora Cabotiá',
    category: 'Almoço / Jantar',
    stock: 2,
    notes: 'Rica em zinco (pele/acne) e betacaroteno, volume gigante.',
    items: [
      { foodId: 'patinho', qty: 150 },
      { foodId: 'abobora_cabotia', qty: 220 },
      { foodId: 'espinafre_couve', qty: 100 },
      { foodId: 'azeite', qty: 5 }
    ]
  },
  {
    id: 'marm_salmao_omega',
    name: 'Marmita Salmão Ômega-3 + Batata-Doce',
    category: 'Almoço / Jantar',
    stock: 2,
    notes: 'Rica em Vit D + Ômega-3 (anti-DOMS e visão ARMS2). Sem azeite extra.',
    items: [
      { foodId: 'salmao', qty: 150 },
      { foodId: 'batata_doce', qty: 150 },
      { foodId: 'brocolis_legumes', qty: 140 }
    ]
  }
];
