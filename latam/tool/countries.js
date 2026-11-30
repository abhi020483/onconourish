/* ===== OncoNourish LATAM — per-country configuration =====
 * Drives: default language, number locale, default cuisine, privacy/consent wording,
 * and the regulatory context shown on the landing page.
 *
 * Source tiers (see docs/latam-regulatory-notes.md):
 *   "primary"  = official text opened and read
 *   "snippet"  = official-domain search excerpt / several concordant sources
 * Only LAW-LEVEL names are shown in the UI (no unread article numbers).
 * Nothing here is legal advice; every item is pending local legal review.
 */
window.ONCO = window.ONCO || {};

ONCO.countries = {
  mx: {
    id: "mx", flag: "🇲🇽", name: { es: "México", pt: "México" },
    lang: "es", locale: "es-MX", cuisine: "mx",
    privacy: {
      law: { es: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (nueva ley, DOF 20/03/2025)", pt: "Lei Federal de Proteção de Dados Pessoais em Posse de Particulares (nova lei, DOF 20/03/2025)" },
      short: "LFPDPPP 2025",
      authority: { es: "Secretaría Anticorrupción y Buen Gobierno (asumió las funciones del INAI)", pt: "Secretaría Anticorrupción y Buen Gobierno (assumiu as funções do INAI)" },
      consent: { es: "consentimiento expreso y por escrito para datos sensibles (salud)", pt: "consentimento expresso e por escrito para dados sensíveis (saúde)" },
      tier: "snippet"
    },
    health: { regulator: "COFEPRIS", note: { es: "Software con finalidad médica puede requerir registro sanitario como dispositivo médico.", pt: "Software com finalidade médica pode exigir registro sanitário como dispositivo médico." }, tier: "snippet" },
    ads: { es: "Reglamento de la Ley General de Salud en Materia de Publicidad: no atribuir cualidades terapéuticas o preventivas que un producto no tiene.", pt: "Regulamento da Lei Geral de Saúde em Matéria de Publicidade: não atribuir qualidades terapêuticas ou preventivas que o produto não tem.", tier: "snippet" },
    dietGuide: { title: "Guías Alimentarias Saludables y Sostenibles para la Población Mexicana (2.ª ed., 2025)", tier: "snippet" }
  },
  co: {
    id: "co", flag: "🇨🇴", name: { es: "Colombia", pt: "Colômbia" },
    lang: "es", locale: "es-CO", cuisine: "andean",
    privacy: {
      law: { es: "Ley Estatutaria 1581 de 2012 (Protección de Datos Personales)", pt: "Lei Estatutária 1581 de 2012 (Proteção de Dados Pessoais)" },
      short: "Ley 1581/2012",
      authority: { es: "Superintendencia de Industria y Comercio (SIC)", pt: "Superintendencia de Industria y Comercio (SIC)" },
      consent: { es: "autorización explícita para datos sensibles; el titular no está obligado a autorizarlos", pt: "autorização explícita para dados sensíveis; o titular não é obrigado a autorizá-los" },
      tier: "snippet"
    },
    health: { regulator: "INVIMA", note: { es: "El Decreto 4725 de 2005 incluye el software en la definición de dispositivo médico.", pt: "O Decreto 4725 de 2005 inclui software na definição de dispositivo médico." }, tier: "snippet" },
    ads: { es: "Res. 810/2021 (mod. Res. 2492/2022) restringe declaraciones de salud; vigilancia del INVIMA.", pt: "Res. 810/2021 (mod. Res. 2492/2022) restringe alegações de saúde; fiscalização do INVIMA.", tier: "snippet" },
    dietGuide: { title: "Guías Alimentarias Basadas en Alimentos para la población colombiana mayor de 2 años (ICBF, 2015/2016)", tier: "snippet" }
  },
  ar: {
    id: "ar", flag: "🇦🇷", name: { es: "Argentina", pt: "Argentina" },
    lang: "es", locale: "es-AR", cuisine: "southcone",
    privacy: {
      law: { es: "Ley 25.326 de Protección de los Datos Personales", pt: "Lei 25.326 de Proteção de Dados Pessoais" },
      short: "Ley 25.326",
      authority: { es: "Agencia de Acceso a la Información Pública (AAIP)", pt: "Agencia de Acceso a la Información Pública (AAIP)" },
      consent: { es: "consentimiento libre, expreso e informado; nadie puede ser obligado a proporcionar datos sensibles", pt: "consentimento livre, expresso e informado; ninguém pode ser obrigado a fornecer dados sensíveis" },
      tier: "primary"
    },
    health: { regulator: "ANMAT", note: { es: "La Disp. 9688/2019 define el software como producto médico (SaMD).", pt: "A Disp. 9688/2019 define software como produto médico (SaMD)." }, tier: "snippet" },
    ads: { es: "Disp. ANMAT 4059/2025 (deroga la 4980/2005): prohíbe atribuir propiedades terapéuticas o preventivas no autorizadas.", pt: "Disp. ANMAT 4059/2025 (revoga a 4980/2005): proíbe atribuir propriedades terapêuticas ou preventivas não autorizadas.", tier: "primary" },
    dietGuide: { title: "Guías Alimentarias para la Población Argentina (2016; Res. 693/2019)", tier: "snippet" }
  },
  pe: {
    id: "pe", flag: "🇵🇪", name: { es: "Perú", pt: "Peru" },
    lang: "es", locale: "es-PE", cuisine: "andean",
    privacy: {
      law: { es: "Ley 29733 de Protección de Datos Personales y su Reglamento (D.S. 016-2024-JUS)", pt: "Lei 29733 de Proteção de Dados Pessoais e seu Regulamento (D.S. 016-2024-JUS)" },
      short: "Ley 29733",
      authority: { es: "Autoridad Nacional de Protección de Datos Personales (MINJUSDH)", pt: "Autoridad Nacional de Protección de Datos Personales (MINJUSDH)" },
      consent: { es: "consentimiento por escrito para datos sensibles (admite firma electrónica)", pt: "consentimento por escrito para dados sensíveis (admite assinatura eletrônica)" },
      tier: "snippet"
    },
    health: { regulator: "DIGEMID", note: { es: "El D.S. 003-2020-SA clasifica el software independiente como dispositivo médico activo.", pt: "O D.S. 003-2020-SA classifica o software independente como dispositivo médico ativo." }, tier: "snippet" },
    ads: { es: "INDECOPI fiscaliza la publicidad engañosa en salud (norma específica pendiente de verificación).", pt: "O INDECOPI fiscaliza publicidade enganosa em saúde (norma específica pendente de verificação).", tier: "unverified" },
    dietGuide: { title: "Guías Alimentarias para la Población Peruana (R.M. 1353-2018/MINSA, 2019)", tier: "snippet" }
  },
  br: {
    id: "br", flag: "🇧🇷", name: { es: "Brasil", pt: "Brasil" },
    lang: "pt", locale: "pt-BR", cuisine: "br",
    privacy: {
      law: { es: "Lei Geral de Proteção de Dados — LGPD (Lei 13.709/2018)", pt: "Lei Geral de Proteção de Dados — LGPD (Lei 13.709/2018)" },
      short: "LGPD",
      authority: { es: "Agência Nacional de Proteção de Dados (ANPD)", pt: "Agência Nacional de Proteção de Dados (ANPD)" },
      consent: { es: "consentimiento específico y destacado para datos personales sensibles (salud)", pt: "consentimento específico e destacado para dados pessoais sensíveis (saúde)" },
      tier: "primary"
    },
    health: { regulator: "ANVISA", note: { es: "La RDC 657/2022 regula el software como dispositivo médico (SaMD).", pt: "A RDC 657/2022 regula software como dispositivo médico (SaMD)." }, tier: "snippet" },
    ads: { es: "Res. CFM 2.336/2023 y Código de Ética CFN 599/2018: sin promesa de resultados ni respaldo a productos alimentarios.", pt: "Res. CFM 2.336/2023 e Código de Ética CFN 599/2018: sem promessa de resultados nem endosso de produtos alimentícios.", tier: "snippet" },
    dietGuide: { title: "Guia Alimentar para a População Brasileira (2.ª ed., 2014)", tier: "snippet" }
  }
};

ONCO.countryOrder = ["mx", "co", "ar", "pe", "br"];

/* International + regional references cited in the UI (all verified — see notes) */
ONCO.references = [
  { short: "ESPEN 2017", full: "Arends J et al. ESPEN guidelines on nutrition in cancer patients. Clin Nutr 2017;36(1):11-48." },
  { short: "ESPEN 2021", full: "Muscaritoli M et al. ESPEN practical guideline: Clinical Nutrition in cancer. Clin Nutr 2021;40(5):2898-2913." },
  { short: "ASCO 2020/2023", full: "Roeland EJ et al. Management of Cancer Cachexia: ASCO Guideline. J Clin Oncol 2020;38(21):2438-2453; rapid update 2023;41(25):4178-4179." },
  { short: "BRASPEN 2019", full: "Diretriz BRASPEN de Terapia Nutricional no Paciente com Câncer. BRASPEN J 2019;34(Supl 1):2-32." },
  { short: "FELANPE 2019", full: "Declaración de Cartagena — derecho al cuidado nutricional (FELANPE). Nutr Hosp 2019;36(4):974-980." }
];
