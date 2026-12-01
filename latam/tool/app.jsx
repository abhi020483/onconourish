/* ===== OncoNourish LATAM — app shell, state, language/country, navigation ===== */

const BLANK = {
  consent: false, name: "", age: 58, sex: "F",
  height: 162, currentWeight: 61, usualWeight: 66, usualUnknown: false, activity: "low",
  cancerType: "", stage: "", treatment: [],
  gastricPhase: "", obstruction: false, elective: true, daysPostOp: 7, gastricComplication: false,
  comorbidities: [], otherConditions: "", medications: [],
  dietType: "Non-vegetarian", cuisine: "mx", mealsPerDay: "3", appetite: "good",
  lactose: false, gluten: false, intolerances: [], allergies: "",
  symptomList: [], severity: {}
};

/* Fictional demo cases — not real patients */
const SAMPLES = [
  { label: "María G.", country: "mx", note: { es: "Colorrectal · lactosa · poco apetito", pt: "Colorretal · lactose · pouco apetite" },
    data: { consent: true, name: "María G.", age: 58, sex: "F", height: 158, currentWeight: 61, usualWeight: 66, usualUnknown: false, activity: "low", cancerType: "Colorectal", stage: "III", treatment: ["Chemotherapy"], comorbidities: [], otherConditions: "", medications: ["Capecitabina"], dietType: "Non-vegetarian", cuisine: "mx", mealsPerDay: "Small & frequent", appetite: "poor", lactose: true, gluten: false, intolerances: [], allergies: "", symptomList: ["nausea", "appetite"], severity: { nausea: "mild", appetite: "moderate" } } },
  { label: "Carlos R.", country: "co", note: { es: "Cabeza y cuello · radioterapia · llagas en la boca", pt: "Cabeça e pescoço · radioterapia · feridas na boca" },
    data: { consent: true, name: "Carlos R.", age: 64, sex: "M", height: 170, currentWeight: 58, usualWeight: 68, usualUnknown: false, activity: "low", cancerType: "Head & neck", stage: "III", treatment: ["Radiation", "Chemotherapy"], comorbidities: [], otherConditions: "", medications: ["Cisplatino"], dietType: "Non-vegetarian", cuisine: "andean", mealsPerDay: "Small & frequent", appetite: "poor", lactose: false, gluten: false, intolerances: [], allergies: "", symptomList: ["mucositis", "dysphagia", "appetite"], severity: { mucositis: "severe", dysphagia: "moderate", appetite: "severe" } } },
  { label: "Lucía F.", country: "ar", note: { es: "Mama · diabetes · cambios en el gusto", pt: "Mama · diabetes · alteração do paladar" },
    data: { consent: true, name: "Lucía F.", age: 52, sex: "F", height: 163, currentWeight: 70, usualWeight: 72, usualUnknown: false, activity: "ambulatory", cancerType: "Breast", stage: "II", treatment: ["Chemotherapy"], comorbidities: ["diabetes"], otherConditions: "", medications: ["Metformina"], dietType: "Eggetarian", cuisine: "southcone", mealsPerDay: "4", appetite: "reduced", lactose: false, gluten: false, intolerances: [], allergies: "", symptomList: ["taste"], severity: { taste: "mild" } } },
  { label: "Rosa Q.", country: "pe", note: { es: "Tracto digestivo superior · renal · dificultad para tragar", pt: "Trato digestivo superior · renal · dificuldade para engolir" },
    data: { consent: true, name: "Rosa Q.", age: 67, sex: "F", height: 152, currentWeight: 50, usualWeight: 55, usualUnknown: false, activity: "low", cancerType: "Upper-GI", stage: "II", treatment: ["Chemotherapy", "Radiation"], comorbidities: ["renal"], otherConditions: "", medications: ["Carboplatino", "Paclitaxel"], dietType: "Eggetarian", cuisine: "andean", mealsPerDay: "Small & frequent", appetite: "reduced", lactose: false, gluten: false, intolerances: [], allergies: "", symptomList: ["dysphagia", "fatigue"], severity: { dysphagia: "moderate", fatigue: "mild" } } },
  { label: "João S.", country: "br", note: { es: "Gástrico · post-gastrectomía · dumping", pt: "Gástrico · pós-gastrectomia · dumping" },
    data: { consent: true, name: "João S.", age: 63, sex: "M", height: 172, currentWeight: 56, usualWeight: 66, usualUnknown: false, activity: "low", cancerType: "Gastric", stage: "III", treatment: ["Surgery", "Chemotherapy"], gastricPhase: "postop", obstruction: false, elective: true, daysPostOp: 8, gastricComplication: false, comorbidities: [], otherConditions: "", medications: ["Capecitabina"], dietType: "Non-vegetarian", cuisine: "br", mealsPerDay: "Small & frequent", appetite: "poor", lactose: false, gluten: false, intolerances: [], allergies: "", symptomList: ["early_satiety", "dumping", "appetite"], severity: { early_satiety: "moderate", dumping: "moderate", appetite: "severe" } } }
];

