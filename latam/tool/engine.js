/* ===== OncoNourish LATAM — calculation + suggestion engine (deterministic) =====
 * Same clinical maths as the India engine (ESPEN): 25/27/30 kcal/kg, protein 1.2/1.5 g/kg
 * (1.0 renal cap), 30 mL/kg fluids (+400 mL GI losses), adjusted weight when BMI > 30.
 * All user-visible strings resolve via ONCO.T / ONCO.L at CALL time (language switch safe).
 */
window.ONCO = window.ONCO || {};

(function () {
  const round = (n, step) => Math.round(n / step) * step;
  const has = (arr, v) => Array.isArray(arr) && arr.includes(v);
  const T = (es, pt) => ONCO.T(es, pt);
  const L = (o) => ONCO.L(o);
  const fmt = (n, d) => ONCO.fmt(n, d);

  function effectiveSymptoms(p) {
    const s = new Set(p.symptomList || []);
    if (p.cancerType === "Gastric") {
      if (p.gastricPhase !== "advanced") s.add("early_satiety");
      if (p.gastricPhase === "postop") s.add("dumping");
    }
    return s;
  }
  ONCO.effectiveSymptoms = effectiveSymptoms;

  /* ---------- Calculation tool ---------- */
  ONCO.calc = function (p) {
    const weight = +p.currentWeight, height = +p.height, age = +p.age || 0;
    const hM = height / 100;
    const bmi = weight / (hM * hM);

    const ideal = 22.5 * hM * hM;
    const usingAdj = bmi > 30;
    const calcW = usingAdj ? ideal + 0.25 * (weight - ideal) : weight;

    let pctLoss = null;
    const usual = +p.usualWeight;
    if (!p.usualUnknown && usual > 0 && usual >= weight) pctLoss = ((usual - weight) / usual) * 100;
    const lowBmi = bmi < 18.5 || (age >= 70 && bmi < 20);
    const weightLosing = (pctLoss !== null && pctLoss > 5) || lowBmi;
    const reducedIntake = p.appetite === "poor";
    const atRisk = weightLosing || reducedIntake;

    const actObj = ONCO.options.activity.find(a => a.id === p.activity) || ONCO.options.activity[1];
    const energyFactor = actObj.factor;
    const energy = round(calcW * energyFactor, 10);

    const renal = has(p.comorbidities, "renal");
    let proteinFactor = weightLosing ? 1.5 : 1.2;
    let proteinNote = weightLosing
      ? `${fmt(1.5, 1)} g/kg ` + T("(pérdida de peso / riesgo de caquexia)", "(perda de peso / risco de caquexia)")
      : `${fmt(1.2, 1)} g/kg ` + T("(basal)", "(basal)");
    if (renal) { proteinFactor = 1.0; proteinNote = `${fmt(1.0, 1)} g/kg — ` + T("tope renal (prevalece el valor más conservador)", "limite renal (prevalece o valor mais conservador)"); }
    const protein = Math.round(calcW * proteinFactor);

    let fluid = weight * 30;
    const fluidBoost = has(p.symptomList, "vomiting") || has(p.symptomList, "diarrhoea");
    if (fluidBoost) fluid += 400;
    const fluidCap = has(p.comorbidities, "cardiac") || renal;
    const fluidMl = round(fluid, 50);

    const flags = [];
    if (pctLoss !== null && pctLoss > 5) flags.push({ id: "weight_loss_>5%", label: T("Pérdida de peso > 5 %", "Perda de peso > 5%"), reason: T(`${fmt(pctLoss, 1)} % de pérdida vs. peso habitual — riesgo nutricional.`, `${fmt(pctLoss, 1)}% de perda vs. peso habitual — risco nutricional.`) });
    if (lowBmi) flags.push({ id: "low_bmi", label: T("IMC bajo", "IMC baixo"), reason: T(`IMC ${fmt(bmi, 1)} por debajo del umbral saludable para la edad.`, `IMC ${fmt(bmi, 1)} abaixo do limite saudável para a idade.`) });
    if (reducedIntake) flags.push({ id: "reduced_intake", label: T("Ingesta reducida", "Ingestão reduzida"), reason: T("Apetito escaso — tamizar desnutrición.", "Apetite fraco — rastrear desnutrição.") });
    if (renal) flags.push({ id: "renal_protein_cap_review", label: T("Confirmar tope proteico renal", "Confirmar limite proteico renal"), reason: T(`Proteína limitada a ${fmt(1.0, 1)} g/kg; restringir K⁺/PO₄. El clínico confirma si hay diálisis.`, `Proteína limitada a ${fmt(1.0, 1)} g/kg; restringir K⁺/PO₄. O clínico confirma se há diálise.`) });
    if (fluidCap) flags.push({ id: "fluid_cap_review", label: T("Confirmar límite de líquidos", "Confirmar limite de líquidos"), reason: T("Puede aplicar restricción cardíaca / renal — el clínico confirma el máximo.", "Pode haver restrição cardíaca / renal — o clínico confirma o máximo.") });
    if (has(p.comorbidities, "diabetes")) flags.push({ id: "diabetes_lowgi", label: T("Control glucémico", "Controle glicêmico"), reason: T("Preferir carbohidratos de bajo IG repartidos en el día.", "Preferir carboidratos de baixo IG distribuídos ao longo do dia.") });
    if (has(p.comorbidities, "hepatic")) flags.push({ id: "hepatic_manual_review", label: T("Revisión hepática", "Revisão hepática"), reason: T("Ajustar proteína con cautela — el clínico fija el máximo.", "Ajustar proteína com cautela — o clínico define o máximo.") });
    if (usingAdj) flags.push({ id: "adjusted_body_weight", label: T("Peso ajustado utilizado", "Peso ajustado utilizado"), reason: T(`IMC ${fmt(bmi, 1)} > 30 — energía y proteína con peso ajustado para evitar sobrealimentación.`, `IMC ${fmt(bmi, 1)} > 30 — energia e proteína com peso ajustado para evitar hiperalimentação.`) });
    if (p.usualUnknown || usual <= 0) flags.push({ id: "usual_weight_missing", label: T("Peso habitual no informado", "Peso habitual não informado"), reason: T("Se omitió el tamizaje de pérdida de peso — confirmar historia con el paciente.", "Rastreio de perda de peso omitido — confirmar histórico com o paciente.") });

    return {
      bmi: +bmi.toFixed(1),
      nutritional_risk: atRisk ? "AT_RISK" : "STABLE",
      percent_weight_loss: pctLoss === null ? null : +pctLoss.toFixed(1),
      calc_weight: +calcW.toFixed(1),
      targets: { energy_kcal_per_day: energy, protein_g_per_day: protein, fluid_ml_per_day: fluidMl },
      flags, fluidBoost, fluidCap,
      rationale: {
        energy: `${energyFactor} kcal/kg × ${calcW.toFixed(0)} kg (${L(actObj.label).toLowerCase()})`,
        protein: proteinNote,
        fluid: `30 mL/kg × ${fmt(weight, 0)} kg${fluidBoost ? T(" + 400 mL (pérdidas GI)", " + 400 mL (perdas GI)") : ""}${fluidCap ? T(" — con límite del clínico", " — com limite do clínico") : ""}`
      }
    };
  };

  /* ---------- Suggestion engine ---------- */
  function excludedSet(p) {
    const ex = new Set();
    if (p.lactose) ex.add("lactose");
    if (p.gluten) ex.add("gluten");
    (p.intolerances || []).forEach(i => ex.add(String(i).toLowerCase()));
    return ex;
  }
  ONCO.excludedSet = excludedSet;

  // adapt a dish to constraints; returns null if it must be excluded
  function adaptDish(d, ex, symptoms, diabetes, renal) {
    const contains = d.contains || [];
    const needGF = ex.has("gluten") && contains.includes("gluten");
    const needLF = ex.has("lactose") && contains.includes("lactose");
    let nameObj = d.name, sub = [];
    let remaining = contains.slice();
    if (needGF && needLF) {
      if (!d.gflf_alt) return null;
      nameObj = d.gflf_alt; sub.push("gf", "lf");
    } else if (needGF) {
      if (!d.gf_alt) return null;
      nameObj = d.gf_alt; sub.push("gf");
    } else if (needLF) {
      if (!d.lf_alt) return null;
      nameObj = d.lf_alt; sub.push("lf");
    }
    if (sub.includes("gf")) remaining = remaining.filter(x => x !== "gluten");
    if (sub.includes("lf")) remaining = remaining.filter(x => x !== "lactose");
    for (const tag of ["nuts", "soy", "egg", "fish", "shellfish"]) {
      if (ex.has(tag) && remaining.includes(tag)) return null;
    }
    if ((symptoms.has("mucositis") || symptoms.has("dysphagia")) && !d.soft) return null;
    if (symptoms.has("diarrhoea") && d.fibre && !d.lowFibre) return null;
    if (symptoms.has("dumping") && d.sweet) return null;
    if (diabetes && d.sweet) return null;                       // glycaemic control: no sweet dishes
    if (renal && d.potassium) return null;                      // renal: limit potassium-rich items
    if (symptoms.has("dumping") && d.fibre && !d.lowFibre) return null;
    const subLabel = sub.length ? sub.map(s => s === "gf" ? T("sin gluten", "sem glúten") : T("sin lactosa", "sem lactose")).join(" · ") : null;
    return { id: d.id, name: L(nameObj), sub: subLabel, kcal: d.kcal, protein: d.protein, desc: L(d.desc), tags: dishTags(d, diabetes), contains: remaining };
  }
  ONCO.adaptDish = adaptDish;

  function dishTags(d, diabetes) {
    const t = [];
    if (d.highProtein) t.push(T("alto en proteína", "rico em proteína"));
    if (d.soft) t.push(T("textura blanda", "textura macia"));
    if (d.bland) t.push(T("sabor suave", "sabor suave"));
    if (d.lowFibre) t.push(T("baja en fibra", "pobre em fibras"));
    if (diabetes && d.lowGI) t.push(T("IG bajo", "baixo IG"));
    return t;
  }

  function scoreDish(d, symptoms, diabetes, atRisk, gastric) {
    let s = 0;
    if (atRisk && d.highProtein) s += 3;
    if (symptoms.has("nausea") && (d.bland || d.lowOdour)) s += 3;
    if (symptoms.has("appetite") && d.kcal >= 380) s += 2;
    if (symptoms.has("constipation") && d.fibre) s += 2;
    if (symptoms.has("diarrhoea") && d.lowFibre) s += 2;
    if (diabetes && d.lowGI) s += 2;
    if (gastric && d.gastric) s += 4;
    if (symptoms.has("early_satiety") && d.highProtein && (d.soft || d.lowFibre)) s += 3;
    if (symptoms.has("dumping") && (d.lowGI || d.lowFibre)) s += 2;
    return s;
  }

  function pickFor(slot, p, calc, ex, symptoms, dayIndex, used) {
    const diabetes = has(p.comorbidities, "diabetes");
    const renal = has(p.comorbidities, "renal");
    const dietMax = ONCO.dietRank[p.dietType] ?? 3;
    let pool = ONCO.dishes.filter(d => d.slot === slot && d.diet <= dietMax);
    const regional = pool.filter(d => (d.region || []).includes(p.cuisine));
    if (regional.length >= 2) pool = regional;
    let adapted = pool.map(d => ({ d, a: adaptDish(d, ex, symptoms, diabetes, renal) })).filter(x => x.a);
    if (adapted.length < 2 && pool === regional) {
      const wide = ONCO.dishes.filter(d => d.slot === slot && d.diet <= dietMax);
      adapted = wide.map(d => ({ d, a: adaptDish(d, ex, symptoms, diabetes, renal) })).filter(x => x.a);
    }
    if (!adapted.length) return null;
    const gastric = p.cancerType === "Gastric";
    // gastric (non-palliative): keep to soft / gastric-friendly dishes whenever ≥2 exist
    if (gastric && p.gastricPhase !== "advanced") {
      const gentle = adapted.filter(x => x.d.gastric || x.d.soft);
      if (gentle.length >= 2) adapted = gentle;
    }
    const at = calc.nutritional_risk === "AT_RISK";
    adapted.sort((x, y) => scoreDish(y.d, symptoms, diabetes, at, gastric) - scoreDish(x.d, symptoms, diabetes, at, gastric) || y.a.protein - x.a.protein);
    const fresh = adapted.filter(x => !used.has(x.a.id));
    const list = fresh.length ? fresh : adapted;
    return list[dayIndex % list.length].a;
  }

  ONCO.generateDay = function (p, calc, dayIndex) {
    const ex = excludedSet(p);
    const symptoms = effectiveSymptoms(p);
    const used = new Set();
    const gastricFreq = p.cancerType === "Gastric" && p.gastricPhase !== "advanced";
    const smallFreq = p.mealsPerDay === "Small & frequent" || p.appetite === "poor" || gastricFreq;
    const slots = smallFreq
      ? [["07:30", "breakfast"], ["10:30", "snack"], ["13:00", "lunch"], ["16:30", "snack"], ["20:00", "dinner"]]
      : [["08:00", "breakfast"], ["13:30", "lunch"], ["17:00", "snack"], ["20:30", "dinner"]];

    const meals = [];
    slots.forEach(([time, slot], i) => {
      const dish = pickFor(slot, p, calc, ex, symptoms, dayIndex + i, used);
      if (dish) { used.add(dish.id); meals.push({ time, slot, ...dish }); }
    });

    let totalK = meals.reduce((s, m) => s + m.kcal, 0);
    let totalP = meals.reduce((s, m) => s + m.protein, 0);
    const target = calc.targets.energy_kcal_per_day;
    const pTarget = calc.targets.protein_g_per_day;
    const dietMax = ONCO.dietRank[p.dietType] ?? 3;
    const avail = ONCO.fortifiers
      .filter(f => f.diet === undefined || f.diet <= dietMax)
      .filter(f => !(f.starch && has(p.comorbidities, "diabetes")))
      .filter(f => !(f.renalLimit && has(p.comorbidities, "renal")))
      .map(f => {
        if (ex.has("lactose") && (f.contains || []).includes("lactose") && f.sub)
          return { ...f, name: f.sub, contains: f.contains.filter(x => x !== "lactose") };
        return { ...f };
      })
      .filter(f => !(f.contains || []).some(x => ex.has(x)));
    let guard = 0;
    const uses = new Map();                                   // each add-on at most twice a day (variety)
    while (meals.length && guard < 9 && (totalK < target * 0.92 || totalP < pTarget * 0.9)) {
      const needP = totalP < pTarget * 0.9;
      const fresh = avail.filter(f => (uses.get(f) || 0) < 2);
      // protein gap → most protein-dense add-on; energy-only gap → energy add-ons (not protein supplements)
      let pool = needP ? fresh.filter(f => f.proteinRich) : fresh.filter(f => !f.proteinRich);
      if (!pool.length) pool = fresh;
      if (!pool.length) pool = avail;
      if (!pool.length) break;
      const f = needP ? pool.reduce((a, b) => (b.protein > a.protein ? b : a)) : pool.reduce((a, b) => (b.kcal > a.kcal ? b : a));
      const main = meals.reduce((a, b) => ((b.fortify || []).length < (a.fortify || []).length ? b : a), meals[0]);
      uses.set(f, (uses.get(f) || 0) + 1);
      main.fortify = main.fortify || [];
      main.fortify.push(L(f.name));
      main.fortifyContains = (main.fortifyContains || []).concat(f.contains || []);
      main.kcal += f.kcal; main.protein += f.protein;
      totalK += f.kcal; totalP += f.protein; guard++;
    }
    return {
      meals,
      totalK: Math.round(totalK),
      totalP: Math.round(totalP),
      energyHit: Math.abs(totalK - target) <= target * 0.12,
      proteinHit: totalP >= pTarget * 0.88
    };
  };

  ONCO.suggest = function (p, calc) {
    const ex = excludedSet(p);
    const symptoms = effectiveSymptoms(p);
    const atRisk = calc.nutritional_risk === "AT_RISK";
    const gastric = p.cancerType === "Gastric";
    const appliedRules = [];

    const favour = ONCO.favourBase.map(n => ({ name: L(n), why: T("Base de la nutrición de soporte", "Base da nutrição de suporte") }));
    if (atRisk) {
      appliedRules.push({ id: "protein_priority", note: T("Meta proteica elevada — proteger la masa muscular", "Meta proteica elevada — proteger a massa muscular") });
      const dietMax = ONCO.dietRank[p.dietType] ?? 3;
      atRiskFoods(ex, dietMax).forEach(f => favour.unshift(f));
    }
    if (has(p.comorbidities, "diabetes")) {
      appliedRules.push({ id: "diabetes_lowgi", note: T("Carbohidratos de bajo IG, repartidos en el día", "Carboidratos de baixo IG, distribuídos ao longo do dia") });
      favour.push({ name: T("Legumbres enteras y quinua", "Leguminosas inteiras e quinoa"), why: T("IG bajo · glucosa más estable", "Baixo IG · glicemia mais estável") });
    }

    const avoid = ONCO.avoidBase.map(n => ({ name: L(n), why: T("Precaución general de cuidado de soporte", "Precaução geral de cuidado de suporte") }));
    if (p.lactose) { appliedRules.push({ id: "lactose_intolerant", note: T("Lácteos con lactosa excluidos; se usan versiones deslactosadas", "Laticínios com lactose excluídos; usadas versões sem lactose") }); avoid.push({ name: T("Leche, quesos frescos y yogur con lactosa", "Leite, queijos frescos e iogurte com lactose"), why: T("Lactosa — usar versiones deslactosadas", "Lactose — usar versões sem lactose") }); }
    if (p.gluten) { appliedRules.push({ id: "gluten_intolerant", note: T("Trigo excluido; se usan maíz, arroz, quinua o mandioca", "Trigo excluído; usados milho, arroz, quinoa ou mandioca") }); avoid.push({ name: T("Pan, galletas, fideos y avena con gluten", "Pão, biscoitos, macarrão e aveia com glúten"), why: T("Gluten — usar maíz, arroz, quinua o tapioca", "Glúten — usar milho, arroz, quinoa ou tapioca") }); }
    if (has(p.comorbidities, "renal")) { appliedRules.push({ id: "renal_cap", note: T("Restringir potasio y fósforo", "Restringir potássio e fósforo") }); avoid.push({ name: T("Plátano, cítricos, agua de coco, frutos secos", "Banana, cítricos, água de coco, oleaginosas"), why: T("Renal — limitar potasio / fósforo", "Renal — limitar potássio / fósforo") }); }
    if (has(p.comorbidities, "cardiac")) { appliedRules.push({ id: "cardiac_sodium", note: T("Reducir sodio; límite de líquidos según el clínico", "Reduzir sódio; limite de líquidos conforme o clínico") }); avoid.push({ name: T("Embutidos, enlatados, frituras y salsas comerciales", "Embutidos, enlatados, frituras e molhos prontos"), why: T("Cardíaco — reducir sodio", "Cardíaco — reduzir sódio") }); }
    if (gastric) {
      const phase = p.gastricPhase || "preop";
      appliedRules.push({ id: "gastric_" + phase, note: T("Gástrico — comidas pequeñas, blandas, proteicas y bajas en azúcares simples", "Gástrico — refeições pequenas, macias, proteicas e pobres em açúcares simples") });
      favour.unshift({ name: T("Comidas pequeñas, blandas y proteicas", "Refeições pequenas, macias e proteicas"), why: T("Gástrico — alivia la saciedad precoz; protege el músculo", "Gástrico — alivia a saciedade precoce; protege o músculo") });
      favour.unshift({ name: T("SNO / sorbos proteicos entre comidas", "SNO / goles proteicos entre refeições"), why: T("Alcanzar metas pese al poco volumen", "Atingir metas apesar do pouco volume") });
      avoid.push({ name: T("Bebidas azucaradas, jugos y postres grandes", "Bebidas açucaradas, sucos e doces grandes"), why: T("Gástrico — reduce el dumping (sobre todo post-gastrectomía)", "Gástrico — reduz o dumping (sobretudo pós-gastrectomia)") });
      avoid.push({ name: T("Comidas abundantes, voluminosas o muy grasosas", "Refeições volumosas ou muito gordurosas"), why: T("Empeoran la saciedad precoz / dumping", "Pioram a saciedade precoce / dumping") });
    }

    const strategies = [...symptoms].map(id => ({
      id, label: L((ONCO.options.symptoms.find(s => s.id === id) || {}).label) || id,
      text: (id === "appetite" && p.lactose)
        ? T("Comidas con alta densidad energética, fortificadas con aceite, aguacate o lácteos deslactosados", "Refeições com alta densidade energética, fortificadas com azeite, abacate ou laticínios sem lactose")
        : L(ONCO.symptomStrategy[id])
    })).filter(s => s.text);
    if (p.appetite === "poor") appliedRules.push({ id: "low_appetite", note: p.lactose
      ? T("Comidas pequeñas, frecuentes y densas; fortificar con aceite, aguacate o leche deslactosada", "Refeições pequenas, frequentes e densas; fortificar com azeite, abacate ou leite sem lactose")
      : T("Comidas pequeñas, frecuentes y densas; fortificar con aceite, leche en polvo o maní", "Refeições pequenas, frequentes e densas; fortificar com azeite, leite em pó ou amendoim") });

    const litres = fmt(calc.targets.fluid_ml_per_day / 1000, 1);
    const hydration = T(
      `Procure ~${litres} L de líquidos al día${calc.fluidBoost ? " (aumentado por pérdidas GI)" : ""}${calc.fluidCap ? " — dentro del límite indicado por su clínico" : ""}. Prefiera agua, caldos, aguas frescas sin azúcar y agua de coco (salvo restricción).`,
      `Procure ~${litres} L de líquidos por dia${calc.fluidBoost ? " (aumentado por perdas GI)" : ""}${calc.fluidCap ? " — dentro do limite indicado pelo seu clínico" : ""}. Prefira água, caldos, sucos naturais sem açúcar e água de coco (salvo restrição).`);
    const supplements = [];
    if (atRisk) supplements.push(T("Considerar suplemento nutricional oral (SNO) entre comidas — lo especifica el clínico", "Considerar suplemento nutricional oral (SNO) entre refeições — o clínico especifica"));
    if (gastric && p.gastricPhase === "postop") supplements.unshift(T("Vigilar y suplementar vitamina B₁₂ y hierro tras la gastrectomía — confirma el clínico", "Monitorar e suplementar vitamina B₁₂ e ferro após a gastrectomia — o clínico confirma"));
    supplements.push(T("Vitamina D / B₁₂ solo si hay indicación clínica — no de rutina", "Vitamina D / B₁₂ somente se houver indicação clínica — não de rotina"));
    if (has(p.comorbidities, "renal")) supplements.push(T("Evitar suplementos con potasio / fosfato salvo prescripción", "Evitar suplementos com potássio / fosfato salvo prescrição"));

    const dosDonts = {
      dos: [
        T("Coma pequeñas cantidades con frecuencia, aunque tenga poco apetito", "Coma pequenas quantidades com frequência, mesmo com pouco apetite"),
        T("Incluya una fuente de proteína en cada comida", "Inclua uma fonte de proteína em cada refeição"),
        T("Tome líquidos durante el día; cuide la higiene de los alimentos", "Beba líquidos ao longo do dia; cuide da higiene dos alimentos")
      ],
      donts: [
        T("No se salte comidas ni dependa solo de líquidos", "Não pule refeições nem dependa só de líquidos"),
        T("Evite comida cruda, callejera o recalentada durante el tratamiento", "Evite comida crua, de rua ou requentada durante o tratamento"),
        T("No inicie remedios herbales (p. ej. guanábana) ni megadosis sin consultar a su equipo", "Não inicie remédios fitoterápicos (p. ex. graviola) nem megadoses sem falar com sua equipe")
      ]
    };

    return { favour: dedupe(favour), avoid: dedupe(avoid), hydration, supplements, dosDonts, strategies, appliedRules: dedupeRules(appliedRules) };
  };

  function atRiskFoods(ex, dietMax) {
    const base = [
      { name: T("Frijoles, lentejas y garbanzos", "Feijão, lentilha e grão-de-bico"), why: T("Proteína vegetal accesible", "Proteína vegetal acessível"), diet: 0 },
      { name: T("Quinua y amaranto", "Quinoa e amaranto"), why: T("Proteína vegetal completa · sin gluten", "Proteína vegetal completa · sem glúten"), diet: 0 },
      { name: T("Leche, yogur y queso fresco", "Leite, iogurte e queijo fresco"), why: T("Proteína + calorías", "Proteína + calorias"), diet: 1, lactose: true, alt: T("Lácteos deslactosados", "Laticínios sem lactose") },
      { name: T("Huevos", "Ovos"), why: T("Proteína de alto valor", "Proteína de alto valor"), diet: 2, tag: "egg" },
      { name: T("Pollo y pescado", "Frango e peixe"), why: T("Proteína magra completa", "Proteína magra completa"), diet: 3 },
      { name: T("Maní y semillas", "Amendoim e sementes"), why: T("Densos en energía, fortificantes", "Densos em energia, fortificantes"), diet: 0, tag: "nuts" }
    ];
    return base.filter(f => f.diet <= dietMax && !(f.tag && ex.has(f.tag)))
      .map(f => (f.lactose && ex.has("lactose")) ? { name: f.alt, why: f.why } : { name: f.name, why: f.why });
  }

  function dedupe(arr) { const seen = new Set(); return arr.filter(x => { const k = x.name.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); }
  function dedupeRules(arr) { const seen = new Set(); return arr.filter(r => { if (seen.has(r.id)) return false; seen.add(r.id); return true; }); }
})();
