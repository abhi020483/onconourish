/* ===== OncoNourish LATAM — clinician review + plan outputs ===== */
/* (T, L, O, labelOf come from steps.jsx — shared global scope) */

function ReviewScreen({ p, calc, gastric, onApprove, onBack }) {
  const F = window.ONCO.fmt;
  const initials = (p.name || "P").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const atRisk = calc.nutritional_risk === "AT_RISK";
  const t = calc.targets;
  return (
    <div className="review fade">
      <div className="page-head">
        <div className="kicker"><Ico name="clipboard" size={14} />{T("Revisión clínica · puerta de aprobación", "Revisão clínica · etapa de aprovação")}</div>
        <h1>{T("Revise el plan calculado", "Revise o plano calculado")}</h1>
        <p>{T("Metas determinísticas de la herramienta de cálculo — sin IA en esta capa. Confirme las alertas y apruebe para generar la tabla y las comidas del paciente.", "Metas determinísticas da ferramenta de cálculo — sem IA nesta camada. Confirme os alertas e aprove para gerar a tabela e as refeições do paciente.")}</p>
      </div>

      <div className="grid2">
        <div className="panel">
          <div className="panel-head"><h3><Ico name="user" size={18} />{T("Paciente y metas", "Paciente e metas")}</h3><span className="tagm">CALC v1.0</span></div>
          <div className="panel-body">
            <div className="psum">
              <div className="av">{initials}</div>
              <div><div className="nm">{p.name || T("Paciente sin nombre", "Paciente sem nome")}</div><div className="mt">{labelOf(O.cancerTypes, p.cancerType)} · {T("Estadio", "Estágio")} {labelOf(O.stages, p.stage)} · {p.age}/{p.sex} · {T("IMC", "IMC")} {F(calc.bmi, 1)}</div></div>
            </div>
            <div className={"risk " + (atRisk ? "at" : "ok")} style={{ marginTop: 16 }}>
              <span className="ri"><Ico name={atRisk ? "alert" : "shieldCheck"} size={22} /></span>
              <div><b>{atRisk ? T("En riesgo nutricional", "Em risco nutricional") : T("Nutricionalmente estable", "Nutricionalmente estável")}</b><span>{calc.percent_weight_loss !== null ? T(`${F(calc.percent_weight_loss, 1)} % de cambio de peso vs. habitual · `, `${F(calc.percent_weight_loss, 1)}% de variação de peso vs. habitual · `) : T("Sin historia de peso · ", "Sem histórico de peso · ")}IMC {F(calc.bmi, 1)}</span></div>
            </div>
            <div className="tiles">
              <div className="tile"><div className="tn">{t.energy_kcal_per_day}<small> kcal</small></div><div className="tl">{T("Energía / día", "Energia / dia")}</div><div className="tr">{calc.rationale.energy}</div></div>
              <div className="tile"><div className="tn">{t.protein_g_per_day}<small> g</small></div><div className="tl">{T("Proteína / día", "Proteína / dia")}</div><div className="tr">{calc.rationale.protein}</div></div>
              <div className="tile"><div className="tn">{F(t.fluid_ml_per_day / 1000, 1)}<small> L</small></div><div className="tl">{T("Líquidos / día", "Líquidos / dia")}</div><div className="tr">{calc.rationale.fluid}</div></div>
            </div>
            <details className="raw">
              <summary><Ico name="chevron" size={13} />{T("Ver salida estructurada (entrada del motor de sugerencias)", "Ver saída estruturada (entrada do motor de sugestões)")}</summary>
              <div className="json-peek"><JsonPeek calc={calc} /></div>
            </details>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head"><h3><Ico name="alert" size={18} />{T("Alertas para el clínico", "Alertas para o clínico")}</h3><span className="tagm">{calc.flags.length} {T("por confirmar", "a confirmar")}</span></div>
          <div className="panel-body">
            {calc.flags.length === 0 && (
              <div className="flagrow clean"><span className="fi"><Ico name="check" size={16} sw={2.4} /></span><div><div className="ft">{T("No se requieren ajustes", "Nenhum ajuste necessário")}</div><div className="fr">{T("Las metas siguen la guía ESPEN basal para este perfil.", "As metas seguem a diretriz ESPEN basal para este perfil.")}</div></div></div>
            )}
            <div className="flaglist">
              {calc.flags.map(f => (
                <div className="flagrow" key={f.id}><span className="fi"><Ico name="alert" size={16} /></span><div><div className="ft">{f.label}</div><div className="fr">{f.reason}</div></div></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {gastric && <GastricClinicalPanel g={gastric} />}

      <div className="approvebar">
        <div className="ap-txt"><Ico name="shieldCheck" size={20} />{T("Nada llega al paciente hasta que usted lo apruebe. Puede ajustar los datos antes.", "Nada chega ao paciente até que você aprove. Você pode ajustar os dados antes.")}</div>
        <div className="ap-act">
          <button className="btn btn-ghost" onClick={onBack}><Ico name="arrowL" size={16} />{T("Ajustar datos", "Ajustar dados")}</button>
          <button className="btn btn-primary" onClick={onApprove}><Ico name="check" size={17} sw={2.4} />{T("Aprobar y generar plan", "Aprovar e gerar plano")}</button>
        </div>
      </div>
    </div>
  );
}

function JsonPeek({ calc }) {
  const t = calc.targets;
  return (
    <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
{`{
  `}<span className="k">"bmi"</span>{": "}<span className="n">{calc.bmi}</span>{`,
  `}<span className="k">"nutritional_risk"</span>{": "}<span className="s">"{calc.nutritional_risk}"</span>{`,
  `}<span className="k">"percent_weight_loss"</span>{": "}<span className="n">{calc.percent_weight_loss === null ? "null" : calc.percent_weight_loss}</span>{`,
  `}<span className="k">"targets"</span>{": { "}<span className="k">"energy_kcal_per_day"</span>{": "}<span className="n">{t.energy_kcal_per_day}</span>{", "}<span className="k">"protein_g_per_day"</span>{": "}<span className="n">{t.protein_g_per_day}</span>{", "}<span className="k">"fluid_ml_per_day"</span>{": "}<span className="n">{t.fluid_ml_per_day}</span>{` },
  `}<span className="k">"flags"</span>{": ["}<span className="s">{calc.flags.map(f => `"${f.id}"`).join(", ")}</span>{`]
}`}
    </pre>
  );
}

function PlanScreen({ p, calc, sug, gastric, onReset, lang }) {
  const F = window.ONCO.fmt;
  const [day, setDay] = useState(0);
  const days = useMemo(() => [0, 1, 2].map(i => window.ONCO.generateDay(p, calc, i)), [p, calc, lang]);
  const d = days[day];
  const t = calc.targets;
  const first = p.name ? p.name.split(" ")[0] : null;
  const dietLab = labelOf(O.dietTypes, p.dietType), cuiLab = labelOf(O.cuisines, p.cuisine);

  return (
    <div className="plan fade">
      <div className="page-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
        <div>
          <div className="kicker"><span className="approved-pill">{T("Aprobado por el equipo de salud", "Aprovado pela equipe de saúde")}</span></div>
          <h1 style={{ marginTop: 12 }}>{first ? T(`Plan nutricional de ${first}`, `Plano nutricional de ${first}`) : T("Su plan nutricional", "Seu plano nutricional")}</h1>
          <p>{T("Cuidado de soporte", "Cuidado de suporte")} · {labelOf(O.cancerTypes, p.cancerType)} · {dietLab.toLowerCase()} · {cuiLab} · {T("adaptado a sus intolerancias y a cómo se siente.", "adaptado às suas intolerâncias e a como você se sente.")}</p>
        </div>
        <div className="plan-actions">
          <button className="btn btn-ghost" onClick={() => window.print()}><Ico name="printer" size={17} />{T("Imprimir / PDF", "Imprimir / PDF")}</button>
          <button className="btn btn-ghost" onClick={onReset}><Ico name="arrowL" size={16} />{T("Nuevo paciente", "Novo paciente")}</button>
        </div>
      </div>

      <div className="grid2">
        <div className="panel">
          <div className="panel-head"><h3><Ico name="doc" size={18} />{T("Tabla nutricional", "Tabela nutricional")}</h3><span className="tagm">{T("MARCO", "ESTRUTURA")}</span></div>
          <div className="panel-body">
            <div className="tiles" style={{ marginBottom: 18 }}>
              <div className="tile"><div className="tn">{t.energy_kcal_per_day}<small> kcal</small></div><div className="tl">{T("Energía / día", "Energia / dia")}</div></div>
              <div className="tile"><div className="tn">{t.protein_g_per_day}<small> g</small></div><div className="tl">{T("Proteína / día", "Proteína / dia")}</div></div>
              <div className="tile"><div className="tn">{F(t.fluid_ml_per_day / 1000, 1)}<small> L</small></div><div className="tl">{T("Líquidos / día", "Líquidos / dia")}</div></div>
            </div>

            <div className="sec-label"><span className="d" style={{ background: "var(--sage)" }}></span>{T("Alimentos a preferir", "Alimentos a preferir")}</div>
            <div className="foodlist" style={{ marginBottom: 16 }}>
              {sug.favour.slice(0, 7).map((f, i) => <div className="fooditem fav" key={i}><span className="fd"></span>{f.name}<span className="why">{f.why}</span></div>)}
            </div>

            <div className="sec-label"><span className="d" style={{ background: "var(--clay)" }}></span>{T("Alimentos a limitar", "Alimentos a limitar")}</div>
            <div className="foodlist" style={{ marginBottom: 16 }}>
              {sug.avoid.slice(0, 6).map((f, i) => <div className="fooditem avoid" key={i}><span className="fd"></span>{f.name}<span className="why">{f.why}</span></div>)}
            </div>

            <div className="sec-label"><span className="d" style={{ background: "var(--green)" }}></span>{T("Hidratación y suplementos", "Hidratação e suplementos")}</div>
            <div className="guidance" style={{ marginBottom: 16 }}>
              <div className="gline"><Ico name="droplet" size={17} /><span>{sug.hydration}</span></div>
              {sug.supplements.map((s, i) => <div className="gline" key={i}><Ico name="pill" size={17} /><span>{s}</span></div>)}
            </div>

            <div className="sec-label"><span className="d" style={{ background: "var(--green)" }}></span>{T("Recomendaciones", "Recomendações")}</div>
            <div className="guidance">
              {sug.dosDonts.dos.map((s, i) => <div className="gline" key={"d" + i}><Ico name="check" size={17} sw={2.3} /><span>{s}</span></div>)}
              {sug.dosDonts.donts.map((s, i) => <div className="gline" key={"x" + i} style={{ color: "var(--clay-deep)" }}><Ico name="x" size={17} sw={2.3} style={{ color: "var(--clay)" }} /><span>{s}</span></div>)}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head"><h3><Ico name="utensils" size={18} />{T("Plan de comidas diario", "Plano alimentar diário")}</h3><span className="tagm">{dietLab} · {cuiLab}</span></div>
          <div className="panel-body">
            <div className="daystrip">
              {[0, 1, 2].map(i => <button key={i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{T("Día", "Dia")} {i + 1}</button>)}
            </div>
            <div className="daybar">
              <div className="daytot">
                <span className={"pill" + (d.energyHit ? " hit" : "")}><b>{d.totalK}</b> kcal</span>
                <span className={"pill" + (d.proteinHit ? " hit" : "")}><b>{d.totalP}</b> g {T("proteína", "proteína")}</span>
              </div>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{T("meta", "meta")} {t.energy_kcal_per_day} kcal · {t.protein_g_per_day} g</span>
            </div>
            {d.meals.map((m, i) => (
              <div className="meal" key={i}>
                <div className="mt">{m.time}</div>
                <div className="mm">
                  <h6>{m.name}</h6>
                  <p>{m.desc}</p>
                  <div className="mtags">
                    {m.sub && <span className="mtag sub">{m.sub}</span>}
                    {(m.tags || []).map((tg, j) => <span className="mtag" key={j}>{tg}</span>)}
                    {(m.fortify || []).map((ff, j) => <span className="mtag forti" key={"f" + j}>+ {ff}</span>)}
                  </div>
                </div>
                <div className="mk"><b>{m.kcal}</b> kcal<br />{m.protein} g</div>
              </div>
            ))}
            <p className="est-note">{T("Valores de energía y proteína por plato: estimaciones ilustrativas, pendientes de validación por nutricionista.", "Valores de energia e proteína por prato: estimativas ilustrativas, pendentes de validação por nutricionista.")}</p>
            <details className="applied-rules">
              <summary><Ico name="chevron" size={13} />{T("¿Por qué estas comidas?", "Por que estas refeições?")} · {sug.appliedRules.length + sug.strategies.length} {T("reglas aplicadas", "regras aplicadas")}</summary>
              <div className="rulechips">
                {sug.appliedRules.map(r => <span className="rulechip" key={r.id}><b>{r.id}</b> — {r.note}</span>)}
                {sug.strategies.map(s => <span className="rulechip" key={s.id}><b>{s.id}</b> — {s.text}</span>)}
              </div>
            </details>
          </div>
        </div>
      </div>

      {gastric && <GastricDietBlock g={gastric} />}

      <div className="std-disclaimer">
        <Ico name="info" size={18} />
        <div>{T("OncoNourish brinda orientación nutricional de soporte revisada por un clínico calificado. No reemplaza el consejo médico y no afirma tratar, curar ni detener el cáncer. Las metas de energía y proteína siguen la guía ESPEN de nutrición clínica en cáncer (25–30 kcal/kg/día; proteína >1 hasta 1,5 g/kg/día).", "O OncoNourish oferece orientação nutricional de suporte revisada por um clínico qualificado. Não substitui o aconselhamento médico e não afirma tratar, curar nem interromper o câncer. As metas de energia e proteína seguem a diretriz ESPEN de nutrição clínica no câncer (25–30 kcal/kg/dia; proteína >1 até 1,5 g/kg/dia).").replace("1,5", F(1.5, 1))}</div>
      </div>
    </div>
  );
}

function GastricClinicalPanel({ g }) {
  const F = window.ONCO.fmt;
  const nrs = g.nrs, rs = g.ruleSet;
  return (
    <div className="panel gastric-panel" style={{ marginBottom: 18 }}>
      <div className="panel-head">
        <h3><Ico name="clipboard" size={18} />{T("Protocolo gástrico", "Protocolo gástrico")} · {rs.label}</h3>
        <span className="tagm">{rs.sources.join(" · ")}</span>
      </div>
      <div className="panel-body">
        <div className="grid2" style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,1.2fr)" }}>
          <div>
            <div className="sec-label"><span className="d" style={{ background: nrs.atRisk ? "var(--clay)" : "var(--sage)" }}></span>{T("Riesgo nutricional NRS-2002", "Risco nutricional NRS-2002")}</div>
            <div className={"risk " + (nrs.atRisk ? "at" : "ok")} style={{ marginTop: 6 }}>
              <span className="ri"><Ico name={nrs.atRisk ? "alert" : "shieldCheck"} size={22} /></span>
              <div><b>{T("Puntaje", "Escore")} {nrs.total} — {nrs.atRisk ? T("En riesgo (≥3): iniciar plan nutricional", "Em risco (≥3): iniciar plano nutricional") : T("Riesgo bajo (<3): retamizar semanalmente", "Risco baixo (<3): rastrear semanalmente")}</b><span>{nrs.summary}</span></div>
            </div>
            <div className="nrs-rows">
              <div className="nrs-row"><span>{T("Estado nutricional", "Estado nutricional")}</span><b>{nrs.nutr}</b><i>{nrs.nutrText}</i></div>
              <div className="nrs-row"><span>{T("Gravedad de la enfermedad", "Gravidade da doença")}</span><b>{nrs.disease}</b><i>{nrs.diseaseText}</i></div>
              <div className="nrs-row"><span>{T("Edad", "Idade")}</span><b>{nrs.age}</b><i>{nrs.ageText}</i></div>
              <div className="nrs-row"><span>{T("Ingesta oral est.", "Ingestão oral est.")}</span><b>{nrs.intakePct} %</b><i>{T("de las necesidades estimadas", "das necessidades estimadas")}</i></div>
            </div>
            <div className="gtarget">{T("Metas", "Metas")}: <b>{rs.targets.energy_kcal_per_kg[0]}–{rs.targets.energy_kcal_per_kg[1]}</b> kcal/kg · <b>{F(rs.targets.protein_g_per_kg[0], 1)}–{F(rs.targets.protein_g_per_kg[1], 1)}</b> {T("g proteína/kg", "g proteína/kg")}</div>
          </div>
          <div>
            <div className="sec-label"><span className="d" style={{ background: "var(--green)" }}></span>{T("Vía de nutrición recomendada", "Via de nutrição recomendada")}</div>
            {g.primary
              ? <div className="route-primary"><div className="rp-tag">{g.primary.route}</div><p>{g.primary.recommendation}</p></div>
              : <div className="route-primary"><p>{T("Ningún paso coincidió — revise los datos.", "Nenhuma etapa correspondeu — revise os dados.")}</p></div>}
            <div className="routesteps">
              {g.steps.map((s, i) => (
                <div className={"routestep" + (s.hit ? " match" : "") + (g.primary && s.idx === g.primary.idx ? " primary" : "")} key={i}>
                  <span className="rs-ico"><Ico name={s.hit ? "check" : "chevron"} size={13} sw={2.4} /></span>
                  <div><div className="rs-cond">{s.condition}</div><div className="rs-rec">{s.route}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid2" style={{ marginTop: 14 }}>
          <div>
            <div className="sec-label"><span className="d" style={{ background: "var(--green)" }}></span>{T("Monitoreo — laboratorio", "Monitoramento — laboratório")}</div>
            <div className="guidance">{rs.monitoring.labs.map((l, i) => <div className="gline" key={i}><Ico name="list" size={16} /><span>{l}</span></div>)}</div>
          </div>
          <div>
            <div className="sec-label"><span className="d" style={{ background: "var(--green)" }}></span>{T("Monitoreo — clínico", "Monitoramento — clínico")}</div>
            <div className="guidance">{rs.monitoring.clinical.map((l, i) => <div className="gline" key={i}><Ico name="heart" size={16} /><span>{l}</span></div>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GastricDietBlock({ g }) {
  const dp = g.ruleSet.diet_pattern;
  return (
    <div className="panel gastric-panel" style={{ marginTop: 16 }}>
      <div className="panel-head"><h3><Ico name="utensils" size={18} />{T("Plan de alimentación gástrico", "Plano alimentar gástrico")} · {g.ruleSet.label}</h3><span className="tagm">{dp.meals_per_day} {T("comidas pequeñas/día", "refeições pequenas/dia")}</span></div>
      <div className="panel-body">
        <div className="guidance" style={{ marginBottom: 14 }}>
          {dp.notes.map((n, i) => <div className="gline" key={i}><Ico name="check" size={16} sw={2.2} /><span>{n}</span></div>)}
        </div>
        <div className="gex-grid">
          {dp.food_examples.map((ex, i) => (
            <div className="gex" key={i}>
              <div className="gex-h">{ex.situation}</div>
              <ul>{ex.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ReviewScreen, PlanScreen, GastricClinicalPanel, GastricDietBlock });
