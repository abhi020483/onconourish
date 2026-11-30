# OncoNourish LATAM — design

Status: draft for approval · 2026-11-30

## Intent
Sudesh (pharma client, Africa + LATAM) reviewed the India OncoNourish demo and asked whether OneAlphaMed can build a
LATAM version for doctors and patients, aligned with each country's regulations. This build is a **pitch demo** that shows
the product localised (language, food, guidelines, per-country compliance framing) so the client can say yes to a
production engagement.

## Decided with Abhishek
| Decision | Choice |
|---|---|
| Countries | Mexico, Colombia, Argentina, Peru (Spanish) + Brazil (Portuguese) |
| Languages | Spanish (neutral LATAM) + Brazilian Portuguese, toggle in UI |
| Purpose | Pitch demo — no backend, no real patient data, visibly "pending local legal & clinical review" |
| Branding | OncoNourish, "A product of OneAlphaMed" co-brand (same as India) |
| Location | `/latam/` folder in this repo → `onconourish.onealphamed.com/latam/` |

## Goals
- Working LATAM tool: same 9-step intake → clinician approval gate → nutrition chart + day-by-day meal plan, in ES/PT.
- Country selector (MX/CO/AR/PE/BR) that switches: privacy-law consent wording, regulator named in disclaimers,
  default language, default cuisine, local food names (e.g. frijol/feijão, choclo/elote).
- LATAM meal library replacing Indian dishes, grouped by cuisine: **Mexicana, Andina (CO/PE), Brasileña, Cono Sur (AR)**.
- Guideline framing: ESPEN + ASCO kept; ICMR replaced by verified regional references (BRASPEN, FELANPE, national
  food-based dietary guidelines) — only what the research step verifies gets cited.
- LATAM landing page (ES/PT) mirroring the India overview.
- A regulatory note: what was verified (with sources) vs. what needs local legal review.

## Non-goals
- No changes to India files (`index.html`, `tool.html`, `tool/*`, `print.html`). India must keep working unchanged.
- No backend, accounts, storage, analytics, or real data processing.
- No legal opinion; no claim of regulatory clearance (ANVISA/COFEPRIS/etc.).
- No print.html equivalent for LATAM (the plan screen's browser print is enough for the demo).

## Anti-goals (failure even if it works)
- Any treat/cure/arrest claim, or wording that reads as medical advice without clinician approval.
- Citing a law, regulator rule, or guideline that wasn't verified.
- Breaking or visibly altering the India site.
- Machine-translation tone that a LATAM doctor would find sloppy in the visible demo path.

## Approaches considered
1. **`/latam/` folder with its own copies of tool files + one i18n dictionary (chosen).** India untouched; LATAM files are
   free to diverge (country logic, compliance). Cost: duplicated engine/UI code (~1.5k lines).
2. Shared engine + locale packs (refactor India into i18n strings). Less duplication, but rewrites the India code path —
   regression risk on a live client demo. Rejected for now; can be done when both versions go to production.
3. Separate repo/fork. Cleanest separation, but a second deploy/domain for a demo. Rejected.

## Design (builder's calls marked *)
**Files**
```
latam/index.html          landing page, ES/PT toggle, country chips
latam/tool.html           loads React UMD/Babel (same pinned SRI scripts as India) + latam/tool/*
latam/tool/i18n.js        dictionary {es:{…}, pt:{…}} + t(key, vars) + number formatting (decimal comma)
latam/tool/countries.js   MX/CO/AR/PE/BR: language, cuisine default, regulator, privacy law, consent text, refs
latam/tool/data.js        options, rules, LATAM dishes (bilingual names), fortifiers, symptom strategies
latam/tool/engine.js      copy of India engine; strings via t(); same constants/maths
latam/tool/gastric.js     copy; LATAM diet-pattern examples; refs swapped
latam/tool/{ui,steps,results,app}.jsx   copies wired to t() + country/lang state
latam/tool/latam.css*     small overrides only; base CSS reused from ../tool/*.css (read-only)
```
**Behaviour**
- Step 1 gains a country selector + language toggle; consent text and privacy bullets come from `countries.js`
  (data-protection law name, sensitive-health-data consent wording, "nothing leaves this browser in the demo").
- Header shows language toggle (ES/PT) at all times; country persists in URL hash* so a demo link can open in Brazil/PT.
- Clinical maths unchanged (25–30 kcal/kg, 1.0–1.5 g/kg, 30 mL/kg, NRS-2002 gastric path). Displayed numbers use the
  locale's decimal comma.
- Dishes carry `name:{es,pt}` plus regional name variants where they differ by country*; kcal/protein are illustrative
  estimates, labelled as pending dietitian validation.
- Substitutions adapted: queso fresco/requeijão → tofu; leche → bebida de soya; trigo → maíz/arroz/mandioca.
- 4 LATAM demo patients (one per cuisine, incl. one gastric post-gastrectomy case, one PT-BR case).
- Disclaimers everywhere: supportive care only; clinician approval; demo pending local legal/clinical review.

**Regulatory content**
- Verified per country by a research pass (privacy law + authority, health regulator + SaMD rule, health-advertising
  rule, regional nutrition guidelines). Output: `docs/latam-regulatory-notes.md` listing VERIFIED (with URL) vs
  NEEDS LOCAL LEGAL REVIEW. UI cites only verified items.

## Constraints
- Static GitHub Pages, no build step, React 18 UMD + Babel-standalone pinned with SRI (same as India).
- Must be served over HTTP; verified locally via the browser preview.
- No push/deploy without Abhishek's go-ahead. Commit on branch `claude/latam-c8d7b3`.

## Builder-check answers (builder's calls)
- **Diet types:** keep the 4 ranks, relabelled: Vegano · Vegetariano · Ovolactovegetariano · Omnívoro (PT: Vegano ·
  Vegetariano · Ovolactovegetariano · Onívoro). Uncovered cuisine×diet cells use the existing engine fallback (widen to all
  cuisines); no gap warning. Library sized so each cuisine has ≥2 dishes per slot at the vegetarian rank.
- **Country → cuisine default:** MX→Mexicana, CO→Andina, PE→Andina, AR→Cono Sur, BR→Brasileña. Any cuisine selectable in
  any country. Caribbean/coastal variants out of scope for the demo.
- **Translation depth:** everything the user sees is ES/PT, including engine rationale, flags, strategies and gastric route
  text. Engine/gastric strings resolve through `T(es, pt)` at call time; switching language re-runs calc. Units stay kg/cm/L;
  decimals use comma.
- **Unverified regulatory items:** UI falls back to generic wording ("ley de protección de datos personales aplicable") +
  "pending local legal review"; unverified law names appear only in the notes doc, marked UNVERIFIED.
- **Language/country state:** country change sets default language + cuisine (user can override; ES allowed in Brazil).
  `#c=br&l=pt` hash carries both; landing links pass it to the tool. Demo patients don't change with country.
- **Gastric content:** ESPEN/ESMO citations kept; ICMR lines removed; food examples rewritten LATAM. Demo patient values
  are invented and labelled as fictional demo cases.
- **CSS:** copied into `latam/tool/` so India CSS changes can't affect LATAM (and vice versa).

## Left to the builder
- Exact dish list and nutrient estimates (aim ~36 dishes, every slot × cuisine × diet type covered, plus gastric-soft set).
- Copy wording (native-quality neutral Spanish; Brazilian Portuguese).
- Visual tweaks to make LATAM feel distinct but on-brand (same palette/fonts as India).
- Whether the India landing gets a link to `/latam/` — **not** in this pass (India unchanged).
