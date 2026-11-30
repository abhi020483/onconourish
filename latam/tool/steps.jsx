/* ===== OncoNourish LATAM — wizard steps ===== */

const T = (es, pt) => window.ONCO.T(es, pt);
const L = (o) => window.ONCO.L(o);
const O = window.ONCO.options;
const arrToggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
const labelOf = (list, id) => L((list.find(x => x.id === id) || {}).label) || id || "—";

function stepMeta(step) {
  const titles = [
    T("Bienvenida", "Boas-vindas"), T("Sobre usted", "Sobre você"), T("Medidas corporales", "Medidas corporais"),
    T("Cáncer y tratamiento", "Câncer e tratamento"), T("Antecedentes médicos", "Histórico médico"),
    T("Cómo se alimenta", "Como você se alimenta"), T("Intolerancias", "Intolerâncias"),
    T("Cómo se siente", "Como você se sente"), T("Revisar y enviar", "Revisar e enviar")
  ];
  return { t: titles[step - 1], k: T(`Paso ${step} de 9`, `Etapa ${step} de 9`) };
}

function validateStep(step, p) {
  if (step === 1 && !p.consent) return T("Para continuar, acepte el aviso de consentimiento.", "Para continuar, aceite o aviso de consentimento.");
  if (step === 2 && (!p.age || p.age < 1 || p.age > 120)) return T("Ingrese una edad entre 1 y 120.", "Informe uma idade entre 1 e 120.");
  if (step === 3) {
    if (!p.height || p.height < 120 || p.height > 220) return T("Ingrese una estatura entre 120 y 220 cm.", "Informe uma altura entre 120 e 220 cm.");
    if (!p.currentWeight || p.currentWeight < 25 || p.currentWeight > 250) return T("Ingrese un peso entre 25 y 250 kg.", "Informe um peso entre 25 e 250 kg.");
    if (!p.usualUnknown && p.usualWeight && (p.usualWeight < 25 || p.usualWeight > 250)) return T("Revise el valor del peso habitual.", "Verifique o valor do peso habitual.");
  }
  if (step === 4 && p.cancerType === "Gastric" && !p.gastricPhase) return T("Elija la fase de tratamiento gástrico.", "Escolha a fase do tratamento gástrico.");
  return null;
}

