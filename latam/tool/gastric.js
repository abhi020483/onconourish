/* ===== OncoNourish LATAM — Gastric cancer module =====
 *   - NRS-2002 nutritional-risk screening (ONCO.nrs2002)
 *   - Machine-evaluable nutrition-route algorithm (oral / SNO / NE / NP / postpone surgery)
 *   - Phase-specific rule sets (pre-op, post-gastrectomy, systemic, advanced/palliative)
 * Rule sets are built at CALL time (ONCO.gastricRuleSets()) so text follows the active language.
 * Sources: ESPEN Practical Guideline — Clinical Nutrition in Cancer (2021); ESPEN Surgery (Update 2025);
 * ESMO Gastric Cancer guideline (supportive care). Supportive care only.
 * Food examples are LATAM home-cooking illustrations pending dietitian validation.
 */
window.ONCO = window.ONCO || {};

(function () {
  const T = (es, pt) => ONCO.T(es, pt);
  const fmt = (n, d) => ONCO.fmt(n, d);

  const INTAKE_BY_APPETITE = { good: 85, reduced: 60, poor: 35 };
  ONCO.estimateIntakePct = function (p) {
    if (typeof p.oralIntakePct === "number" && p.oralIntakePct >= 0) return p.oralIntakePct;
    return INTAKE_BY_APPETITE[p.appetite] != null ? INTAKE_BY_APPETITE[p.appetite] : 70;
  };

  function diseaseScore(phase) {
    return ({
      preop: { score: 1, text: T("Oncología (enfermedad crónica)", "Oncologia (doença crônica)") },
      postop: { score: 2, text: T("Cirugía abdominal mayor (gastrectomía)", "Cirurgia abdominal de grande porte (gastrectomia)") },
      systemic: { score: 1, text: T("Oncología en terapia sistémica", "Oncologia em terapia sistêmica") },
      advanced: { score: 1, text: T("Oncología avanzada (paliativa)", "Oncologia avançada (paliativa)") }
    })[phase] || null;
  }

  /* ---------- NRS-2002 ---------- */
  ONCO.nrs2002 = function (p, calc) {
    const bmi = calc.bmi, loss = calc.percent_weight_loss, intake = ONCO.estimateIntakePct(p);
    let nutr = 0, nutrText = T("Estado nutricional normal", "Estado nutricional normal");
    if (bmi < 18.5 || (loss !== null && loss > 15) || intake < 25) {
      nutr = 3; nutrText = T(`Grave — IMC <${fmt(18.5, 1)}, pérdida >15 % o ingesta <25 % de las necesidades`, `Grave — IMC <${fmt(18.5, 1)}, perda >15% ou ingestão <25% das necessidades`);
    } else if ((loss !== null && loss > 10) || bmi < 20.5 || intake < 50) {
      nutr = 2; nutrText = T("Moderado — pérdida >10 %, IMC bajo o ingesta <50 % de las necesidades", "Moderado — perda >10%, IMC baixo ou ingestão <50% das necessidades");
    } else if ((loss !== null && loss > 5) || intake < 75) {
      nutr = 1; nutrText = T("Leve — pérdida >5 % o ingesta <75 % de las necesidades", "Leve — perda >5% ou ingestão <75% das necessidades");
    }
    const phase = p.gastricPhase || "preop";
    const dz = diseaseScore(phase) || diseaseScore("preop");
    const age = (+p.age >= 70) ? 1 : 0;
    const total = nutr + dz.score + age;
    return {
      nutr, nutrText, disease: dz.score, diseaseText: dz.text,
      age, ageText: age ? T("Edad ≥70 (+1)", "Idade ≥70 (+1)") : T("Edad <70 (0)", "Idade <70 (0)"),
      total, atRisk: total >= 3, intakePct: intake,
      summary: T(`NRS-2002 = ${total} (nutrición ${nutr} + enfermedad ${dz.score} + edad ${age})`, `NRS-2002 = ${total} (nutrição ${nutr} + doença ${dz.score} + idade ${age})`)
    };
  };

  /* ---------- Route-algorithm rule sets (editable; built per call) ---------- */
  ONCO.gastricRuleSets = function () {
    const TARGETS = { energy_kcal_per_kg: [25, 30], protein_g_per_kg: [1.2, 1.5] };
    const PR = `${fmt(1.2, 1)}–${fmt(1.5, 1)}`;
    return {
      preop: {
        id: "GC_PREOP_ESPEN_2021",
        label: T("Preoperatorio (resecable)", "Pré-operatório (ressecável)"),
        sources: ["ESPEN Cancer 2021", "ESPEN Surgery 2025"],
        targets: TARGETS,
        steps: [
          { priority: 0, route: T("Consejería dietética", "Aconselhamento dietético"),
            condition: T("NRS-2002 < 3 y sin pérdida de peso clínicamente relevante", "NRS-2002 < 3 e sem perda de peso clinicamente relevante"),
            recommendation: T("Sin demora formal por nutrición. Consejería centrada en proteína y energía adecuadas.", "Sem atraso formal por nutrição. Aconselhamento focado em proteína e energia adequadas."),
            test: (c) => c.nrs < 3 && !(c.pctLoss !== null && c.pctLoss > 5) },
          { priority: 1, route: T("Oral + SNO (5–7 días)", "Oral + SNO (5–7 dias)"),
            condition: T("NRS-2002 ≥ 3 (y < 6)", "NRS-2002 ≥ 3 (e < 6)"),
            recommendation: T(`Iniciar ya soporte oral intensivo: dieta hiperproteica e hipercalórica más suplementos nutricionales orales (SNO), meta 25–30 kcal/kg/día y ${PR} g proteína/kg/día durante ≥5–7 días antes de la cirugía.`, `Iniciar já suporte oral intensivo: dieta hiperproteica e hipercalórica mais suplementos nutricionais orais (SNO), meta 25–30 kcal/kg/dia e ${PR} g proteína/kg/dia por ≥5–7 dias antes da cirurgia.`),
            test: (c) => c.nrs >= 3 && c.nrs < 6 },
          { priority: 2, route: T("Enteral + inmunonutrición", "Enteral + imunonutrição"),
            condition: T("NRS-2002 ≥ 3 e ingesta oral < 60 % de la meta pese a SNO", "NRS-2002 ≥ 3 e ingestão oral < 60% da meta apesar de SNO"),
            recommendation: T("Escalar a nutrición enteral (sonda nasoyeyunal o yeyunostomía) con fórmula de inmunonutrición (arginina, omega-3, nucleótidos) 5–7 días antes de la cirugía.", "Escalonar para nutrição enteral (sonda nasojejunal ou jejunostomia) com fórmula de imunonutrição (arginina, ômega-3, nucleotídeos) 5–7 dias antes da cirurgia."),
            test: (c) => c.nrs >= 3 && c.intakePct < 60 },
          { priority: 3, route: T("Posponer cirugía 7–10 días", "Adiar cirurgia 7–10 dias"),
            condition: T(`NRS-2002 ≥ 6 O desnutrición grave (pérdida >10–15 % en 6 meses, o IMC <${fmt(18.5, 1)}) y cirugía electiva`, `NRS-2002 ≥ 6 OU desnutrição grave (perda >10–15% em 6 meses, ou IMC <${fmt(18.5, 1)}) e cirurgia eletiva`),
            recommendation: T("Recomendar posponer la gastrectomía electiva 7–10 días para soporte nutricional intensivo (oral/enteral; parenteral si la enteral no es viable) hasta cubrir ≥60–70 % de las metas.", "Recomendar adiar a gastrectomia eletiva por 7–10 dias para suporte nutricional intensivo (oral/enteral; parenteral se a enteral não for viável) até atingir ≥60–70% das metas."),
            test: (c) => (c.nrs >= 6 || (c.pctLoss !== null && c.pctLoss > 10) || c.bmi < 18.5) && c.elective },
          { priority: 4, route: T("Yeyunostomía / sonda NY", "Jejunostomia / sonda NJ"),
            condition: T("Obstrucción gastroduodenal que impide la vía oral/enteral, con intestino distal funcional", "Obstrução gastroduodenal que impede a via oral/enteral, com intestino distal funcional"),
            recommendation: T("Colocar yeyunostomía de alimentación o sonda nasoyeyunal preoperatoria para nutrición enteral completa; parenteral solo si la vía enteral es imposible.", "Colocar jejunostomia de alimentação ou sonda nasojejunal pré-operatória para nutrição enteral completa; parenteral só se a via enteral for impossível."),
            test: (c) => c.obstruction }
        ],
        diet_pattern: {
          meals_per_day: 5,
          notes: [
            T("Comidas hiperproteicas, hipercalóricas y de poco volumen — la saciedad precoz es frecuente.", "Refeições hiperproteicas, hipercalóricas e de pouco volume — a saciedade precoce é frequente."),
            T("Tomar los SNO entre comidas para que no desplacen la comida principal.", "Tomar os SNO entre as refeições para não substituírem a refeição principal."),
            T("Priorizar alimentos naturales o mínimamente procesados, como recomiendan las guías alimentarias nacionales.", "Priorizar alimentos in natura ou minimamente processados, como recomendam os guias alimentares nacionais.")
          ],
          food_examples: [
            { situation: T("Vegetariano alto en proteína (poco volumen)", "Vegetariano rico em proteína (pouco volume)"), items: [T("Crema de lentejas con arroz blando y un chorrito de aceite", "Creme de lentilha com arroz macio e um fio de azeite"), T("Quinua cremosa con queso fresco", "Quinoa cremosa com queijo fresco"), T("Huevo revuelto suave con puré de papa", "Ovo mexido macio com purê de batata")] },
            { situation: T("Opciones con carne o pescado", "Opções com carne ou peixe"), items: [T("Pollo desmenuzado con puré de calabaza", "Frango desfiado com purê de abóbora"), T("Pescado sudado blando con arroz", "Peixe ensopado macio com arroz"), T("Caldo espeso de pollo con verduras en puré", "Caldo espesso de frango com legumes em purê")] },
            { situation: T("Colaciones tipo SNO", "Lanches tipo SNO"), items: [T("Licuado de leche con avena molida (sin azúcar si hay diabetes)", "Vitamina de leite com aveia moída (sem açúcar se houver diabetes)"), T("Yogur natural con maní molido (si se tolera)", "Iogurte natural com amendoim moído (se tolerado)"), T("Atole / mingau de leche con leche en polvo añadida", "Mingau de leite com leite em pó adicionado")] }
          ]
        },
        monitoring: {
          labs: [T("Peso y % de cambio en 1–6 meses", "Peso e % de variação em 1–6 meses"), T("Albúmina / prealbúmina (solo de apoyo)", "Albumina / pré-albumina (apenas de apoio)"), T("Proteína C reactiva", "Proteína C reativa"), T("Panel metabólico básico", "Painel metabólico básico")],
          clinical: [T("Puntaje NRS-2002", "Escore NRS-2002"), T(`Ingesta oral diaria vs. meta (25–30 kcal/kg y ${PR} g/kg)`, `Ingestão oral diária vs. meta (25–30 kcal/kg e ${PR} g/kg)`), T("Saciedad precoz, náuseas, vómitos, signos de obstrucción", "Saciedade precoce, náusea, vômitos, sinais de obstrução")]
        }
      },

      postop: {
        id: "GC_POSTOP_ESPEN_2025",
        label: T("Post-gastrectomía (temprano)", "Pós-gastrectomia (precoce)"),
        sources: ["ESPEN Surgery 2025", "ESPEN Cancer 2021"],
        targets: TARGETS,
        steps: [
          { priority: 0, route: T("Vía oral temprana (ERAS)", "Via oral precoce (ERAS)"),
            condition: T("POP día 1–2, sin fuga anastomótica / contraindicación", "PO dia 1–2, sem fístula anastomótica / contraindicação"),
            recommendation: T("Iniciar vía oral temprana (líquidos claros que avanzan a dieta líquida/blanda) según ERAS; evitar ayunos prolongados.", "Iniciar via oral precoce (líquidos claros avançando para dieta líquida/pastosa) conforme ERAS; evitar jejum prolongado."),
            test: (c) => c.daysPostOp <= 2 && !c.complication },
          { priority: 1, route: T("Continuar oral ± SNO", "Continuar oral ± SNO"),
            condition: T("Al POP día 5–6 la ingesta oral cubre ≥60 % de las metas", "No PO dia 5–6 a ingestão oral cobre ≥60% das metas"),
            recommendation: T("Continuar la progresión oral gradual. NE/NP de rutina no necesarias; agregar SNO si la ingesta fluctúa.", "Continuar a progressão oral gradual. NE/NP de rotina não necessárias; adicionar SNO se a ingestão oscilar."),
            test: (c) => c.daysPostOp >= 5 && c.intakePct >= 60 && !c.complication },
          { priority: 2, route: T("Enteral (NY / yeyunostomía) → NP si es necesario", "Enteral (NJ / jejunostomia) → NP se necessário"),
            condition: T("Al POP día 6 ingesta oral <60 % de las metas, o complicaciones que limitan la ingesta", "No PO dia 6 ingestão oral <60% das metas, ou complicações que limitam a ingestão"),
            recommendation: T("Iniciar nutrición enteral (nasoyeyunal o yeyunostomía). Si no es posible o está contraindicada, iniciar parenteral hasta cubrir ≥60–100 % de las metas.", "Iniciar nutrição enteral (nasojejunal ou jejunostomia). Se não for possível ou houver contraindicação, iniciar parenteral até cobrir ≥60–100% das metas."),
            test: (c) => (c.daysPostOp >= 6 && c.intakePct < 60) || c.complication },
          { priority: 3, route: T("Nutrición parenteral", "Nutrição parenteral"),
            condition: T("Complicación grave (fuga anastomótica, íleo) con ayuno previsto >7 días", "Complicação grave (fístula anastomótica, íleo) com jejum previsto >7 dias"),
            recommendation: T("Usar nutrición parenteral; añadir NE/oral complementaria en cuanto sea posible y reevaluar a diario.", "Usar nutrição parenteral; adicionar NE/oral complementar assim que possível e reavaliar diariamente."),
            test: (c) => c.complication && c.daysPostOp >= 1 }
        ],
        diet_pattern: {
          meals_per_day: 6,
          notes: [
            T("Comidas pequeñas, frecuentes y de poco volumen (6–8/día) para la saciedad precoz y el dumping.", "Refeições pequenas, frequentes e de pouco volume (6–8/dia) para saciedade precoce e dumping."),
            T("Al inicio, alimentos blandos, bajos en fibra y en azúcares simples; aumentar la fibra según tolerancia.", "No início, alimentos macios, pobres em fibra e em açúcares simples; aumentar a fibra conforme tolerância."),
            T("Combinar carbohidrato complejo con proteína y algo de grasa para frenar el vaciamiento y la hipoglucemia reactiva.", "Combinar carboidrato complexo com proteína e um pouco de gordura para retardar o esvaziamento e a hipoglicemia reativa."),
            T("Separar líquidos de sólidos (beber ~30 min antes/después) para aliviar el dumping.", "Separar líquidos de sólidos (beber ~30 min antes/depois) para aliviar o dumping.")
          ],
          food_examples: [
            { situation: T("Días 3–7: dieta blanda (si se tolera)", "Dias 3–7: dieta pastosa (se tolerada)"), items: [T("Caldo de pollo colado y crema de arroz con un chorrito de aceite", "Caldo de frango coado e creme de arroz com um fio de azeite"), T("Puré de papa o calabaza con pollo muy desmenuzado", "Purê de batata ou abóbora com frango bem desfiado"), T("Natilla / mingau de leche sin azúcar añadida", "Mingau de leite sem açúcar adicionado")] },
            { situation: T("Semanas 2–4 (textura en progresión)", "Semanas 2–4 (textura em progressão)"), items: [T("Arroz blando con crema de lentejas o frijol colado", "Arroz macio com creme de lentilha ou feijão batido"), T("Canja / sopa de pollo con arroz", "Canja de galinha"), T("Huevo pochado con puré de calabaza", "Ovo pochê com purê de abóbora"), T("Pescado blando al vapor en porciones pequeñas", "Peixe macio no vapor em porções pequenas")] },
            { situation: T("Manejo del dumping / diarrea", "Manejo do dumping / diarreia"), items: [T("Evitar jugos, refrescos y postres muy azucarados", "Evitar sucos, refrigerantes e sobremesas muito açucaradas"), T("Preferir fruta entera en porción pequeña (plátano, papaya) en lugar de jugos", "Preferir fruta inteira em porção pequena (banana, mamão) em vez de sucos"), T("Usar lácteos deslactosados o yogur si la leche da síntomas", "Usar laticínios sem lactose ou iogurte se o leite causar sintomas")] }
          ]
        },
        monitoring: {
          labs: [T("Tendencia de peso semanal", "Tendência de peso semanal"), T("Hemograma completo", "Hemograma completo"), T("Albúmina / prealbúmina (de apoyo)", "Albumina / pré-albumina (de apoio)"), T("Perfil de hierro y vitamina B12 (sobre todo tras gastrectomía total)", "Perfil de ferro e vitamina B12 (sobretudo após gastrectomia total)")],
          clinical: [T("Ingesta oral/NE/NP diaria vs. metas", "Ingestão oral/NE/NP diária vs. metas"), T("Frecuencia y consistencia de deposiciones", "Frequência e consistência das evacuações"), T("Saciedad precoz, náuseas, vómitos, dumping (palpitaciones/sudoración tras comer)", "Saciedade precoce, náusea, vômitos, dumping (palpitações/sudorese após comer)"), T("Signos de déficit de micronutrientes (anemia, neuropatía, glositis)", "Sinais de deficiência de micronutrientes (anemia, neuropatia, glossite)")]
        }
      },

      systemic: {
        id: "GC_SYSTEMIC_ESPEN_ESMO",
        label: T("Terapia sistémica", "Terapia sistêmica"),
        sources: ["ESPEN Cancer 2021", "ESMO Gastric"],
        targets: TARGETS,
        steps: [
          { priority: 0, route: T("Consejería + seguimiento", "Aconselhamento + acompanhamento"),
            condition: T("NRS-2002 < 3 e ingesta estable", "NRS-2002 < 3 e ingestão estável"),
            recommendation: T("Consejería dietética; reforzar proteína en cada comida; retamizar en cada ciclo.", "Aconselhamento dietético; reforçar proteína em cada refeição; rastrear novamente a cada ciclo."),
            test: (c) => c.nrs < 3 },
          { priority: 1, route: T("Oral + SNO", "Oral + SNO"),
            condition: T("NRS-2002 ≥ 3 o ingesta <75 % de las necesidades", "NRS-2002 ≥ 3 ou ingestão <75% das necessidades"),
            recommendation: T(`Añadir SNO entre comidas; tratar síntomas (náuseas, mucositis, gusto) de forma proactiva; meta 25–30 kcal/kg y ${PR} g/kg de proteína.`, `Adicionar SNO entre refeições; tratar sintomas (náusea, mucosite, paladar) de forma proativa; meta 25–30 kcal/kg e ${PR} g/kg de proteína.`),
            test: (c) => c.nrs >= 3 || c.intakePct < 75 },
          { priority: 2, route: T("Nutrición enteral", "Nutrição enteral"),
            condition: T("Ingesta oral inadecuada (<60 %) por >1–2 semanas pese a SNO", "Ingestão oral inadequada (<60%) por >1–2 semanas apesar de SNO"),
            recommendation: T("Considerar nutrición enteral (sonda NY) si el intestino es funcional y la ingesta oral sigue <60 %.", "Considerar nutrição enteral (sonda NJ) se o intestino for funcional e a ingestão oral seguir <60%."),
            test: (c) => c.intakePct < 60 }
        ],
        diet_pattern: {
          meals_per_day: 5,
          notes: [T("Comidas pequeñas, frecuentes y proteicas; fortificar con aceite, leche en polvo o maní si hay poco apetito.", "Refeições pequenas, frequentes e proteicas; fortificar com azeite, leite em pó ou amendoim se houver pouco apetite."), T("Manejar efectos adversos con texturas y sabores específicos según el síntoma.", "Manejar efeitos adversos com texturas e sabores específicos conforme o sintoma.")],
          food_examples: [
            { situation: T("Comidas con énfasis en proteína", "Refeições com ênfase em proteína"), items: [T("Arroz con frijoles y huevo", "Arroz com feijão e ovo"), T("Sopa de quinua con pollo", "Sopa de quinoa com frango"), T("Polenta blanda con queso y salsa suave", "Polenta macia com queijo e molho suave")] },
            { situation: T("Colaciones / SNO", "Lanches / SNO"), items: [T("Licuado de plátano con leche", "Vitamina de banana com leite"), T("Yogur con fruta", "Iogurte com fruta"), T("Crema de lentejas", "Creme de lentilha")] }
          ]
        },
        monitoring: { labs: [T("Peso en cada ciclo", "Peso a cada ciclo"), T("Hemograma, panel metabólico básico", "Hemograma, painel metabólico básico")], clinical: [T("NRS-2002 en cada ciclo", "NRS-2002 a cada ciclo"), T("Ingesta vs. metas", "Ingestão vs. metas"), T("Síntomas activos (náuseas, mucositis, diarrea, gusto)", "Sintomas ativos (náusea, mucosite, diarreia, paladar)")] }
      },

      advanced: {
        id: "GC_ADVANCED_ESPEN_ESMO",
        label: T("Avanzado / paliativo", "Avançado / paliativo"),
        sources: ["ESPEN Cancer 2021", "ESMO Gastric"],
        targets: { energy_kcal_per_kg: [25, 30], protein_g_per_kg: [1.0, 1.5] },
        steps: [
          { priority: 0, route: T("Vía oral centrada en el confort", "Via oral centrada no conforto"),
            condition: T("Estado funcional razonable, ingesta oral posible", "Estado funcional razoável, ingestão oral possível"),
            recommendation: T("Priorizar confort y disfrute de la comida. Favoritos pequeños, frecuentes y densos; relajar restricciones; manejar síntomas activamente. Las metas son orientativas, no obligatorias.", "Priorizar conforto e prazer com a comida. Preferidos pequenos, frequentes e densos; flexibilizar restrições; manejar sintomas ativamente. As metas são orientativas, não obrigatórias."),
            test: (c) => c.intakePct >= 40 },
          { priority: 1, route: T("Oral + SNO / considerar NE", "Oral + SNO / considerar NE"),
            condition: T("Ingesta en descenso, el paciente desea soporte nutricional activo", "Ingestão em queda, o paciente deseja suporte nutricional ativo"),
            recommendation: T("Ofrecer SNO; conversar objetivos de cuidado antes de cualquier nutrición enteral. Decisiones compartidas y basadas en valores.", "Oferecer SNO; conversar sobre objetivos de cuidado antes de qualquer nutrição enteral. Decisões compartilhadas e baseadas em valores."),
            test: (c) => c.intakePct < 40 },
          { priority: 2, route: T("Vía de obstrucción", "Via de obstrução"),
            condition: T("Obstrucción maligna del vaciamiento gástrico", "Obstrução maligna do esvaziamento gástrico"),
            recommendation: T("Manejar según objetivos de cuidado (stent / descompresión / NE distal / alimentación de confort); con nutricionista y cuidados paliativos.", "Manejar conforme objetivos de cuidado (stent / descompressão / NE distal / alimentação de conforto); com nutricionista e cuidados paliativos."),
            test: (c) => c.obstruction }
        ],
        diet_pattern: {
          meals_per_day: 6,
          notes: [T("Mandan el confort y las preferencias. Alimentos pequeños, blandos, densos y fáciles.", "Conforto e preferências em primeiro lugar. Alimentos pequenos, macios, densos e fáceis."), T("No forzar metas; minimizar restricciones innecesarias.", "Não forçar metas; minimizar restrições desnecessárias.")],
          food_examples: [
            { situation: T("Confort, densos en energía", "Conforto, densos em energia"), items: [T("Atole o mingau de leche (dulzor suave según tolerancia)", "Mingau de leite (doçura suave conforme tolerância)"), T("Puré de papa con aceite o mantequilla", "Purê de batata com azeite ou manteiga"), T("Plátano machacado con yogur", "Banana amassada com iogurte")] },
            { situation: T("Si cuesta tragar", "Se for difícil engolir"), items: [T("Cremas suaves de verduras o legumbres", "Cremes suaves de legumes ou leguminosas"), T("Licuados de yogur o leche", "Vitaminas de iogurte ou leite"), T("Canja / caldo espeso colado", "Canja / caldo espesso coado")] }
          ]
        },
        monitoring: { labs: [T("Solo según objetivos de cuidado", "Somente conforme objetivos de cuidado")], clinical: [T("Carga de síntomas, confort, ingesta tolerada", "Carga de sintomas, conforto, ingestão tolerada"), T("Hidratación y cuidado bucal", "Hidratação e cuidado bucal")] }
      }
    };
  };

  /* ---------- Assessment entry point ---------- */
  ONCO.gastricAssessment = function (p, calc) {
    if (p.cancerType !== "Gastric") return null;
    const phase = p.gastricPhase || "preop";
    const sets = ONCO.gastricRuleSets();
    const rs = sets[phase] || sets.preop;
    const nrs = ONCO.nrs2002(p, calc);
    const ctx = {
      nrs: nrs.total, intakePct: nrs.intakePct, pctLoss: calc.percent_weight_loss, bmi: calc.bmi,
      obstruction: !!p.obstruction, elective: p.elective !== false,
      daysPostOp: +p.daysPostOp || 0, complication: !!p.gastricComplication
    };
    const evaluated = rs.steps.map((s, i) => ({ ...s, idx: i, hit: !!s.test(ctx) }));
    const matched = evaluated.filter(s => s.hit);
    const primary = matched.length ? matched.reduce((a, b) => (b.priority > a.priority ? b : a)) : null;
    return { phase, ruleSet: rs, nrs, ctx, steps: evaluated, primary };
  };
})();