function readHash() {
  const h = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
  const c = h.get("c"), l = h.get("l");
  const country = window.ONCO.countries[c] ? c : "mx";
  const lang = (l === "es" || l === "pt") ? l : window.ONCO.countries[country].lang;
  return { country, lang };
}

function App() {
  const init = useMemo(readHash, []);
  const [country, setCountryRaw] = useState(init.country);
  const [lang, setLang] = useState(init.lang);
  const [p, setP] = useState(() => {
    const s = SAMPLES.find(x => x.country === init.country) || SAMPLES[0];
    return { ...s.data, consent: false, cuisine: window.ONCO.countries[init.country].cuisine };
  });
  const [phase, setPhase] = useState("wizard");
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);

  // resolve language + number locale for this render pass (engine reads these)
  window.ONCO.lang = lang;
  window.ONCO.locale = lang === "pt" ? "pt-BR" : (country === "br" ? "es-419" : window.ONCO.countries[country].locale);

  useEffect(() => {
    const onHash = () => { const h = readHash(); setCountryRaw(h.country); setLang(h.lang); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "es";
    document.title = lang === "pt" ? "OncoNourish LATAM — Ferramenta de nutrição" : "OncoNourish LATAM — Herramienta de nutrición";
    try { history.replaceState(null, "", "#c=" + country + "&l=" + lang); } catch (e) {}
  }, [country, lang]);

  const setCountry = (id) => {
    setCountryRaw(id);
    setLang(window.ONCO.countries[id].lang);
    setP(prev => ({ ...prev, consent: false, cuisine: window.ONCO.countries[id].cuisine }));
  };

  const set = (k, v) => { setP(prev => ({ ...prev, [k]: v })); setError(null); };
  const loadSample = (s) => { setCountryRaw(s.country); setLang(window.ONCO.countries[s.country].lang); setP({ ...s.data }); setPhase("wizard"); setStep(9); setError(null); };
  const reset = () => { setP({ ...BLANK, cuisine: window.ONCO.countries[country].cuisine }); setPhase("wizard"); setStep(1); setError(null); };
  const scrollTop = () => window.scrollTo(0, 0);

  const next = () => {
    const err = validateStep(step, p);
    if (err) { setError(err); return; }
    if (step < 9) { setStep(step + 1); setError(null); scrollTop(); }
    else { setPhase("review"); scrollTop(); }
  };
  const back = () => { if (step > 1) { setStep(step - 1); setError(null); scrollTop(); } };
  const goTo = (s) => { setStep(s); setError(null); scrollTop(); };

  const toClinician = () => {
    for (const s of [1, 2, 3, 4]) { const e = validateStep(s, p); if (e) { setStep(s); setPhase("wizard"); setError(e); return; } }
    setPhase("review"); scrollTop();
  };

  const calc = useMemo(() => (phase !== "wizard" ? window.ONCO.calc(p) : null), [p, phase, lang, country]);
  const sug = useMemo(() => (phase === "plan" && calc ? window.ONCO.suggest(p, calc) : null), [p, calc, phase, lang]);
  const gastric = useMemo(() => (phase !== "wizard" && calc && p.cancerType === "Gastric" ? window.ONCO.gastricAssessment(p, calc) : null), [p, calc, phase, lang]);

  const meta = stepMeta(step);
  const C = window.ONCO.countries[country];

  return (
    <div className="app">
      <header className="appbar">
        <div className="appbar-in">
          <a className="brand" href={"index.html#c=" + country + "&l=" + lang} title={T("Volver a la presentación", "Voltar à apresentação")} style={{ textDecoration: "none", color: "inherit" }}>
            <span className="mark"><Ico name="leaf" size={17} style={{ color: "#fff" }} /></span>
            <span>Onco<b>Nourish</b></span><span className="latam-pill">LATAM</span>
          </a>
          <div className="cobrand-head">
            <span className="ch-item"><span className="ch-label">{T("Iniciativa educativa de", "Iniciativa educacional da")}</span>
            <img src="images/hetero-logo.png" width="254" height="211" alt="Hetero" className="ch-hetero" /></span>
            <span className="ch-sep" aria-hidden="true"></span>
            <span className="ch-item"><span className="ch-label">{T("Tecnología", "Tecnologia")}</span>
            <img src="images/onealphamed-logo.png" width="285" height="82" alt="OneAlphaMed AI" className="ch-oam" /></span>
          </div>
          <div className="appbar-ctl">
            <label className="country-sel" title={T("País", "País")}>
              <span aria-hidden="true">{C.flag}</span>
              <select value={country} onChange={e => setCountry(e.target.value)} aria-label={T("País", "País")}>
                {window.ONCO.countryOrder.map(id => <option key={id} value={id}>{L(window.ONCO.countries[id].name)}</option>)}
              </select>
            </label>
            <div className="role lang" role="group" aria-label={T("Idioma", "Idioma")}>
              <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
              <button className={lang === "pt" ? "on" : ""} onClick={() => setLang("pt")}>PT</button>
            </div>
            <div className="role">
              <button className={phase === "wizard" ? "on" : ""} onClick={() => setPhase("wizard")}>{T("Paciente", "Paciente")}</button>
              <button className={phase !== "wizard" ? "on" : ""} onClick={toClinician}>{T("Clínico", "Profissional")}</button>
            </div>
          </div>
        </div>
      </header>
      <div className="partner-bar print-only">
        <div className="partner-bar-in">
          <span className="pb-g"><span>{T("Iniciativa educativa de", "Iniciativa educacional da")}</span>
          <img src="images/hetero-logo.png" width="254" height="211" alt="Hetero" className="pb-hetero" /></span>
          <span className="pb-sep" aria-hidden="true"></span>
          <span className="pb-g"><span>{T("Tecnología", "Tecnologia")}</span>
          <img src="images/onealphamed-logo.png" width="285" height="82" alt="OneAlphaMed AI" className="pb-oam" /></span>
        </div>
      </div>

      <div className="disclaimer-strip">
        <div className="in"><Ico name="info" size={14} /><span>{T("Solo cuidado de soporte — revisado y aprobado por su equipo de salud. OncoNourish no trata, no cura ni detiene el cáncer. Demostración con casos ficticios.", "Apenas cuidado de suporte — revisado e aprovado pela sua equipe de saúde. O OncoNourish não trata, não cura nem interrompe o câncer. Demonstração com casos fictícios.")}</span></div>
      </div>

      <main className="stage">
        {phase === "wizard" && (
          <div className="wizard">
            <div className="progress">
              <div className="dots">{Array.from({ length: 9 }).map((_, i) => <span key={i} className={"dot" + (i + 1 === step ? " cur" : i + 1 < step ? " done" : "")}></span>)}</div>
              <span className="step-label">{meta.k}</span>
            </div>
            <div className="bar"><i style={{ width: (step / 9 * 100) + "%" }}></i></div>

            <div className="card">
              <div className="fade" key={step}><StepContent step={step} p={p} set={set} goTo={goTo} country={country} setCountry={setCountry} /></div>
              {error && <div className="errline"><Ico name="alert" size={15} />{error}</div>}
              <div className="wiz-nav">
                {step > 1
                  ? <button className="btn btn-ghost" onClick={back}><Ico name="arrowL" size={16} />{T("Atrás", "Voltar")}</button>
                  : <button className="btn-text" onClick={() => loadSample(SAMPLES.find(s => s.country === country) || SAMPLES[0])} style={{ fontSize: 13.5 }}>{T("Omitir — cargar un caso de ejemplo", "Pular — carregar um caso de exemplo")}</button>}
                <button className="btn btn-primary" onClick={next} disabled={step === 1 && !p.consent}>
                  {step === 9 ? <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}><Ico name="send" size={16} />{T("Enviar a revisión", "Enviar para revisão")}</span>
                    : <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>{T("Continuar", "Continuar")}<Ico name="arrowR" size={16} /></span>}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap", alignItems: "center", justifyContent: "center" }}>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".08em" }}>{T("Casos ficticios:", "Casos fictícios:")}</span>
              {SAMPLES.map((s, i) => (
                <button key={i} className="rulechip" style={{ cursor: "pointer" }} onClick={() => loadSample(s)} title={L(s.note)}>{window.ONCO.countries[s.country].flag} {s.label}</button>
              ))}
            </div>
          </div>
        )}

        {phase === "review" && calc && (
          <ReviewScreen p={p} calc={calc} gastric={gastric} onBack={() => { setPhase("wizard"); setStep(9); scrollTop(); }} onApprove={() => { setPhase("plan"); scrollTop(); }} />
        )}

        {phase === "plan" && calc && sug && (
          <PlanScreen p={p} calc={calc} sug={sug} gastric={gastric} onReset={reset} lang={lang} />
        )}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