/* ---- Step 1: country + privacy notice + consent ---- */
function CountryConsent({ p, set, country, setCountry }) {
  const C = window.ONCO.countries[country];
  const pv = C.privacy;
  return (
    <div>
      <div className="eyebrow-sm">{T("Nutrición de soporte", "Nutrição de suporte")}</div>
      <h2 className="q-title">{T("Preparemos su plan de nutrición", "Vamos preparar seu plano de nutrição")}</h2>
      <p className="q-sub">{T("Unas preguntas breves ayudan a su equipo de salud a armar una tabla nutricional y comidas diarias acordes a su tratamiento, su cuerpo y su cocina. Toma unos 5 minutos.", "Algumas perguntas rápidas ajudam sua equipe de saúde a montar uma tabela nutricional e refeições diárias de acordo com seu tratamento, seu corpo e sua cozinha. Leva cerca de 5 minutos.")}</p>

      <Field label={T("País", "País")} help={T("Define el aviso de privacidad aplicable, el formato numérico y la cocina sugerida.", "Define o aviso de privacidade aplicável, o formato numérico e a culinária sugerida.")}>
        <div className="country-grid">
          {window.ONCO.countryOrder.map(id => {
            const k = window.ONCO.countries[id];
            return (
              <button key={id} type="button" className={"country-card" + (country === id ? " on" : "")} onClick={() => setCountry(id)}>
                <span className="cflag">{k.flag}</span><span className="cname">{L(k.name)}</span>
              </button>
            );
          })}
        </div>
      </Field>

      <ul className="privacy">
        <li><Ico name="lock" /><span>{T("Sus datos de salud son datos personales sensibles. En esta demostración ", "Seus dados de saúde são dados pessoais sensíveis. Nesta demonstração ")}<b>{T("no se guarda ni se envía nada", "nada é salvo nem enviado")}</b>{T(": todo ocurre en su navegador.", ": tudo acontece no seu navegador.")}</span></li>
        <li><Ico name="shieldCheck" /><span>{T("Su oncólogo/a o nutricionista revisa y aprueba todo antes de que usted lo reciba.", "Seu oncologista ou nutricionista revisa e aprova tudo antes de você receber.")}</span></li>
        <li><Ico name="info" /><span>{T("Esto es ", "Isto é ")}<b>{T("cuidado de soporte", "cuidado de suporte")}</b>{T(": le ayuda a mantenerse nutrido/a. No trata, no cura ni detiene el cáncer.", ": ajuda você a se manter nutrido(a). Não trata, não cura nem interrompe o câncer.")}</span></li>
      </ul>

      <div className="law-note">
        <div className="law-h"><Ico name="doc" size={15} />{T("Marco de privacidad", "Base legal de privacidade")} · {C.flag} {L(C.name)}</div>
        <p>{T("Ley aplicable: ", "Lei aplicável: ")}<b>{L(pv.law)}</b>. {T("Autoridad: ", "Autoridade: ")}{L(pv.authority)}.</p>
        <p>{T("Una implementación real requerirá ", "Uma implementação real exigirá ")}{L(pv.consent)}{T(", con el mecanismo que defina la revisión legal local. Esta casilla es solo una simulación de demostración.", ", com o mecanismo definido pela revisão jurídica local. Esta caixa é apenas uma simulação de demonstração.")}</p>
        <span className="pending-tag">{T("Pendiente de revisión legal local", "Pendente de revisão jurídica local")}</span>
      </div>

      <div className={"consent-card" + (p.consent ? " on" : "")} onClick={() => set("consent", !p.consent)} style={{ cursor: "pointer" }} role="checkbox" aria-checked={p.consent} tabIndex={0} onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); set("consent", !p.consent); } }}>
        <span className="box" style={{ width: 22, height: 22, borderRadius: 7, border: "1.6px solid " + (p.consent ? "var(--green)" : "var(--line-strong)"), background: p.consent ? "var(--green)" : "#fff", display: "grid", placeItems: "center", flex: "none" }}>
          {p.consent && <Ico name="check" size={14} sw={3} style={{ color: "#fff" }} />}
        </span>
        <div style={{ fontSize: 14, color: "var(--ink-soft)" }}><b style={{ color: "var(--ink)" }}>{T("Acepto", "Aceito")}</b> {T("compartir esta información con mi equipo de salud para preparar un plan de nutrición (simulación de demostración).", "compartilhar estas informações com minha equipe de saúde para preparar um plano de nutrição (simulação de demonstração).")}</div>
      </div>
    </div>
  );
}

