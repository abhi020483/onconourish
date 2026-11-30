/* OncoNourish LATAM — engine tests (no deps). Run: node latam/tests/engine.test.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..", "tool");
const ctx = { window: {}, Intl, console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["i18n.js", "countries.js", "data.js", "engine.js", "gastric.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}
const ONCO = ctx.ONCO;

let fails = 0, passes = 0;
function ok(cond, msg) { if (cond) passes++; else { fails++; console.log("FAIL:", msg); } }

const base = {
  consent: true, name: "Test", age: 58, sex: "F", height: 162, currentWeight: 61, usualWeight: 66, usualUnknown: false,
  activity: "low", cancerType: "Colorectal", stage: "III", treatment: ["Chemotherapy"], comorbidities: [], medications: [],
  dietType: "Non-vegetarian", cuisine: "mx", mealsPerDay: "3", appetite: "poor", lactose: false, gluten: false,
  intolerances: [], allergies: "", symptomList: [], severity: {}
};

/* 1. Clinical maths identical to India */
ONCO.lang = "es"; ONCO.locale = "es-MX";
let c = ONCO.calc(base);
ok(c.targets.energy_kcal_per_day === 1650, "energy 1650, got " + c.targets.energy_kcal_per_day);
ok(c.targets.protein_g_per_day === 92, "protein 92, got " + c.targets.protein_g_per_day);
ok(c.targets.fluid_ml_per_day === 1850, "fluid 1850, got " + c.targets.fluid_ml_per_day);
ok(c.nutritional_risk === "AT_RISK", "AT_RISK");
ok(ONCO.calc({ ...base, comorbidities: ["renal"] }).targets.protein_g_per_day === 61, "renal cap 1.0 g/kg");

/* 2. Language switch changes engine text */
const esLabel = c.flags[0].label;
ONCO.lang = "pt"; ONCO.locale = "pt-BR";
c = ONCO.calc(base);
ok(c.flags[0].label !== esLabel && /Perda/.test(c.flags[0].label), "PT flag label: " + c.flags[0].label);
ok(/,/.test(c.flags[0].reason), "pt-BR decimal comma in reason: " + c.flags[0].reason);
ONCO.lang = "es"; ONCO.locale = "es-MX";
ok(/\d\.\d/.test(ONCO.calc(base).flags[0].reason), "es-MX decimal point");

/* 3. Every cuisine × diet × lactose/gluten → ≥3 meals, allergens respected */
const cuisines = ["mx", "andean", "br", "southcone"];
const diets = ["Vegan", "Vegetarian", "Eggetarian", "Non-vegetarian"];
for (const lang of ["es", "pt"]) {
  ONCO.lang = lang;
  for (const cu of cuisines) for (const dt of diets) for (const lac of [false, true]) for (const glu of [false, true]) {
    const p = { ...base, cuisine: cu, dietType: dt, lactose: lac, gluten: glu };
    const cc = ONCO.calc(p);
    for (let d = 0; d < 3; d++) {
      const day = ONCO.generateDay(p, cc, d);
      ok(day.meals.length >= 3, `${lang}/${cu}/${dt}/lac=${lac}/glu=${glu} day${d}: ${day.meals.length} meals`);
      for (const m of day.meals) {
        const all = (m.contains || []).concat(m.fortifyContains || []);
        if (lac) ok(!all.includes("lactose"), `lactose leak ${m.id}`);
        if (glu) ok(!all.includes("gluten"), `gluten leak ${m.id}`);
        const dish = ONCO.dishes.find(x => x.id === m.id);
        ok(dish.diet <= ONCO.dietRank[dt], `diet leak ${m.id} in ${dt}`);
        ok(typeof m.name === "string" && m.name.length > 0, "name resolved " + m.id);
      }
    }
  }
}

/* 4. PT + nuts/egg/fish intolerances → none in meals or fortifiers */
ONCO.lang = "pt";
for (const cu of cuisines) {
  const p = { ...base, cuisine: cu, intolerances: ["nuts", "egg", "fish"] };
  const cc = ONCO.calc(p);
  for (let d = 0; d < 3; d++) for (const m of ONCO.generateDay(p, cc, d).meals) {
    const all = (m.contains || []).concat(m.fortifyContains || []);
    ok(!all.some(t => ["nuts", "egg", "fish"].includes(t)), `allergen leak ${cu} ${m.id} ${all}`);
  }
}

/* 5. Vegan + lactose + gluten + mucositis → a soft dish in every slot, every cuisine */
for (const cu of cuisines) {
  const p = { ...base, cuisine: cu, dietType: "Vegan", lactose: true, gluten: true, symptomList: ["mucositis"], mealsPerDay: "Small & frequent" };
  const cc = ONCO.calc(p);
  const day = ONCO.generateDay(p, cc, 0);
  ok(day.meals.length === 5, `vegan/LF/GF/mucositis ${cu}: ${day.meals.length}/5 slots`);
  for (const m of day.meals) ok(ONCO.dishes.find(x => x.id === m.id).soft, `non-soft dish under mucositis ${m.id}`);
}

