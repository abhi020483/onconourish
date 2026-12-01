# OncoNourish LATAM: regulatory points, verified vs. pending

Prepared 2026-11-30 for the pitch demo (`/latam/`). **This is not legal advice.** Every item needs local legal review before real patients use the product. Full source list with URLs: shared research file `latam-onconourish-regulatory-research.md`.

**What the tiers mean**
- **A**: official text opened and read.
- **B**: confirmed from an excerpt on an official domain, or from several secondary sources that agree. The full text was not read.
- **C**: not verified. The UI shows only generic wording for these.

The UI names laws at law level only. It cites no article numbers that were not read in the official text.

## Data privacy (health data is sensitive personal data in all 5 countries)
| Country | What the demo says | Tier | Needs local legal review |
|---|---|---|---|
| 🇧🇷 Brazil | LGPD, Lei 13.709/2018. Sensitive data needs consent that is "específico e destacado". Authority: ANPD, now the Agência Nacional de Proteção de Dados. | A (LGPD Art. 11); B (ANPD renamed by Lei 15.352/2026) | Consent mechanism; whether the "tutela da saúde" exception (Art. 11 II f) applies when a clinician is in the loop |
| 🇲🇽 Mexico | New LFPDPPP, DOF 20/03/2025. Sensitive data needs express, written consent. Authority: Secretaría Anticorrupción y Buen Gobierno (took over INAI's role). | B | Article number (Art. 8 is unconfirmed); what the DOF 14/11/2025 reform changed; whether an e-signature or authentication flow counts as "written" |
| 🇦🇷 Argentina | Ley 25.326. Consent must be free, express and informed. No one can be forced to provide sensitive data. Authority: AAIP. | A | Status of the reform bill (re-filed 16/07/2026); health-professional exception (Art. 8) |
| 🇨🇴 Colombia | Ley Estatutaria 1581/2012. Sensitive data needs explicit authorization, and the person must be told they are not obliged to give it. Authority: SIC. | B | Implementing regulations of Ley 1581 (not researched, tier C); international data transfer |
| 🇵🇪 Peru | Ley 29733 and D.S. 016-2024-JUS (in force 31/03/2025). Sensitive data needs written consent (e-signature accepted). Authority: ANPD within MINJUSDH. | B | Data-protection officer, impact assessment, and cross-border hosting under the new regulation |

## Health regulator / software as a medical device (SaMD)
| Country | Point | Tier |
|---|---|---|
| Brazil | ANVISA RDC 657/2022 (SaMD), together with RDC 751/2022 | B. Whether a 2026 revision replaced it: **C** |
| Mexico | COFEPRIS: medical devices need a registro sanitario; NOM-241-SSA1-2025 covers software | B (partial); no specific SaMD guidance found |
| Colombia | INVIMA: Decreto 4725/2005 includes software in the device definition | B. Status of the replacement decree: **C** |
| Argentina | ANMAT: Disp. 9688/2019 (SaMD); Disp. 64/2025 (MERCOSUR GMC 25/21) | B |
| Peru | DIGEMID: D.S. 003-2020-SA classes standalone software as an active device | B. Whether still current: **C** |

**What this means for the product.** In all five countries, whether software is regulated depends on its intended use. The demo describes itself as "supportive nutritional guidance reviewed by a clinician; does not diagnose or treat". Local counsel or a regulatory consultant must confirm whether that wording keeps it outside SaMD classification. The **gastric NRS-2002 / nutrition-route panel** (decision support for clinicians) carries the highest classification risk.

## Health advertising and claims
| Country | Point | Tier |
|---|---|---|
| Argentina | ANMAT Disp. 4059/2025 replaces Disp. 4980/2005 (repealed). Art. 5.2 bans attributing therapeutic or preventive properties that are not authorized. | A |
| Mexico | Reglamento de la LGS en Materia de Publicidad: no therapeutic or preventive qualities a product does not have | B (article not pinned) |
| Brazil | CFM Res. 2.336/2023 (no promised results, no endorsing food products); CFN Code of Ethics 599/2018; ANVISA RDC 96/2008 (medicines) | B |
| Colombia | Res. 810/2021, amended by Res. 2492/2022 (health claims), enforced by INVIMA | B |
| Peru | INDECOPI: misleading advertising | **C** |

How the demo applies this: no treat, cure or arrest claim anywhere; a supportive-care disclaimer on every screen; nothing reaches the patient until a clinician approves it; regulator names appear only on the landing compliance section, never as an endorsement on patient screens.

## Clinical references cited in the UI (all verified on PubMed or official sites)
- ESPEN: Arends 2017 (Clin Nutr 36:11-48); Muscaritoli 2021 (Clin Nutr 40:2898-2913); ESPEN Surgery Update 2025.
- ASCO cachexia: Roeland 2020 (JCO 38:2438-2453), with the 2023 rapid update.
- BRASPEN 2019 (BRASPEN J 34 Supl 1:2-32).
- FELANPE Declaración de Cartagena 2019 (Nutr Hosp 36:974-980). FELANPE has **no oncology guideline**, so the demo does not claim one.
- Landing "Guías latinoamericanas" section. Each item was verified against its source:
  - **INCA Consenso Nacional de Nutrição Oncológica 2nd ed. (2015).** Quadro 7: screening. Quadro 8: energy 25–30 kcal/kg, protein 1.0–2.0 g/kg by stress. Tier A, official PDF via the Wayback Machine.
  - **BRASPEN 2019.** Screening within 24–48 h. Energy and protein tables. Oral supplements. Immunonutrition 5–7 days before surgery. Tier A, official separata.
  - **LASOMO, Fuchs-Tarlovsky 2022.** Nutr Cancer 74:2479-88, PMID 34930068. 59.1% malnutrition, n=1,842, 52 centres, 10 countries. Tier A, abstract. The participating countries are not listed, so the page does not name them.
  - **FELANPE Cartagena 2019.** Right to nutritional care, including cultural acceptability. Paraphrased. Tier A citation; the wording was checked against the authors' reprint (Rev Cubana Aliment Nutr 2020).
  - **INCan Mexico, Serna-Thomé 2018.** Rev Invest Clin 70:136-146, PMID 29943769. An expert review, not a guideline. Tier A, abstract.
  - **Divergence shown on the page:** INCA allows 1.0–1.2 g/kg protein when treatment is uncomplicated; the tool starts at 1.2 (ESPEN).
  - **Gap shown on the page:** no national oncology-nutrition guideline was identified for MX/CO/AR/PE. The page says "not identified", not "none exists".
- National dietary guidelines: Brazil 2014, Mexico 2025 (2nd ed.), Colombia GABA 2015/16, Argentina GAPA 2016, Peru 2019. These are cited on the landing page only.
- ICMR (India) has been removed from everything under `/latam/`.

## Imagery
- Landing cover photo: Magnific free-licence stock ("Senior woman eating front view", real photo, not AI-generated), shown with a "Foto ilustrativa con modelos / com modelos" caption and credited in the footer. Provenance: `latam/images/cover-patient-meal.webp.json`. The model is not a patient; confirm the free licence terms (attribution, no implied endorsement) are acceptable for a pharma-sponsored pitch, or license a premium/editorial image before production.
- Sponsor branding: the Hetero logo appears on the landing page and on every tool screen, labelled "Iniciativa educativa de Hetero / Iniciativa educacional da Hetero", next to OneAlphaMed as the technology provider. The logo file is the red Hetero corporate mark from OneAlphaMed's partner assets. Before production: confirm the logo version and the sponsor wording with Hetero brand and compliance, and confirm with each country's counsel whether a pharma logo on patient-facing screens is allowed (most codes require sponsor disclosure but forbid product promotion).

## Still needed before production
1. Local legal sign-off per country: consent mechanism, privacy notice text, hosting and cross-border transfer, and data retention.
2. SaMD intended-use opinion, above all for the gastric decision-support panel.
3. Dietitian validation of all ~60 dishes (kcal and protein are labelled as illustrative estimates) and of the LATAM food examples.
4. Native-speaker clinical copy review, both ES and PT-BR (neutral Spanish uses "usted"; Argentina may prefer "vos").
5. Confirm whether the Mexico Nov-2025 reform and the Brazil ANVISA 2026 SaMD agenda change anything above.