function StepContent({ step, p, set, goTo, country, setCountry }) {
  switch (step) {
    case 1: return <CountryConsent p={p} set={set} country={country} setCountry={setCountry} />;

    case 2: return (
      <div>
        <div className="eyebrow-sm">{T("Sobre usted", "Sobre você")}</div>
        <h2 className="q-title">{T("Cuéntenos un poco sobre usted", "Conte-nos um pouco sobre você")}</h2>
        <p className="q-sub">{T("Usamos su edad y sexo para elegir los rangos de referencia adecuados.", "Usamos sua idade e sexo para escolher as faixas de referência adequadas.")}</p>
        <Field label={T("Su nombre", "Seu nome")} optional help={T("Puede omitirlo — solo personaliza el plan.", "Pode pular — serve apenas para personalizar o plano.")}>
          <input type="text" value={p.name} placeholder={T("p. ej. María G.", "ex.: Ana S.")} onChange={e => set("name", e.target.value)} />
        </Field>
        <div className="row2">
          <Field label={T("Edad", "Idade")}><Stepper value={p.age} onChange={v => set("age", v)} min={1} max={120} unit={T("años", "anos")} /></Field>
          <Field label={T("Sexo", "Sexo")}><Seg options={O.sex} value={p.sex} onChange={v => set("sex", v)} /></Field>
        </div>
      </div>
    );

    case 3: {
      const bmi = (p.height > 0 && p.currentWeight > 0) ? (p.currentWeight / Math.pow(p.height / 100, 2)) : null;
      return (
        <div>
          <div className="eyebrow-sm">{T("Medidas corporales", "Medidas corporais")}</div>
          <h2 className="q-title">{T("Sus medidas corporales", "Suas medidas corporais")}</h2>
          <p className="q-sub">{T("Nos ayudan a fijar las metas correctas de energía y proteína.", "Ajudam a definir as metas certas de energia e proteína.")}</p>
          <div className="row2">
            <Field label={T("Estatura", "Altura")}><div className="input-unit"><input type="number" value={p.height} onChange={e => set("height", e.target.value === "" ? "" : +e.target.value)} /><span className="u">cm</span></div></Field>
            <Field label={T("Peso actual", "Peso atual")}><div className="input-unit"><input type="number" step="0.1" value={p.currentWeight} onChange={e => set("currentWeight", e.target.value === "" ? "" : +e.target.value)} /><span className="u">kg</span></div></Field>
          </div>
          <Field label={T("Su peso hace unos 6 meses", "Seu peso há cerca de 6 meses")} help={T("Nos ayuda a ver si bajó de peso recientemente.", "Ajuda a ver se você perdeu peso recentemente.")}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div className="input-unit" style={{ flex: "1 1 160px" }}>
                <input type="number" step="0.1" value={p.usualUnknown ? "" : p.usualWeight} disabled={p.usualUnknown} onChange={e => set("usualWeight", e.target.value === "" ? "" : +e.target.value)} style={p.usualUnknown ? { opacity: .5 } : null} />
                <span className="u">kg</span>
              </div>
              <Chk label={T("No estoy seguro/a", "Não tenho certeza")} on={p.usualUnknown} onClick={() => set("usualUnknown", !p.usualUnknown)} />
            </div>
          </Field>
          <Field label={T("Nivel de actividad", "Nível de atividade")} help={T("Cuánto se mueve durante el día — ajusta su meta de energía.", "Quanto você se movimenta durante o dia — ajusta sua meta de energia.")}>
            <Seg options={O.activity} value={p.activity} onChange={v => set("activity", v)} sm />
          </Field>
          {bmi && <div className="silent-hint"><Ico name="info" size={15} />{T("Se registra para su equipo de salud. Nos enfocamos en metas, no en etiquetas.", "Registrado para sua equipe de saúde. Focamos em metas, não em rótulos.")}</div>}
        </div>
      );
    }

    case 4: return (
      <div>
        <div className="eyebrow-sm" style={{ display: "flex", alignItems: "center", gap: 8 }}>{T("Cáncer y tratamiento", "Câncer e tratamento")} <span className="mono" style={{ fontSize: 10, color: "var(--clay-deep)", background: "var(--rose-bg)", border: "1px solid var(--rose-line)", padding: "2px 7px", borderRadius: 6 }}>{T("LO CONFIRMA EL CLÍNICO", "CONFIRMADO PELO CLÍNICO")}</span></div>
        <h2 className="q-title">{T("Su cáncer y tratamiento", "Seu câncer e tratamento")}</h2>
        <p className="q-sub">{T("Su equipo de salud confirmará estos datos clínicos. Elija lo que sepa.", "Sua equipe de saúde confirmará estes dados clínicos. Escolha o que souber.")}</p>
        <div className="row2">
          <Field label={T("Tipo de cáncer", "Tipo de câncer")}><select value={p.cancerType} onChange={e => set("cancerType", e.target.value)}><option value="">{T("Seleccione…", "Selecione…")}</option>{O.cancerTypes.map(c => <option key={c.id} value={c.id}>{L(c.label)}</option>)}</select></Field>
          <Field label={T("Estadio", "Estágio")}><select value={p.stage} onChange={e => set("stage", e.target.value)}><option value="">{T("Seleccione…", "Selecione…")}</option>{O.stages.map(s => <option key={s.id} value={s.id}>{L(s.label)}</option>)}</select></Field>
        </div>
        <Field label={T("Tratamiento actual", "Tratamento atual")} optional help={T("Marque todo lo que aplique.", "Marque tudo o que se aplica.")}>
          <div className="chipset">{O.treatments.map(t => <Chk key={t.id} label={L(t.label)} on={p.treatment.includes(t.id)} onClick={() => set("treatment", arrToggle(p.treatment, t.id))} />)}</div>
        </Field>
        {p.cancerType === "Gastric" && (
          <div className="gastric-path">
            <div className="eyebrow-sm" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>{T("Protocolo gástrico", "Protocolo gástrico")} <span className="mono" style={{ fontSize: 10, color: "var(--green)", background: "var(--mint)", border: "1px solid var(--line)", padding: "2px 7px", borderRadius: 6 }}>ESPEN / ESMO</span></div>
            <Field label={T("Fase del tratamiento", "Fase do tratamento")} help={T("Determina el tamizaje NRS-2002 y la vía de nutrición recomendada.", "Define o rastreio NRS-2002 e a via de nutrição recomendada.")}>
              <Seg options={O.gastricPhases} value={p.gastricPhase} onChange={v => set("gastricPhase", v)} sm />
            </Field>
            {p.gastricPhase === "preop" && (
              <div className="row2">
                <Field><ToggleRow title={T("Obstrucción de la salida gástrica", "Obstrução da saída gástrica")} sub={T("Impide una ingesta oral/enteral adecuada", "Impede ingestão oral/enteral adequada")} on={p.obstruction} onClick={() => set("obstruction", !p.obstruction)} /></Field>
                <Field><ToggleRow title={T("Cirugía electiva", "Cirurgia eletiva")} sub={T("Programada, no de urgencia", "Programada, não de urgência")} on={p.elective} onClick={() => set("elective", !p.elective)} /></Field>
              </div>
            )}
            {p.gastricPhase === "postop" && (
              <div className="row2">
                <Field label={T("Días desde la cirugía", "Dias desde a cirurgia")}><Stepper value={p.daysPostOp} onChange={v => set("daysPostOp", v)} min={0} max={120} unit={T("días", "dias")} /></Field>
                <Field><ToggleRow title={T("Complicación mayor", "Complicação maior")} sub={T("Fuga anastomótica / íleo / ayuno prolongado", "Fístula anastomótica / íleo / jejum prolongado")} on={p.gastricComplication} onClick={() => set("gastricComplication", !p.gastricComplication)} /></Field>
              </div>
            )}
          </div>
        )}
      </div>
    );

    case 5: return (
      <div>
        <div className="eyebrow-sm">{T("Antecedentes médicos", "Histórico médico")}</div>
        <h2 className="q-title">{T("Sus antecedentes médicos", "Seu histórico médico")}</h2>
        <p className="q-sub">{T("Otras condiciones pueden cambiar sus metas de nutrición. Su médico verifica los medicamentos.", "Outras condições podem mudar suas metas de nutrição. Seu médico verifica os medicamentos.")}</p>
        <Field label={T("¿Tiene alguna de estas?", "Você tem alguma destas?")} optional>
          <div className="chipset">{O.comorbidities.map(c => <Chk key={c.id} label={L(c.label)} on={p.comorbidities.includes(c.id)} onClick={() => set("comorbidities", arrToggle(p.comorbidities, c.id))} />)}</div>
        </Field>
        <Field label={T("Otras condiciones", "Outras condições")} optional>
          <textarea value={p.otherConditions} placeholder={T("Algo más que su equipo deba saber…", "Algo mais que sua equipe deva saber…")} onChange={e => set("otherConditions", e.target.value)} />
        </Field>
        <Field label={T("Medicamentos actuales", "Medicamentos atuais")} optional help={T("Escriba un medicamento y pulse Enter. Su médico revisa interacciones fármaco–nutriente.", "Digite um medicamento e pressione Enter. Seu médico verifica interações fármaco–nutriente.")}>
          <TagInput tags={p.medications} onChange={v => set("medications", v)} placeholder={T("p. ej. Metformina, luego Enter", "ex.: Metformina, depois Enter")} />
        </Field>
      </div>
    );

    case 6: return (
      <div>
        <div className="eyebrow-sm">{T("Cómo se alimenta", "Como você se alimenta")}</div>
        <h2 className="q-title">{T("Cómo come habitualmente", "Como você costuma comer")}</h2>
        <p className="q-sub">{T("Para que sus comidas sean conocidas, accesibles y fáciles de preparar en casa.", "Para que suas refeições sejam conhecidas, acessíveis e fáceis de preparar em casa.")}</p>
        <Field label={T("Tipo de dieta", "Tipo de dieta")}><Seg options={O.dietTypes} value={p.dietType} onChange={v => set("dietType", v)} sm /></Field>
        <div className="row2">
          <Field label={T("Cocina regional", "Culinária regional")}><select value={p.cuisine} onChange={e => set("cuisine", e.target.value)}>{O.cuisines.map(c => <option key={c.id} value={c.id}>{L(c.label)}</option>)}</select></Field>
          <Field label={T("Comidas al día", "Refeições por dia")}><Seg options={O.mealsPerDay} value={p.mealsPerDay} onChange={v => set("mealsPerDay", v)} sm /></Field>
        </div>
        <Field label={T("Su apetito en este momento", "Seu apetite neste momento")}>
          <div className="faces">
            {O.appetite.map(a => <button key={a.id} type="button" className={"face" + (p.appetite === a.id ? " on" : "")} onClick={() => set("appetite", a.id)}><div className="emoji">{a.emoji}</div><div className="fl">{L(a.label)}</div></button>)}
          </div>
        </Field>
      </div>
    );

    case 7: return (
      <div>
        <div className="eyebrow-sm">{T("Intolerancias", "Intolerâncias")}</div>
        <h2 className="q-title">{T("Alimentos a evitar", "Alimentos a evitar")}</h2>
        <p className="q-sub">{T("Los reemplazamos automáticamente por alternativas seguras y conocidas.", "Substituímos automaticamente por alternativas seguras e conhecidas.")}</p>
        <Field><ToggleRow title={T("Intolerancia a la lactosa", "Intolerância à lactose")} sub={T("Usaremos leche, yogur y queso deslactosados", "Usaremos leite, iogurte e queijo sem lactose")} on={p.lactose} onClick={() => set("lactose", !p.lactose)} /></Field>
        <Field><ToggleRow title={T("Intolerancia al gluten", "Intolerância ao glúten")} sub={T("Usaremos maíz, arroz, quinua y tapioca en lugar de trigo", "Usaremos milho, arroz, quinoa e tapioca no lugar do trigo")} on={p.gluten} onClick={() => set("gluten", !p.gluten)} /></Field>
        <Field label={T("¿Algo más que evitar?", "Algo mais a evitar?")} optional>
          <div className="chipset">{O.intolerancesStd.map(i => <Chk key={i.id} label={L(i.label)} on={p.intolerances.includes(i.id)} onClick={() => set("intolerances", arrToggle(p.intolerances, i.id))} />)}</div>
        </Field>
        <Field label={T("Otras alergias", "Outras alergias")} optional help={T("Su equipo de salud las revisa; no se filtran automáticamente.", "Sua equipe de saúde as revisa; não são filtradas automaticamente.")}>
          <input type="text" value={p.allergies} placeholder={T("p. ej. ajonjolí", "ex.: gergelim")} onChange={e => set("allergies", e.target.value)} />
        </Field>
      </div>
    );

    case 8: return (
      <div>
        <div className="eyebrow-sm">{T("Cómo se siente", "Como você se sente")}</div>
        <h2 className="q-title">{T("Cómo se ha sentido últimamente", "Como você tem se sentido")}</h2>
        <p className="q-sub">{T("Cuéntenos sus efectos secundarios para elegir alimentos más suaves y fáciles.", "Conte-nos seus efeitos colaterais para escolhermos alimentos mais suaves e fáceis.")}</p>
        <div className="chipset" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
          {O.symptoms.map(s => {
            const on = p.symptomList.includes(s.id);
            return (
              <div key={s.id} className="symrow">
                <button type="button" className={"chk" + (on ? " on" : "")} style={{ flex: 1, justifyContent: "flex-start" }} onClick={() => set("symptomList", arrToggle(p.symptomList, s.id))}>
                  <span className="box"><Ico name="check" size={12} sw={3} /></span>{L(s.label)}
                </button>
                {on && <div className="sev">{O.severity.map(lv => <button key={lv.id} className={p.severity[s.id] === lv.id ? "on" : ""} onClick={() => set("severity", { ...p.severity, [s.id]: lv.id })}>{L(lv.label)}</button>)}</div>}
              </div>
            );
          })}
        </div>
        <p className="help" style={{ marginTop: 16 }}>{T("¿Se siente bien? Puede dejarlo en blanco y continuar.", "Sentindo-se bem? Pode deixar em branco e continuar.")}</p>
      </div>
    );

    case 9: {
      const act = labelOf(O.activity, p.activity);
      const rows = [
        { step: 1, label: T("País", "País"), val: `${window.ONCO.countries[country].flag} ${L(window.ONCO.countries[country].name)}` },
        { step: 2, label: T("Sobre usted", "Sobre você"), val: `${p.name || "—"} · ${p.age} ${T("años", "anos")} · ${labelOf(O.sex, p.sex)}` },
        { step: 3, label: T("Medidas corporales", "Medidas corporais"), val: `${p.height} cm · ${window.ONCO.fmt(+p.currentWeight, 1)} kg · ${T("habitual", "habitual")} ${p.usualUnknown ? T("no sabe", "não sabe") : window.ONCO.fmt(+p.usualWeight, 1) + " kg"} · ${act}` },
        { step: 4, label: T("Cáncer y tratamiento", "Câncer e tratamento"), val: `${labelOf(O.cancerTypes, p.cancerType)} · ${T("Estadio", "Estágio")} ${labelOf(O.stages, p.stage)}${p.cancerType === "Gastric" && p.gastricPhase ? " · " + labelOf(O.gastricPhases, p.gastricPhase) : ""}${p.treatment.length ? " · " + p.treatment.map(t => labelOf(O.treatments, t)).join(", ") : ""}` },
        { step: 5, label: T("Antecedentes médicos", "Histórico médico"), val: (p.comorbidities.length ? p.comorbidities.map(id => labelOf(O.comorbidities, id)).join(", ") : T("Ninguno", "Nenhum")) + (p.medications.length ? " · " + p.medications.length + T(" medicamento(s)", " medicamento(s)") : "") },
        { step: 6, label: T("Cómo se alimenta", "Como você se alimenta"), val: `${labelOf(O.dietTypes, p.dietType)} · ${labelOf(O.cuisines, p.cuisine)} · ${labelOf(O.mealsPerDay, p.mealsPerDay)} · ${T("apetito", "apetite")} ${labelOf(O.appetite, p.appetite).toLowerCase()}` },
        { step: 7, label: T("Intolerancias", "Intolerâncias"), val: [p.lactose && T("Lactosa", "Lactose"), p.gluten && T("Gluten", "Glúten"), ...p.intolerances.map(i => labelOf(O.intolerancesStd, i))].filter(Boolean).join(", ") || T("Ninguna", "Nenhuma") },
        { step: 8, label: T("Síntomas", "Sintomas"), val: p.symptomList.length ? p.symptomList.map(id => labelOf(O.symptoms, id)).join(", ") : T("Ninguno informado", "Nenhum informado") }
      ];
      return (
        <div>
          <div className="eyebrow-sm">{T("Revisar y enviar", "Revisar e enviar")}</div>
          <h2 className="q-title">{T("Revise sus respuestas", "Confira suas respostas")}</h2>
          <p className="q-sub">{T("Corrija lo que no esté bien y envíe para que su equipo de salud lo revise.", "Corrija o que não estiver certo e envie para sua equipe de saúde revisar.")}</p>
          <div style={{ display: "grid", gap: 0, border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden" }}>
            {rows.map(r => (
              <div key={r.step} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", borderBottom: "1px solid var(--line)", background: "#fff" }}>
                <div style={{ flex: 1 }}>
                  <div className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".05em", color: "var(--muted)", marginBottom: 3 }}>{r.label}</div>
                  <div style={{ fontSize: 14, color: "var(--ink)" }}>{r.val}</div>
                </div>
                <button className="btn-text" style={{ padding: "2px 6px", fontSize: 13, color: "var(--green)", fontWeight: 600, display: "inline-flex", gap: 5, alignItems: "center" }} onClick={() => goTo(r.step)}><Ico name="pencil" size={13} />{T("Editar", "Editar")}</button>
              </div>
            ))}
          </div>
          <div className="std-disclaimer" style={{ marginTop: 18 }}><Ico name="info" size={18} /><div>{T("Su equipo de salud revisará esto antes de finalizar su plan. OncoNourish ofrece orientación nutricional de soporte: no reemplaza el consejo médico y no afirma tratar, curar ni detener el cáncer.", "Sua equipe de saúde revisará isto antes de finalizar seu plano. O OncoNourish oferece orientação nutricional de suporte: não substitui o aconselhamento médico e não afirma tratar, curar nem interromper o câncer.")}</div></div>
        </div>
      );
    }
    default: return null;
  }
}

Object.assign(window, { stepMeta, validateStep, StepContent, labelOf });