/* 6. Gastric post-op → no sweet / high-fibre dish; gastric rule set resolves in both languages */
for (const lang of ["es", "pt"]) {
  ONCO.lang = lang;
  const p = { ...base, cancerType: "Gastric", gastricPhase: "postop", daysPostOp: 8, cuisine: "br" };
  const cc = ONCO.calc(p);
  for (let d = 0; d < 3; d++) for (const m of ONCO.generateDay(p, cc, d).meals) {
    const dish = ONCO.dishes.find(x => x.id === m.id);
    ok(!dish.sweet, "sweet dish in dumping " + m.id);
    ok(!(dish.fibre && !dish.lowFibre), "fibre dish in dumping " + m.id);
    ok(dish.soft || dish.gastric, "non-gentle dish for gastric post-op " + m.id);
  }
  const g = ONCO.gastricAssessment(p, cc);
  ok(g && g.primary && g.ruleSet.diet_pattern.food_examples.length > 0, "gastric assessment " + lang);
  ok(lang === "pt" ? /Pós/.test(g.ruleSet.label) : /Post/.test(g.ruleSet.label), "gastric label lang " + g.ruleSet.label);
}

/* 6b. Energy-only gap is not filled with protein supplements (protein stays ≤ 1.4× target) */
ONCO.lang = "es";
for (const cu of cuisines) for (const dt of diets) {
  const p = { ...base, cuisine: cu, dietType: dt, appetite: "reduced", activity: "ambulatory", currentWeight: 70, usualWeight: 72, height: 163 };
  const cc = ONCO.calc(p);
  for (let d = 0; d < 3; d++) {
    const day = ONCO.generateDay(p, cc, d);
    ok(day.totalP <= cc.targets.protein_g_per_day * 1.4, `protein overshoot ${cu}/${dt} d${d}: ${day.totalP} vs ${cc.targets.protein_g_per_day}`);
  }
}

/* 6c. Diabetes → no sweet dish, no starch fortifier; renal → no potassium dish, no nuts/avocado fortifier */
ONCO.lang = "es";
for (const cu of cuisines) for (const dt of diets) {
  for (const cm of ["diabetes", "renal"]) {
    const p = { ...base, cuisine: cu, dietType: dt, comorbidities: [cm], activity: "ambulatory", appetite: "reduced" };
    const cc = ONCO.calc(p);
    for (let d = 0; d < 3; d++) for (const m of ONCO.generateDay(p, cc, d).meals) {
      const dish = ONCO.dishes.find(x => x.id === m.id);
      const forts = (m.fortify || []).map(n => ONCO.fortifiers.find(f => ONCO.L(f.name) === n || (f.sub && ONCO.L(f.sub) === n)));
      if (cm === "diabetes") { ok(!dish.sweet, "sweet dish for diabetes " + m.id); ok(!forts.some(f => f && f.starch), "starch fortifier for diabetes " + m.id); }
      if (cm === "renal") { ok(!dish.potassium, "potassium dish for renal " + m.id); ok(!forts.some(f => f && f.renalLimit), "nuts/avocado fortifier for renal " + m.id); }
    }
  }
}

/* 6e. No add-on more than twice a day */
for (const cu of cuisines) for (const cm of [[], ["diabetes"], ["renal"]]) {
  const p = { ...base, cuisine: cu, comorbidities: cm, activity: "ambulatory", appetite: "reduced", currentWeight: 70, usualWeight: 72, height: 163 };
  const cc = ONCO.calc(p);
  for (let d = 0; d < 3; d++) {
    const all = ONCO.generateDay(p, cc, d).meals.flatMap(m => m.fortify || []);
    const counts = all.reduce((a, n) => (a[n] = (a[n] || 0) + 1, a), {});
    ok(Object.values(counts).every(n => n <= 2), `add-on repeated >2 ${cu}/${cm} d${d}: ${JSON.stringify(counts)}`);
  }
}

/* 6d. Lactose-intolerant appetite strategy never suggests regular milk powder */
{
  const p = { ...base, lactose: true, symptomList: ["appetite"] };
  const sg = ONCO.suggest(p, ONCO.calc(p));
  ok(!/leche en polvo/.test(JSON.stringify(sg)), "milk powder suggested to lactose-intolerant");
}

/* 7. suggest() runs and is localised */
ONCO.lang = "pt";
const s = ONCO.suggest({ ...base, lactose: true, comorbidities: ["diabetes", "renal", "cardiac"] }, ONCO.calc(base));
ok(s.favour.length > 0 && s.avoid.length > 0 && /Procure/.test(s.hydration), "suggest PT");

/* 8. No Indian content anywhere in latam/ */
const banned = /\b(paneer|dal|ghee|roti|khichdi|curd|katori|idli|jowar|bajra|ICMR|Indian)\b/i;
for (const dir of [root, path.join(__dirname, "..")]) {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (!fs.statSync(fp).isFile() || f === "engine.test.js") continue;
    const m = fs.readFileSync(fp, "utf8").match(banned);
    ok(!m, `Indian term "${m && m[0]}" in ${f}`);
  }
}

/* 9. Every country config complete */
for (const id of ONCO.countryOrder) {
  const k = ONCO.countries[id];
  ok(k && k.lang && k.locale && k.cuisine && k.privacy.law.es && k.privacy.law.pt && k.privacy.consent.pt, "country config " + id);
}

console.log(fails ? `${fails} FAILED, ${passes} passed` : `ALL PASS (${passes} checks)`);
process.exit(fails ? 1 : 0);
