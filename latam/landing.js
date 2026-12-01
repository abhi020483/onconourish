/* ===== OncoNourish LATAM — landing page i18n + country cards ===== */
(function () {
  const ONCO = window.ONCO;
  const D = {
    nav_approach: ["Enfoque", "Abordagem"], nav_how: ["Cómo funciona", "Como funciona"], nav_countries: ["Países", "Países"],
    nav_engine: ["Motor", "Motor"], nav_safety: ["Cumplimiento", "Conformidade"], nav_cta: ["Abrir la herramienta", "Abrir a ferramenta"],
    hero_eyebrow: ["Prescrito por el clínico · Cuidado de soporte · LATAM", "Prescrito pelo clínico · Cuidado de suporte · LATAM"],
    hero_h1: ["Nutrición que ayuda a los pacientes a <em>tolerar el tratamiento</em>.", "Nutrição que ajuda os pacientes a <em>tolerar o tratamento</em>."],
    hero_lede: ["OncoNourish convierte el perfil clínico de un paciente oncológico en una tabla nutricional y menús diarios con comida mexicana, andina, brasileña y del Cono Sur — con reglas clínicas auditables, revisados y aprobados por su equipo de salud.", "O OncoNourish transforma o perfil clínico de um paciente oncológico em uma tabela nutricional e cardápios diários com comida brasileira, mexicana, andina e do Cone Sul — com regras clínicas auditáveis, revisados e aprovados pela equipe de saúde."],
    hero_cta: ["Probar la demo en vivo", "Experimentar a demo"], hero_cta2: ["Ver los 5 países", "Ver os 5 países"],
    hero_disclaimer: ["Solo cuidado de soporte — no reemplaza el consejo médico. Sin afirmaciones de tratar, curar o detener el cáncer.", "Apenas cuidado de suporte — não substitui o aconselhamento médico. Sem alegações de tratar, curar ou interromper o câncer."],
    pl_sponsor: ["Iniciativa educativa de", "Iniciativa educacional da"],
    pl_tech: ["Tecnología", "Tecnologia"],
    ft_sponsor: ["Iniciativa educativa de Hetero", "Iniciativa educacional da Hetero"],
    photo_cap: ["Foto ilustrativa con modelos", "Foto ilustrativa com modelos"],
    ft_photo: ["Foto de portada: <a href=\"https://www.magnific.com/free-photo/senior-woman-eating-front-view_32500565.htm\" target=\"_blank\" rel=\"noopener\">Magnific</a> (licencia gratuita, con atribución)", "Foto de capa: <a href=\"https://www.magnific.com/free-photo/senior-woman-eating-front-view_32500565.htm\" target=\"_blank\" rel=\"noopener\">Magnific</a> (licença gratuita, com atribuição)"],
    float_why: ["Cada regla muestra el «por qué»", "Cada regra mostra o «porquê»"], float_rule: ["Aprobado por el clínico", "Aprovado pelo clínico"], float_rule_s: ["antes de llegar al paciente", "antes de chegar ao paciente"],
    card_sub: ["Colorrectal · Estadio III · Capecitabina", "Colorretal · Estágio III · Capecitabina"], card_approved: ["Aprobado", "Aprovado"],
    card_protein: ["Proteína", "Proteína"], card_energy: ["Energía", "Energia"], card_fluids: ["Líquidos", "Líquidos"],
    card_fav: ["Alimentos a preferir", "Alimentos a preferir"], card_avoid: ["Alimentos a limitar", "Alimentos a limitar"],
    card_fav_items: [["Frijoles y lentejas", "Huevo", "Yogur deslactosado", "Quinua", "Caldo de pollo"], ["Feijão e lentilha", "Ovo", "Iogurte sem lactose", "Quinoa", "Canja"]],
    card_avoid_items: [["Comida callejera", "Quesos sin pasteurizar", "Toronja"], ["Comida de rua", "Queijos não pasteurizados", "Toranja"]],
    trust_label: ["Reglas: ESPEN y ASCO · Contexto regional", "Regras: ESPEN e ASCO · Contexto regional"],
    trust_items: [["ESPEN oncología (reglas)", "ASCO caquexia (reglas)", "BRASPEN 2019 (contexto)", "FELANPE · Cartagena (contexto)", "Guías alimentarias nacionales (contexto)"], ["ESPEN oncologia (regras)", "ASCO caquexia (regras)", "BRASPEN 2019 (contexto)", "FELANPE · Cartagena (contexto)", "Guias alimentares nacionais (contexto)"]],
    pos_eyebrow: ["El posicionamiento", "O posicionamento"],
    pos_quote: ["OncoNourish ayuda a que los pacientes estén <span class=\"hl\">nutridos y con fuerza suficiente</span> para completar su tratamiento — no trata, no cura ni detiene la enfermedad.", "O OncoNourish ajuda os pacientes a ficarem <span class=\"hl\">nutridos e fortes o suficiente</span> para completar o tratamento — não trata, não cura nem interrompe a doença."],
    c1_h: ["Qué hace", "O que faz"], c1_p: ["Mantiene el estado nutricional, maneja efectos secundarios con la dieta y apoya metas de proteína y energía durante la terapia.", "Mantém o estado nutricional, maneja efeitos colaterais com a dieta e apoia metas de proteína e energia durante a terapia."],
    c2_h: ["Quién decide", "Quem decide"], c2_p: ["El oncólogo/a o nutricionista revisa y aprueba cada plan. El paciente recibe una tabla de solo lectura avalada por su equipo.", "O oncologista ou nutricionista revisa e aprova cada plano. O paciente recebe uma tabela somente leitura validada pela equipe."],
    c3_h: ["Lo que nunca afirmará", "O que nunca afirmará"], c3_p: ["Ninguna afirmación de que un alimento trate, cure, reduzca o detenga el cáncer — en línea con las normas de publicidad sanitaria de cada país.", "Nenhuma alegação de que um alimento trate, cure, reduza ou interrompa o câncer — em linha com as normas de publicidade em saúde de cada país."],
    how_eyebrow: ["El flujo", "O fluxo"], how_h2: ["Del perfil clínico a <em>un plan aprobado</em> que el paciente puede seguir.", "Do perfil clínico a <em>um plano aprovado</em> que o paciente pode seguir."],
    how_p: ["El clínico controla todo el flujo. Ninguna decisión médica se toma sin el equipo de salud.", "O clínico controla todo o fluxo. Nenhuma decisão médica é tomada sem a equipe de saúde."],
    f1_a: ["Paciente / clínico", "Paciente / clínico"], f1_h: ["País e ingreso", "País e cadastro"], f1_p: ["Elige el país (aviso de privacidad aplicable) y completa un formulario de 9 pasos: medidas, cáncer y tratamiento, comorbilidades, dieta, intolerancias y síntomas.", "Escolhe o país (aviso de privacidade aplicável) e preenche um formulário de 9 etapas: medidas, câncer e tratamento, comorbidades, dieta, intolerâncias e sintomas."],
    f2_a: ["Motor", "Motor"], f2_h: ["Calcular", "Calcular"], f2_p: ["Reglas deterministas fijan energía, proteína y líquidos, alertas clínicas y — en cáncer gástrico — NRS-2002 y la vía de nutrición.", "Regras determinísticas definem energia, proteína e líquidos, alertas clínicos e — no câncer gástrico — NRS-2002 e a via de nutrição."],
    f3_a: ["Clínico", "Clínico"], f3_h: ["Revisar y aprobar", "Revisar e aprovar"], f3_p: ["Revisa metas y alertas con su justificación, ajusta si hace falta y aprueba. Nada llega al paciente sin aprobación.", "Revisa metas e alertas com sua justificativa, ajusta se necessário e aprova. Nada chega ao paciente sem aprovação."], f3_gate: ["Paso de aprobación", "Etapa de aprovação"],
    f4_a: ["Paciente", "Paciente"], f4_h: ["Seguir e imprimir", "Seguir e imprimir"], f4_p: ["El paciente ve su tabla y comidas diarias en su idioma, o se lleva un PDF imprimible.", "O paciente vê sua tabela e refeições diárias no seu idioma, ou leva um PDF para imprimir."],
    ct_eyebrow: ["Localización por país", "Localização por país"], ct_h2: ["Cinco países, <em>dos idiomas</em>, un mismo estándar clínico.", "Cinco países, <em>dois idiomas</em>, um mesmo padrão clínico."],
    ct_p: ["Cada país define el idioma por defecto, el formato numérico, la cocina sugerida y el aviso de privacidad. La lógica clínica es la misma en todos.", "Cada país define o idioma padrão, o formato numérico, a culinária sugerida e o aviso de privacidade. A lógica clínica é a mesma em todos."],
    nav_guides: ["Guías", "Diretrizes"],
    gl_h2: ["Lo que dicen las <em>guías latinoamericanas</em>.", "O que dizem as <em>diretrizes latino-americanas</em>."],
    gl_p: ["OncoNourish calcula con ESPEN y ASCO. Las referencias de la región coinciden en lo esencial y señalan dónde el clínico debe ajustar.", "O OncoNourish calcula com ESPEN e ASCO. As referências da região concordam no essencial e apontam onde o clínico deve ajustar."],
    gl_cap: ["de {1842} pacientes con cáncer en 52 centros de 10 países latinoamericanos estaban desnutridos (Valoración Global Subjetiva B + C).", "de {1842} pacientes com câncer em 52 centros de 10 países latino-americanos estavam desnutridos (Avaliação Subjetiva Global B + C)."],
    gl_note: ["<strong>Nota clínica.</strong> El INCA admite {1.0}–{1.2} g/kg de proteína en tratamiento sin complicaciones; OncoNourish parte de {1.2} g/kg (ESPEN). En México, Colombia, Argentina y Perú no identificamos guías nacionales de nutrición oncológica; existen protocolos y revisiones institucionales (p. ej., INC Colombia, INCan México).", "<strong>Nota clínica.</strong> O INCA admite {1.0}–{1.2} g/kg de proteína no tratamento sem complicações; o OncoNourish parte de {1.2} g/kg (ESPEN). No México, Colômbia, Argentina e Peru não identificamos diretrizes nacionais de nutrição oncológica; há protocolos e revisões institucionais (p. ex., INC Colômbia, INCan México)."],
    gl_in: ["En OncoNourish:", "No OncoNourish:"],
    key_h: ["Cómo leer estas fichas", "Como ler estas fichas"],
    ct_note_label: ["Estado regulatorio", "Status regulatório"],
    ct_note: ["Demostración comercial. Las referencias normativas se verificaron en fuentes oficiales o secundarias concordantes (nov. 2026) y <strong>están pendientes de revisión legal local</strong> antes de cualquier uso con pacientes reales.", "Demonstração comercial. As referências normativas foram verificadas em fontes oficiais ou secundárias concordantes (nov. 2026) e <strong>estão pendentes de revisão jurídica local</strong> antes de qualquer uso com pacientes reais."],
    k_lang: ["Idioma", "Idioma"], k_cuisine: ["Cocina", "Culinária"], k_privacy: ["Privacidad", "Privacidade"], k_authority: ["Autoridad", "Autoridade"],
    k_health: ["Regulador sanitario", "Regulador sanitário"], k_ads: ["Publicidad en salud", "Publicidade em saúde"], k_guide: ["Guía alimentaria", "Guia alimentar"], k_open: ["Abrir demo", "Abrir demo"],
    tier_primary: ["Texto oficial revisado", "Texto oficial revisado"], tier_snippet: ["Verificado en fuentes oficiales/secundarias", "Verificado em fontes oficiais/secundárias"], tier_unverified: ["Por verificar", "A verificar"],
    en_eyebrow: ["Arquitectura del motor", "Arquitetura do motor"], en_h2: ["Primero, reglas auditables. <em>Sin IA en la capa clínica.</em>", "Primeiro, regras auditáveis. <em>Sem IA na camada clínica.</em>"],
    en_p: ["Las decisiones clínicas viven en reglas editables y basadas en evidencia. La biblioteca de comidas las traduce a platos locales — nunca inventa afirmaciones clínicas.", "As decisões clínicas ficam em regras editáveis e baseadas em evidências. A biblioteca de refeições as traduz em pratos locais — nunca inventa alegações clínicas."],
    l1_tag: ["Capa 1 · Motor de reglas", "Camada 1 · Motor de regras"], l1_h: ["Evidencia, codificada", "Evidência, codificada"],
    l1_p: ["Guía ESPEN / ASCO como configuración explícita y auditable: metas de energía, proteína y líquidos, alertas para el clínico, tope renal y ruta gástrica NRS-2002. Editable por un asesor clínico.", "Diretrizes ESPEN / ASCO como configuração explícita e auditável: metas de energia, proteína e líquidos, alertas para o clínico, limite renal e via gástrica NRS-2002. Editável por um assessor clínico."],
    l2_tag: ["Capa 2 · Biblioteca LATAM", "Camada 2 · Biblioteca LATAM"], l2_h: ["Local, accesible, bilingüe", "Local, acessível, bilíngue"],
    l2_p: ["Más de 60 platos caseros en 4 cocinas regionales, en español y portugués, cada uno con etiquetas de textura, fibra, IG y alérgenos.", "Mais de 60 pratos caseiros em 4 culinárias regionais, em espanhol e português, cada um com etiquetas de textura, fibra, IG e alérgenos."],
    l2_items: [["Sustitutos sin lactosa (deslactosados) y sin gluten (maíz, arroz, quinua, tapioca)", "Filtra intolerancias (lactosa, gluten, frutos secos, soya, huevo, pescado, mariscos) y síntomas; otras alergias las revisa el clínico", "Valores por plato marcados como estimaciones pendientes de nutricionista"], ["Substitutos sem lactose e sem glúten (milho, arroz, quinoa, tapioca)", "Filtra intolerâncias (lactose, glúten, oleaginosas, soja, ovo, peixe, frutos do mar) e sintomas; outras alergias são revisadas pelo clínico", "Valores por prato marcados como estimativas pendentes de nutricionista"]],
    tr_1: ["Perfil", "Perfil"], tr_2: ["Regla", "Regra"], tr_3: ["Recomendación", "Recomendação"], tr_4: ["Menú", "Cardápio"],
    tr_cap: ["<strong>Trazabilidad completa.</strong> Cada recomendación enlaza con la regla que la produjo, para que el clínico vea siempre el <em>por qué</em>.", "<strong>Rastreabilidade completa.</strong> Cada recomendação está ligada à regra que a gerou, para que o clínico sempre veja o <em>porquê</em>."],
    out_eyebrow: ["Dos resultados, una entrega", "Dois resultados, uma entrega"], out_h2: ["Una tabla nutricional <em>y</em> menús diarios.", "Uma tabela nutricional <em>e</em> cardápios diários."],
    out_p: ["Generados juntos, revisados juntos e imprimibles en un PDF que el clínico entrega al paciente.", "Gerados juntos, revisados juntos e impressos em um PDF que o clínico entrega ao paciente."],
    o1_title: ["Tabla nutricional", "Tabela nutricional"], o1_fav: ["Preferir", "Preferir"], o1_avoid: ["Limitar", "Limitar"],
    o1_fav_items: [["Legumbres bien cocidas", "Huevo y pollo", "Lácteos deslactosados", "Comidas pequeñas y frecuentes"], ["Leguminosas bem cozidas", "Ovo e frango", "Laticínios sem lactose", "Refeições pequenas e frequentes"]],
    o1_avoid_items: [["Comida cruda o callejera", "Toronja (interacción)", "Muy picante o ácido", "Lácteos sin pasteurizar"], ["Comida crua ou de rua", "Toranja (interação)", "Muito picante ou ácido", "Laticínios não pasteurizados"]],
    o1_h: ["Tabla nutricional", "Tabela nutricional"], o1_p: ["El marco: preferir / limitar, metas de proteína y energía, hidratación, suplementos y recomendaciones — según tratamiento y comorbilidades.", "A estrutura: preferir / limitar, metas de proteína e energia, hidratação, suplementos e recomendações — conforme tratamento e comorbidades."],
    o2_title: ["Menú diario · Día 1", "Cardápio diário · Dia 1"], o2_tag: ["Omnívoro · Mexicana", "Onívoro · Mexicana"],
    o2_h: ["Menús diarios", "Cardápios diários"], o2_p: ["Comidas concretas día por día, con comida local y adaptadas a las intolerancias exactas del paciente.", "Refeições concretas dia a dia, com comida local e adaptadas às intolerâncias exatas do paciente."],
    sf_eyebrow: ["Seguridad y cumplimiento", "Segurança e conformidade"], sf_h2: ["Diseñado como <em>cuidado de soporte</em>, con salvaguardas firmes.", "Projetado como <em>cuidado de suporte</em>, com salvaguardas firmes."],
    sf_p: ["Los datos de salud son datos sensibles en los cinco países. Estas son exigencias del producto, no opciones.", "Dados de saúde são dados sensíveis nos cinco países. Estas são exigências do produto, não opções."],
    s1_h: ["Puerta de aprobación clínica", "Etapa de aprovação clínica"], s1_p: ["Ningún plan llega al paciente sin la revisión y aprobación del oncólogo/a o nutricionista.", "Nenhum plano chega ao paciente sem revisão e aprovação do oncologista ou nutricionista."],
    s2_h: ["Sin afirmaciones terapéuticas", "Sem alegações terapêuticas"], s2_p: ["Aviso visible en cada pantalla e impresión. Alineado con la prohibición de atribuir propiedades terapéuticas no autorizadas (p. ej. Disp. ANMAT 4059/2025, Reglamento de Publicidad de la LGS en México, Res. CFM 2.336/2023).", "Aviso visível em cada tela e impressão. Alinhado à proibição de atribuir propriedades terapêuticas não autorizadas (ex.: Disp. ANMAT 4059/2025, Regulamento de Publicidade da LGS no México, Res. CFM 2.336/2023)."],
    s3_h: ["Consentimiento según cada ley", "Consentimento conforme cada lei"], s3_p: ["Aviso de privacidad por país (LGPD, LFPDPPP 2025, Ley 25.326, Ley 1581, Ley 29733). La demo no guarda ni envía datos; producción definirá el mecanismo de consentimiento con asesoría local.", "Aviso de privacidade por país (LGPD, LFPDPPP 2025, Lei 25.326, Lei 1581, Lei 29733). A demo não salva nem envia dados; a produção definirá o mecanismo de consentimento com assessoria local."],
    s4_h: ["Uso previsto acotado", "Uso pretendido delimitado"], s4_p: ["Orientación nutricional de soporte revisada por un clínico: no diagnostica ni trata. Su clasificación como software dispositivo médico (ANVISA, COFEPRIS, INVIMA, ANMAT, DIGEMID) depende de esta redacción y debe confirmarse localmente.", "Orientação nutricional de suporte revisada por um clínico: não diagnostica nem trata. Sua classificação como software dispositivo médico (ANVISA, COFEPRIS, INVIMA, ANMAT, DIGEMID) depende desta redação e deve ser confirmada localmente."],
    dc_h: ["El aviso permanente", "O aviso permanente"], dc_p: ["OncoNourish ofrece únicamente orientación nutricional de soporte. No sustituye el consejo, diagnóstico ni tratamiento médico profesional. No trata, no cura ni detiene el cáncer. Siga siempre las indicaciones de su equipo de salud.", "O OncoNourish oferece apenas orientação nutricional de suporte. Não substitui aconselhamento, diagnóstico ou tratamento médico profissional. Não trata, não cura nem interrompe o câncer. Siga sempre as orientações da sua equipe de saúde."],
    dc_rule: ["// visible en cada pantalla e impresión", "// visível em cada tela e impressão"],
    refs_h: ["Referencias · reglas: ESPEN, ASCO · contexto regional: BRASPEN, FELANPE", "Referências · regras: ESPEN, ASCO · contexto regional: BRASPEN, FELANPE"],
    cta_eyebrow: ["Listo para probar", "Pronto para testar"], cta_h2: ["Pacientes bien nutridos<br/>en cada ciclo.", "Pacientes bem nutridos<br/>a cada ciclo."],
    cta_p: ["Vea OncoNourish de principio a fin con casos ficticios de México, Colombia, Argentina y Brasil: ingreso, cálculo, revisión, aprobación y PDF.", "Veja o OncoNourish do início ao fim com casos fictícios do México, Colômbia, Argentina e Brasil: cadastro, cálculo, revisão, aprovação e PDF."],
    cta_btn: ["Abrir la herramienta", "Abrir a ferramenta"],
    ft_p: ["Compañero de nutrición prescrito por el clínico para pacientes oncológicos en Latinoamérica. Cuidado de soporte.", "Companheiro de nutrição prescrito pelo clínico para pacientes oncológicos na América Latina. Cuidado de suporte."],
    ft_product: ["Un producto de", "Um produto da"], ft_c1: ["Producto", "Produto"], ft_c2: ["Base regulatoria", "Base regulatória"], ft_c3: ["Para equipos", "Para equipes"],
    ft_outputs: ["Resultados", "Resultados"], ft_disclaimer: ["Aviso", "Aviso"],
    ft_bottom: ["© 2026 OncoNourish LATAM · Demo · Solo cuidado de soporte · No reemplaza el consejo médico", "© 2026 OncoNourish LATAM · Demo · Apenas cuidado de suporte · Não substitui o aconselhamento médico"]
  };
  const MEALS = [
    ["07:30", ["Huevo revuelto suave con puré de papa", "Ovo mexido macio com purê de batata"], ["Poco volumen, rico en proteína", "Pouco volume, rico em proteína"], 410],
    ["10:30", ["Crema suave de lentejas", "Creme suave de lentilha"], ["Tibia, blanda y rica en proteína", "Morno, macio e rico em proteína"], 170],
    ["13:00", ["Caldo tlalpeño suave (pollo, garbanzo)", "Caldo tlalpeño suave (frango, grão-de-bico)"], ["Reconfortante y muy proteico", "Reconfortante e muito proteico"], 420],
    ["16:30", ["Licuado de plátano con leche deslactosada", "Vitamina de banana com leite sem lactose"], ["Fácil de sorber · sin lactosa", "Fácil de tomar · sem lactose"], 240],
    ["20:00", ["Huevos en salsa verde suave con frijoles", "Ovos em molho verde suave com feijão"], ["Proteína de alto valor biológico", "Proteína de alto valor biológico"], 380]
  ];
  const GUIDES = [
    { tag: ["BRASPEN 2019 · Brasil", "BRASPEN 2019 · Brasil"],
      claim: ["Tamizaje nutricional en las primeras 24–48 h de hospitalización, con NRS-2002, MUST, VGS-GP abreviada, MST o MNA-SF.", "Triagem nutricional nas primeiras 24–48 h de internação, com NRS-2002, MUST, ASG-PPP reduzida, MST ou MNA-SF."],
      apply: ["alerta de riesgo por pérdida de peso en cada perfil y NRS-2002 completo en la vía gástrica.", "alerta de risco por perda de peso em todo perfil e NRS-2002 completo na via gástrica."],
      cite: "Diretriz BRASPEN de Terapia Nutricional no Paciente com Câncer. BRASPEN J 2019;34(Supl 1):2-32" },
    { tag: ["INCA · Consenso Nacional · Brasil", "INCA · Consenso Nacional · Brasil"],
      claim: ["Energía de 25–30 kcal/kg para mantener el peso (30–35 para ganarlo, 20–25 en obesidad) y proteína de {1.0} a {2.0} g/kg según el grado de estrés.", "Energia de 25–30 kcal/kg para manter o peso (30–35 para ganhar, 20–25 na obesidade) e proteína de {1.0} a {2.0} g/kg conforme o grau de estresse."],
      apply: ["meta base de 25–30 kcal/kg y {1.2}–{1.5} g/kg, con peso ajustado si el IMC supera 30. El clínico ajusta en caquexia u obesidad antes de aprobar.", "meta base de 25–30 kcal/kg e {1.2}–{1.5} g/kg, com peso ajustado se o IMC passar de 30. O clínico ajusta na caquexia ou obesidade antes de aprovar."],
      cite: "INCA. Consenso Nacional de Nutrição Oncológica, 2.ª ed. Rio de Janeiro: INCA, 2015 (Quadro 8)" },
    { tag: ["BRASPEN 2019 · Brasil", "BRASPEN 2019 · Brasil"],
      claim: ["Suplemento nutricional oral cuando la dieta sola no alcanza las metas; inmunonutrición 5–7 días antes de una cirugía mayor en pacientes en riesgo.", "Suplemento nutricional oral quando a dieta sozinha não atinge as metas; imunonutrição 5–7 dias antes de cirurgia de grande porte em pacientes em risco."],
      apply: ["el plan parte de comida local; los complementos, incluido un suplemento proteico indicado por el clínico, solo se añaden para cerrar la brecha con la meta. La inmunonutrición prequirúrgica queda en manos del equipo quirúrgico.", "o plano parte de comida local; os complementos, incluindo um suplemento proteico indicado pelo clínico, só entram para fechar a lacuna com a meta. A imunonutrição pré-operatória fica a cargo da equipe cirúrgica."],
      cite: "Diretriz BRASPEN de Terapia Nutricional no Paciente com Câncer. BRASPEN J 2019;34(Supl 1):2-32" },
    { tag: ["FELANPE · Declaración de Cartagena 2019", "FELANPE · Declaração de Cartagena 2019"],
      claim: ["El cuidado nutricional es un derecho humano emergente, y comprende aspectos cuantitativos, cualitativos y de aceptabilidad cultural.", "O cuidado nutricional é um direito humano emergente e compreende aspectos quantitativos, qualitativos e de aceitabilidade cultural."],
      apply: ["menús con platos de cuatro cocinas regionales, en el idioma del paciente.", "cardápios com pratos de quatro culinárias regionais, no idioma do paciente."],
      cite: "Cárdenas D et al. Nutr Hosp 2019;36(4):974-980", url: "https://doi.org/10.20960/nh.02701" },
    { tag: ["INCan · México", "INCan · México"],
      claim: ["En radioterapia abdominopélvica, priorizar los alimentos ricos en antioxidantes y polifenoles sobre los suplementos; la glutamina no se recomienda (sin beneficio claro y de alto costo).", "Na radioterapia abdominopélvica, priorizar alimentos ricos em antioxidantes e polifenóis sobre os suplementos; a glutamina não é recomendada (sem benefício claro e de alto custo)."],
      apply: ["no se sugieren glutamina ni suplementos «antioxidantes»; el plan se construye con comida.", "não se sugerem glutamina nem suplementos «antioxidantes»; o plano é construído com comida."],
      cite: ["Serna-Thomé G et al. Rev Invest Clin 2018;70(3):136-146 (revisión de expertos)", "Serna-Thomé G et al. Rev Invest Clin 2018;70(3):136-146 (revisão de especialistas)"], url: "https://doi.org/10.24875/RIC.18002527" }
  ];
  const CHECK = '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SHIELD = '<svg viewBox="0 0 24 24" fill="none"><path d="m9 12 2 2 4-4M12 3 4 6v5c0 4.5 3.2 7.8 8 10 4.8-2.2 8-5.5 8-10V6l-8-3Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let lang = "es", country = "mx";
  try {
    const h = new URLSearchParams(location.hash.replace(/^#/, ""));
    if (ONCO.countries[h.get("c")]) country = h.get("c");
    lang = (h.get("l") === "pt" || h.get("l") === "es") ? h.get("l") : ONCO.countries[country].lang;
  } catch (e) {}

  function v(key) { const e = D[key]; return e ? e[lang === "pt" ? 1 : 0] : ""; }

  function render() {
    ONCO.lang = lang; ONCO.locale = lang === "pt" ? "pt-BR" : ONCO.countries[country === "br" ? "mx" : country].locale;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "es";
    document.title = lang === "pt" ? "OncoNourish LATAM — Nutrição prescrita pelo clínico para pacientes oncológicos" : "OncoNourish LATAM — Nutrición prescrita por el clínico para pacientes oncológicos";
    document.querySelectorAll("[data-k]").forEach(el => { el.innerHTML = v(el.dataset.k); });
    document.querySelectorAll("[data-list]").forEach(el => {
      const items = v(el.dataset.list) || [];
      if (el.tagName === "UL" && el.dataset.li) el.innerHTML = items.map(i => `<li>${CHECK}${esc(i)}</li>`).join("");
      else if (el.tagName === "UL") el.innerHTML = items.map(i => `<li>${esc(i)}</li>`).join("");
      else el.innerHTML = items.map(i => `<span class="${el.dataset.cls}">${esc(i)}</span>`).join("");
    });
    document.querySelectorAll(".js-num").forEach(el => { el.textContent = ONCO.fmt(+el.dataset.n, +el.dataset.d); });
    document.getElementById("trust-items").innerHTML = v("trust_items").map(i => `<span class="trust-item">${SHIELD}${esc(i)}</span>`).join("");
    document.getElementById("sample-meals").innerHTML = MEALS.map(m => `<div class="meal"><div class="meal-time">${m[0]}</div><div class="meal-main"><h6>${esc(m[1][lang === "pt" ? 1 : 0])}</h6><p>${esc(m[2][lang === "pt" ? 1 : 0])}</p></div><div class="meal-kcal">${m[3]} kcal</div></div>`).join("");
    const nums = (t) => t.replace(/\{(\d+(?:\.(\d+))?)\}/g, (m, n, d) => ONCO.fmt(parseFloat(n), d ? d.length : 0));
    const li = lang === "pt" ? 1 : 0;
    document.getElementById("gl-num").textContent = ONCO.fmt(59.1, 1) + " %";
    document.getElementById("gl-cap").textContent = nums(v("gl_cap"));
    document.getElementById("gl-note").innerHTML = nums(v("gl_note"));
    document.getElementById("gl-list").innerHTML = GUIDES.map(g => { const cite = Array.isArray(g.cite) ? g.cite[li] : g.cite; return `<li>
        <span class="gl-tag">${esc(g.tag[li])}</span>
        <p class="gl-claim">${esc(nums(g.claim[li]))}</p>
        <p class="gl-apply"><b>${v("gl_in")}</b> ${esc(nums(g.apply[li]))}</p>
        ${g.url ? `<a class="gl-cite" href="${g.url}" target="_blank" rel="noopener">${esc(cite)}</a>` : `<span class="gl-cite">${esc(cite)}</span>`}
      </li>`; }).join("");
    document.getElementById("refs-list").innerHTML = ONCO.references.map(r => `<li>${esc(r.full)}</li>`).join("");
    document.getElementById("country-cards").innerHTML = ONCO.countryOrder.map(id => {
      const k = ONCO.countries[id];
      const cuisine = ONCO.L((ONCO.options && ONCO.options.cuisines.find(c => c.id === k.cuisine) || {}).label) || k.cuisine;
      const tier = (t) => `<span class="tier tier-${t}" role="img" title="${esc(v("tier_" + t))}" aria-label="${esc(v("tier_" + t))}"></span>`;
      return `<article class="ccard${id === country ? " sel" : ""}">
        <header><span class="cflag">${k.flag}</span><h4>${esc(ONCO.L(k.name))}</h4><span class="clang">${k.lang === "pt" ? "PT-BR" : "ES"}</span></header>
        <dl>
          <dt>${v("k_cuisine")}</dt><dd>${esc(cuisine)}</dd>
          <dt>${v("k_privacy")} ${tier(k.privacy.tier)}</dt><dd>${esc(ONCO.L(k.privacy.law))}</dd>
          <dt>${v("k_authority")}</dt><dd>${esc(ONCO.L(k.privacy.authority))}</dd>
          <dt>${v("k_health")} ${tier(k.health.tier)}</dt><dd><b>${k.health.regulator}</b> — ${esc(ONCO.L(k.health.note))}</dd>
          <dt>${v("k_ads")} ${tier(k.ads.tier)}</dt><dd>${esc(ONCO.L(k.ads))}</dd>
          <dt>${v("k_guide")}</dt><dd>${esc(k.dietGuide.title)}</dd>
        </dl>
        <a class="btn btn-ghost csm" href="tool.html#c=${id}&l=${k.lang}">${v("k_open")} ${k.flag} →</a>
      </article>`;
    }).join("") + `<aside class="ccard ccard-key"><h4>${v("key_h")}</h4><ul>
        <li><span aria-hidden="true" class="tier tier-primary"></span>${v("tier_primary")}</li>
        <li><span aria-hidden="true" class="tier tier-snippet"></span>${v("tier_snippet")}</li>
        <li><span aria-hidden="true" class="tier tier-unverified"></span>${v("tier_unverified")}</li></ul>
        <p class="key-status"><b class="kl">${v("ct_note_label")}</b>${v("ct_note")}</p></aside>`;
    document.querySelectorAll(".js-tool").forEach(a => { a.href = `tool.html#c=${country}&l=${lang}`; });
    document.querySelectorAll(".lang-toggle button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    try { history.replaceState(null, "", `#c=${country}&l=${lang}`); } catch (e) {}
  }

  document.querySelectorAll(".lang-toggle button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; render(); }));
  render();
  window.addEventListener("hashchange", () => {
    const h = new URLSearchParams(location.hash.replace(/^#/, ""));
    if (ONCO.countries[h.get("c")]) country = h.get("c");
    if (h.get("l") === "es" || h.get("l") === "pt") lang = h.get("l");
    render();
  });

  // nav shadow + reveal (same behaviour as the India landing)
  const nav = document.getElementById("nav");
  // section tabs: highlight the section currently under the header
  const tabs = document.getElementById("nav-tabs");
  const tabLinks = [...tabs.querySelectorAll("a")];
  let active = null;
  const spy = () => {
    const line = Math.max(nav.getBoundingClientRect().bottom + 48, window.innerHeight * 0.4);
    let cur = null;
    tabLinks.forEach(a => { const sec = document.querySelector(a.getAttribute("href")); if (sec && sec.getBoundingClientRect().top <= line) cur = a; });
    if (cur === active) return;
    tabLinks.forEach(a => { a.classList.toggle("on", a === cur); if (a === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    active = cur;
    if (cur && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: cur.offsetLeft - (tabs.clientWidth - cur.offsetWidth) / 2, behavior: "smooth" });
  };
  let ticking = false;
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 8);
    if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); }
  };
  // phones: brand + co-brand row scrolls away, the section tabs stay pinned (no layout shift)
  const navTop = nav.querySelector(".nav-top");
  const pin = () => { nav.style.top = window.matchMedia("(max-width:820px)").matches ? -navTop.offsetHeight + "px" : ""; spy(); };
  pin(); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", pin);
  document.documentElement.classList.add("anim");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  const revealInView = () => document.querySelectorAll(".reveal:not(.in)").forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("in"); });
  window.addEventListener("load", revealInView); revealInView();
})();
