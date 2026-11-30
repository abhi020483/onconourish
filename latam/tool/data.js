/* ===== OncoNourish LATAM — data layer (options, rules, food + meal library) =====
 * Stored values are always stable IDs; labels are bilingual {es, pt} objects
 * resolved at render time with ONCO.L(). Editable by a clinical advisor.
 * kcal / protein per dish are ILLUSTRATIVE ESTIMATES pending dietitian validation.
 */
window.ONCO = window.ONCO || {};

(function () {
  const B = (es, pt) => ({ es, pt });
  const ALL = ["mx", "andean", "br", "southcone"];

  ONCO.options = {
    sex: [
      { id: "F", label: B("Femenino", "Feminino") },
      { id: "M", label: B("Masculino", "Masculino") },
      { id: "O", label: B("Otro", "Outro") }
    ],
    activity: [
      { id: "bedbound", label: B("En cama / muy baja", "Acamado / muito baixa"), factor: 25 },
      { id: "low", label: B("Baja–moderada", "Baixa–moderada"), factor: 27 },
      { id: "ambulatory", label: B("Ambulatoria / recuperándose", "Ambulatorial / recuperando-se"), factor: 30 }
    ],
    cancerTypes: [
      { id: "Breast", label: B("Mama", "Mama") },
      { id: "Colorectal", label: B("Colorrectal", "Colorretal") },
      { id: "Head & neck", label: B("Cabeza y cuello", "Cabeça e pescoço") },
      { id: "Upper-GI", label: B("Tracto digestivo superior", "Trato digestivo superior") },
      { id: "Gastric", label: B("Gástrico", "Gástrico") }
    ],
    stages: [
      { id: "I", label: B("I", "I") }, { id: "II", label: B("II", "II") }, { id: "III", label: B("III", "III") },
      { id: "IV", label: B("IV", "IV") }, { id: "Not sure", label: B("No sé", "Não sei") }
    ],
    gastricPhases: [
      { id: "preop", label: B("Preoperatorio (resecable)", "Pré-operatório (ressecável)") },
      { id: "postop", label: B("Post-gastrectomía", "Pós-gastrectomia") },
      { id: "systemic", label: B("Terapia sistémica", "Terapia sistêmica") },
      { id: "advanced", label: B("Avanzado / paliativo", "Avançado / paliativo") }
    ],
    treatments: [
      { id: "Chemotherapy", label: B("Quimioterapia", "Quimioterapia") },
      { id: "Radiation", label: B("Radioterapia", "Radioterapia") },
      { id: "Surgery", label: B("Cirugía", "Cirurgia") },
      { id: "Targeted therapy", label: B("Terapia dirigida", "Terapia-alvo") },
      { id: "None yet", label: B("Aún ninguno", "Nenhum ainda") }
    ],
    comorbidities: [
      { id: "diabetes", label: B("Diabetes", "Diabetes") },
      { id: "renal", label: B("Riñón (renal)", "Rim (renal)") },
      { id: "cardiac", label: B("Corazón (cardíaca)", "Coração (cardíaca)") },
      { id: "hepatic", label: B("Hígado (hepática)", "Fígado (hepática)") },
      { id: "thyroid", label: B("Tiroides", "Tireoide") },
      { id: "hypertension", label: B("Presión alta", "Pressão alta") }
    ],
    /* rank: 0 vegano · 1 lactovegetariano · 2 ovolactovegetariano · 3 omnívoro */
    dietTypes: [
      { id: "Vegan", label: B("Vegano", "Vegano") },
      { id: "Vegetarian", label: B("Lactovegetariano", "Lactovegetariano") },
      { id: "Eggetarian", label: B("Ovolactovegetariano", "Ovolactovegetariano") },
      { id: "Non-vegetarian", label: B("Omnívoro", "Onívoro") }
    ],
    cuisines: [
      { id: "mx", label: B("Mexicana", "Mexicana") },
      { id: "andean", label: B("Andina (Colombia · Perú)", "Andina (Colômbia · Peru)") },
      { id: "br", label: B("Brasileña", "Brasileira") },
      { id: "southcone", label: B("Cono Sur (Argentina)", "Cone Sul (Argentina)") }
    ],
    mealsPerDay: [
      { id: "2", label: B("2", "2") }, { id: "3", label: B("3", "3") }, { id: "4", label: B("4", "4") },
      { id: "Small & frequent", label: B("Pocas cantidades, frecuentes", "Pequenas e frequentes") }
    ],
    appetite: [
      { id: "good", label: B("Bueno", "Bom"), emoji: "🙂" },
      { id: "reduced", label: B("Reducido", "Reduzido"), emoji: "😐" },
      { id: "poor", label: B("Escaso", "Fraco"), emoji: "😔" }
    ],
    intolerancesStd: [
      { id: "nuts", label: B("Frutos secos / maní", "Oleaginosas / amendoim") },
      { id: "soy", label: B("Soya", "Soja") },
      { id: "shellfish", label: B("Mariscos", "Frutos do mar") },
      { id: "egg", label: B("Huevo", "Ovo") },
      { id: "fish", label: B("Pescado", "Peixe") }
    ],
    severity: [
      { id: "mild", label: B("Leve", "Leve") },
      { id: "moderate", label: B("Moderado", "Moderado") },
      { id: "severe", label: B("Severo", "Grave") }
    ],
    symptoms: [
      { id: "nausea", label: B("Náuseas", "Náusea") },
      { id: "vomiting", label: B("Vómitos", "Vômitos") },
      { id: "mucositis", label: B("Llagas en la boca", "Feridas na boca") },
      { id: "taste", label: B("Cambios en el gusto", "Alterações no paladar") },
      { id: "diarrhoea", label: B("Diarrea", "Diarreia") },
      { id: "constipation", label: B("Estreñimiento", "Prisão de ventre") },
      { id: "appetite", label: B("Poco apetito", "Pouco apetite") },
      { id: "fatigue", label: B("Cansancio", "Cansaço") },
      { id: "dysphagia", label: B("Dificultad para tragar", "Dificuldade para engolir") },
      { id: "early_satiety", label: B("Saciedad precoz / llenura", "Saciedade precoce") },
      { id: "dumping", label: B("Síndrome de dumping", "Síndrome de dumping") }
    ]
  };

  /* Symptom → dietary strategy */
  ONCO.symptomStrategy = {
    nausea: B("Alimentos suaves, fríos y de poco olor; jengibre; porciones pequeñas y frecuentes", "Alimentos suaves, frios e de pouco cheiro; gengibre; porções pequenas e frequentes"),
    vomiting: B("Sorbos de líquido, alimentos secos y suaves, rehidratación; evitar olores fuertes", "Goles de líquido, alimentos secos e suaves, reidratação; evitar cheiros fortes"),
    mucositis: B("Texturas blandas y húmedas, sin ácidos ni picante — licuados, cremas, purés", "Texturas macias e úmidas, sem ácidos nem picância — vitaminas, cremes, purês"),
    taste: B("Sabores marinados o ligeramente ácidos y texturas variadas para contrarrestar la falta de sabor", "Sabores marinados ou levemente ácidos e texturas variadas para compensar a perda de sabor"),
    diarrhoea: B("Baja en fibra y grasa; plátano, arroz, yogur si se tolera; más líquidos", "Pobre em fibras e gordura; banana, arroz, iogurte se tolerado; mais líquidos"),
    constipation: B("Más fibra y líquidos; papaya, ciruelas pasas, legumbres", "Mais fibras e líquidos; mamão, ameixa-preta, leguminosas"),
    appetite: B("Comidas con alta densidad energética, fortificadas con aceite, leche en polvo o maní", "Refeições com alta densidade energética, fortificadas com azeite, leite em pó ou amendoim"),
    fatigue: B("Opciones fáciles de preparar y listas para comer, con alta densidad energética", "Opções fáceis de preparar e prontas para comer, com alta densidade energética"),
    dysphagia: B("Texturas blandas, húmedas y fáciles de tragar; purés y líquidos espesos", "Texturas macias, úmidas e fáceis de engolir; purês e líquidos espessados"),
    early_satiety: B("Comidas pequeñas y frecuentes, densas en energía y proteína y de poco volumen; SNO entre comidas; limitar líquidos con las comidas", "Refeições pequenas e frequentes, densas em energia e proteína e de pouco volume; SNO entre refeições; limitar líquidos junto às refeições"),
    dumping: B("Comidas pequeñas y frecuentes; evitar bebidas y postres azucarados; combinar carbohidratos con proteína y grasa; separar líquidos de sólidos (~30 min); baja en lactosa si es necesario", "Refeições pequenas e frequentes; evitar bebidas e doces açucarados; combinar carboidratos com proteína e gordura; separar líquidos de sólidos (~30 min); pobre em lactose se necessário")
  };

  /* Rules config (documentation for the clinical advisor; logic lives in engine.js) */
  ONCO.rules = [
    { id: "protein_priority", when: "AT_RISK", favour: ["legumbres", "huevo", "pollo", "pescado", "lácteos", "maní"] },
    { id: "lactose_intolerant", when: "lactose", substitute: "dish.lf_alt (lácteos deslactosados) · sin alternativa → excluido" },
    { id: "gluten_intolerant", when: "gluten", substitute: "dish.gf_alt (maíz, arroz, quinua, mandioca) · sin alternativa → excluido" },
    { id: "renal_cap", when: "renal", limit: ["plátano", "cítricos", "agua de coco", "frutos secos"] },
    { id: "diabetes_lowgi", when: "diabetes", favour: ["legumbres", "quinua", "verduras"] },
    { id: "cardiac_sodium", when: "cardiac", limit: ["embutidos", "enlatados", "frituras", "salsas comerciales"] }
  ];

  ONCO.favourBase = [
    B("Legumbres bien cocidas (frijol, lentejas, garbanzo)", "Leguminosas bem cozidas (feijão, lentilha, grão-de-bico)"),
    B("Verduras de temporada cocidas", "Legumes e verduras da estação, cozidos"),
    B("Cereales y tubérculos (maíz, arroz, quinua, papa, yuca)", "Cereais e tubérculos (milho, arroz, quinoa, batata, mandioca)"),
    B("Yogur y lácteos fermentados, si se toleran", "Iogurte e laticínios fermentados, se tolerados"),
    B("Líquidos y caldos hidratantes", "Líquidos e caldos hidratantes")
  ];
  ONCO.avoidBase = [
    B("Comida cruda o de puestos callejeros", "Comida crua ou de rua"),
    B("Comidas muy picantes o ácidas", "Comidas muito picantes ou ácidas"),
    B("Lácteos o quesos sin pasteurizar", "Leite ou queijos não pasteurizados"),
    B("Toronja / pomelo (interacción con medicamentos)", "Toranja (interação com medicamentos)"),
    B("Alcohol y bebidas azucaradas", "Álcool e bebidas açucaradas")
  ];

  /* Meal library.
     diet: 0 vegano · 1 lactoveg · 2 ovolactoveg · 3 omnívoro.  slot: breakfast|snack|lunch|dinner.
     contains: allergen/intolerance tags (lactose, gluten, nuts, soy, egg, fish, shellfish).
     gf_alt / lf_alt / gflf_alt: explicit gluten-free / lactose-free / both alternatives (no alt → excluded). */
  ONCO.dishes = [
    /* ---------- breakfast ---------- */
    { id: "mx_avena", slot: "breakfast", kcal: 330, protein: 12, diet: 1, region: ["mx", "southcone"], contains: ["lactose", "gluten"], soft: true, bland: true, lowOdour: true,
      name: B("Avena cocida con leche y plátano", "Mingau de aveia com leite e banana"),
      lf_alt: B("Avena cocida con leche deslactosada y plátano", "Mingau de aveia com leite sem lactose e banana"),
      gf_alt: B("Atole de arroz con leche y plátano", "Mingau de arroz com leite e banana"),
      gflf_alt: B("Atole de arroz con leche deslactosada y plátano", "Mingau de arroz com leite sem lactose e banana"),
      desc: B("Suave y fácil de tragar · reconfortante", "Macio e fácil de engolir · reconfortante") },
    { id: "mx_huevos", slot: "breakfast", kcal: 380, protein: 20, diet: 2, region: ["mx"], contains: ["egg"], highProtein: true,
      name: B("Huevos a la mexicana (poco picante) con tortillas de maíz", "Ovos à mexicana (pouco picantes) com tortilhas de milho"),
      desc: B("Muy alto en proteína · sin gluten", "Muito rico em proteína · sem glúten") },
    { id: "mx_frijol_aguacate", slot: "breakfast", kcal: 360, protein: 14, diet: 0, region: ["mx"], contains: [], fibre: true, lowGI: true, highProtein: true,
      name: B("Frijoles de la olla con tortilla de maíz y aguacate", "Feijão cozido com tortilha de milho e abacate"),
      desc: B("Proteína vegetal y fibra · sin gluten", "Proteína vegetal e fibras · sem glúten") },
    { id: "mx_atole_amaranto", slot: "breakfast", kcal: 280, protein: 10, diet: 1, region: ["mx"], contains: ["lactose"], soft: true, bland: true,
      name: B("Atole de amaranto con leche", "Mingau de amaranto com leite"),
      lf_alt: B("Atole de amaranto con leche deslactosada", "Mingau de amaranto com leite sem lactose"),
      desc: B("Tibio y suave · fácil de sorber", "Morno e suave · fácil de tomar") },
    { id: "an_arepa_queso", slot: "breakfast", kcal: 350, protein: 14, diet: 1, region: ["andean"], contains: ["lactose"],
      name: B("Arepa de maíz con queso fresco", "Arepa de milho com queijo fresco"),
      lf_alt: B("Arepa de maíz con queso sin lactosa", "Arepa de milho com queijo sem lactose"),
      desc: B("Clásico andino · sin gluten", "Clássico andino · sem glúten") },
    { id: "an_pericos", slot: "breakfast", kcal: 380, protein: 19, diet: 2, region: ["andean"], contains: ["egg"], highProtein: true,
      name: B("Huevos pericos (tomate y cebolla) con arepa", "Ovos mexidos com tomate e cebola e arepa"),
      desc: B("Proteína de alto valor biológico", "Proteína de alto valor biológico") },
    { id: "an_quinua_leche", slot: "breakfast", kcal: 300, protein: 12, diet: 1, region: ["andean"], contains: ["lactose"], soft: true, bland: true, lowGI: true,
      name: B("Quinua cocida con leche y canela", "Quinoa cozida com leite e canela"),
      lf_alt: B("Quinua cocida con leche deslactosada y canela", "Quinoa cozida com leite sem lactose e canela"),
      desc: B("Suave, nutritiva · sin gluten", "Macia, nutritiva · sem glúten") },
    { id: "an_quinua_manzana", slot: "breakfast", kcal: 270, protein: 8, diet: 0, region: ["andean"], contains: [], soft: true, bland: true, lowOdour: true, lowGI: true,
      name: B("Quinua con manzana y canela (sin lácteos)", "Quinoa com maçã e canela (sem laticínios)"),
      desc: B("Suave y tibia · apta para veganos", "Macia e morna · adequada para veganos") },
    { id: "br_tapioca_queijo", slot: "breakfast", kcal: 300, protein: 12, diet: 1, region: ["br"], contains: ["lactose"], soft: true,
      name: B("Tapioca con queso blanco", "Tapioca com queijo branco"),
      lf_alt: B("Tapioca con queso sin lactosa", "Tapioca com queijo sem lactose"),
      desc: B("Ligera · sin gluten", "Leve · sem glúten") },
    { id: "br_cuscuz_ovo", slot: "breakfast", kcal: 360, protein: 16, diet: 2, region: ["br"], contains: ["egg"], highProtein: true,
      name: B("Cuscuz nordestino con huevo revuelto", "Cuscuz nordestino com ovo mexido"),
      desc: B("Maíz + huevo · rico en proteína", "Milho + ovo · rico em proteína") },
    { id: "br_mingau_tapioca", slot: "breakfast", kcal: 290, protein: 9, diet: 1, region: ["br"], contains: ["lactose"], soft: true, bland: true, lowOdour: true,
      name: B("Mingau de tapioca con leche y canela", "Mingau de tapioca com leite e canela"),
      lf_alt: B("Mingau de tapioca con leche deslactosada", "Mingau de tapioca com leite sem lactose"),
      desc: B("Cremoso y suave · bien tolerado", "Cremoso e suave · bem tolerado") },
    { id: "br_tapioca_banana", slot: "breakfast", kcal: 320, protein: 9, diet: 0, region: ["br"], contains: ["nuts"],
      name: B("Tapioca con plátano y crema de maní", "Tapioca com banana e pasta de amendoim"),
      desc: B("Densa en energía · sin gluten", "Densa em energia · sem glúten") },
    { id: "sc_tostadas_ricota", slot: "breakfast", kcal: 320, protein: 15, diet: 1, region: ["southcone"], contains: ["gluten", "lactose"], highProtein: true,
      name: B("Tostadas integrales con ricota", "Torradas integrais com ricota"),
      gf_alt: B("Tostadas de arroz con ricota", "Torradas de arroz com ricota"),
      lf_alt: B("Tostadas integrales con queso untable sin lactosa", "Torradas integrais com queijo cremoso sem lactose"),
      gflf_alt: B("Tostadas de arroz con queso untable sin lactosa", "Torradas de arroz com queijo cremoso sem lactose"),
      desc: B("Proteína láctea · desayuno rioplatense", "Proteína láctea · café da manhã rio-platense") },
    { id: "sc_revuelto", slot: "breakfast", kcal: 360, protein: 19, diet: 2, region: ["southcone"], contains: ["egg", "gluten"], highProtein: true, soft: true,
      name: B("Huevos revueltos con tostadas", "Ovos mexidos com torradas"),
      gf_alt: B("Huevos revueltos con tostadas de arroz", "Ovos mexidos com torradas de arroz"),
      desc: B("Blando y muy proteico", "Macio e muito proteico") },
    { id: "sc_yogur_avena", slot: "breakfast", kcal: 300, protein: 12, diet: 1, region: ["southcone"], contains: ["lactose", "gluten"], soft: true,
      name: B("Yogur con avena y fruta", "Iogurte com aveia e fruta"),
      lf_alt: B("Yogur deslactosado con avena y fruta", "Iogurte sem lactose com aveia e fruta"),
      gf_alt: B("Yogur con quinua inflada y fruta", "Iogurte com quinoa em flocos e fruta"),
      gflf_alt: B("Yogur deslactosado con quinua inflada y fruta", "Iogurte sem lactose com quinoa em flocos e fruta"),
      desc: B("Fermentado, fácil de comer", "Fermentado, fácil de comer") },
    { id: "u_crema_quinua", slot: "breakfast", kcal: 280, protein: 9, diet: 0, region: ALL, contains: [], soft: true, bland: true, lowOdour: true, lowFibre: true,
      name: B("Crema de quinua y plátano (sin lácteos)", "Creme de quinoa e banana (sem laticínios)"),
      desc: B("Suave · sin gluten ni lácteos", "Macio · sem glúten nem laticínios") },
    { id: "gc_huevo_pure_am", slot: "breakfast", kcal: 280, protein: 13, diet: 2, region: ALL, contains: ["egg"], soft: true, bland: true, lowFibre: true, highProtein: true, gastric: true,
      name: B("Huevo revuelto suave con puré de papa (porción pequeña)", "Ovo mexido macio com purê de batata (porção pequena)"),
      desc: B("Poco volumen, rico en proteína · sin azúcar", "Pouco volume, rico em proteína · sem açúcar") },

    /* ---------- snack ---------- */
    { id: "u_platano_mani", slot: "snack", kcal: 200, protein: 6, diet: 0, region: ALL, contains: ["nuts"], potassium: true,
      name: B("Plátano con crema de maní", "Banana com pasta de amendoim"),
      desc: B("Energía densa entre comidas", "Energia densa entre refeições") },
    { id: "u_yogur_fruta", slot: "snack", kcal: 180, protein: 9, diet: 1, region: ALL, contains: ["lactose"], soft: true, bland: true,
      name: B("Yogur natural con fruta picada", "Iogurte natural com fruta picada"),
      lf_alt: B("Yogur deslactosado con fruta picada", "Iogurte sem lactose com fruta picada"),
      desc: B("Fresco y suave · fácil de tolerar", "Fresco e suave · fácil de tolerar") },
    { id: "u_licuado", slot: "snack", kcal: 240, protein: 9, diet: 1, region: ALL, contains: ["lactose"], soft: true, sweet: true,
      name: B("Licuado de plátano con leche", "Vitamina de banana com leite"),
      lf_alt: B("Licuado de plátano con leche deslactosada", "Vitamina de banana com leite sem lactose"),
      desc: B("Fácil de sorber · denso en energía", "Fácil de tomar · densa em energia") },
    { id: "u_caldo_pollo", slot: "snack", kcal: 160, protein: 13, diet: 3, region: ALL, contains: [], soft: true, bland: true, lowOdour: true, lowFibre: true, highProtein: true,
      name: B("Caldo de pollo con verduras", "Caldo de frango com legumes"),
      desc: B("Tibio, hidratante y proteico", "Morno, hidratante e proteico") },
    { id: "u_crema_lentejas", slot: "snack", kcal: 170, protein: 11, diet: 0, region: ALL, contains: [], soft: true, bland: true, lowOdour: true, highProtein: true, lowGI: true,
      name: B("Crema suave de lentejas", "Creme suave de lentilha"),
      desc: B("Tibia, blanda y rica en proteína", "Morno, macio e rico em proteína") },
    { id: "mx_guacamole", slot: "snack", kcal: 210, protein: 4, diet: 0, region: ["mx"], contains: [], fibre: true,
      name: B("Guacamole con totopos horneados", "Guacamole com tortilhas assadas"),
      desc: B("Grasas saludables · energía", "Gorduras saudáveis · energia") },
    { id: "mx_alegria", slot: "snack", kcal: 190, protein: 6, diet: 0, region: ["mx"], contains: ["nuts"], sweet: true,
      name: B("Alegría de amaranto con cacahuate", "Barra de amaranto com amendoim"),
      desc: B("Bocado denso en energía", "Lanche denso em energia") },
    { id: "an_choclo_queso", slot: "snack", kcal: 220, protein: 9, diet: 1, region: ["andean"], contains: ["lactose"], fibre: true,
      name: B("Choclo con queso fresco", "Milho cozido com queijo fresco"),
      lf_alt: B("Choclo con queso sin lactosa", "Milho cozido com queijo sem lactose"),
      desc: B("Clásico andino · energía y proteína", "Clássico andino · energia e proteína") },
    { id: "an_mazamorra", slot: "snack", kcal: 180, protein: 2, diet: 0, region: ["andean"], contains: [], soft: true, sweet: true,
      name: B("Mazamorra morada (porción pequeña)", "Mazamorra morada (porção pequena)"),
      desc: B("Suave y tibia · tradicional", "Macia e morna · tradicional") },
    { id: "br_pao_queijo", slot: "snack", kcal: 200, protein: 6, diet: 2, region: ["br"], contains: ["lactose", "egg"],
      name: B("Pão de queijo (2 unidades)", "Pão de queijo (2 unidades)"),
      desc: B("Sin gluten · energía rápida", "Sem glúten · energia rápida") },
    { id: "br_agua_coco", slot: "snack", kcal: 150, protein: 2, diet: 0, region: ["br"], contains: [], bland: true, lowOdour: true, potassium: true,
      name: B("Agua de coco con galletas de polvilho", "Água de coco com biscoito de polvilho"),
      desc: B("Hidratante, suave para las náuseas", "Hidratante, suave para náusea") },
    { id: "sc_ricota_fruta", slot: "snack", kcal: 190, protein: 11, diet: 1, region: ["southcone"], contains: ["lactose"], soft: true, sweet: true,
      name: B("Ricota con fruta y miel", "Ricota com fruta e mel"),
      desc: B("Proteína láctea, suave", "Proteína láctea, macia") },
    { id: "gc_natilla", slot: "snack", kcal: 200, protein: 8, diet: 1, region: ALL, contains: ["lactose"], soft: true, bland: true, lowGI: true, gastric: true,
      name: B("Natilla de leche sin azúcar añadida", "Mingau de leite sem açúcar adicionado"),
      lf_alt: B("Natilla de leche deslactosada sin azúcar añadida", "Mingau de leite sem lactose e sem açúcar adicionado"),
      desc: B("Energía en sorbos pequeños · sin azúcar", "Energia em pequenos goles · sem açúcar") },

    /* ---------- lunch ---------- */
    { id: "mx_caldo_tlalpeno", slot: "lunch", kcal: 420, protein: 30, diet: 3, region: ["mx"], contains: [], highProtein: true,
      name: B("Caldo tlalpeño suave (pollo, garbanzo y verduras)", "Caldo tlalpeño suave (frango, grão-de-bico e legumes)"),
      desc: B("Reconfortante y muy proteico", "Reconfortante e muito proteico") },
    { id: "mx_frijol_arroz", slot: "lunch", kcal: 450, protein: 17, diet: 0, region: ["mx"], contains: [], fibre: true, lowGI: true, highProtein: true,
      name: B("Frijoles de la olla con arroz y nopales", "Feijão com arroz e nopal"),
      desc: B("Plato completo de proteína vegetal", "Prato completo de proteína vegetal") },
    { id: "mx_pescado", slot: "lunch", kcal: 460, protein: 30, diet: 3, region: ["mx"], contains: ["fish"], highProtein: true,
      name: B("Pescado a la veracruzana (suave) con arroz", "Peixe à veracruzana (suave) com arroz"),
      desc: B("Proteína de alta calidad · bien tolerado", "Proteína de alta qualidade · bem tolerado") },
    { id: "mx_enfrijoladas", slot: "lunch", kcal: 470, protein: 19, diet: 1, region: ["mx"], contains: ["lactose"], highProtein: true,
      name: B("Enfrijoladas con queso fresco", "Tortilhas com molho de feijão e queijo fresco"),
      lf_alt: B("Enfrijoladas con queso sin lactosa", "Tortilhas com molho de feijão e queijo sem lactose"),
      desc: B("Tortilla de maíz + frijol + queso", "Tortilha de milho + feijão + queijo") },
    { id: "an_ajiaco", slot: "lunch", kcal: 480, protein: 32, diet: 3, region: ["andean"], contains: [], soft: true, highProtein: true,
      name: B("Ajiaco (pollo, papa y mazorca)", "Ajiaco (frango, batata e milho)"),
      desc: B("Sopa espesa y blanda · muy proteica", "Sopa espessa e macia · muito proteica") },
    { id: "an_lentejas", slot: "lunch", kcal: 470, protein: 18, diet: 0, region: ["andean"], contains: [], fibre: true, highProtein: true,
      name: B("Lentejas guisadas con arroz y plátano maduro", "Lentilha refogada com arroz e banana-da-terra"),
      desc: B("Proteína vegetal · plato completo", "Proteína vegetal · prato completo") },
    { id: "an_quinua_queso", slot: "lunch", kcal: 430, protein: 17, diet: 1, region: ["andean"], contains: ["lactose"], soft: true, highProtein: true,
      name: B("Quinua atamalada con queso fresco", "Quinoa cremosa com queijo fresco"),
      lf_alt: B("Quinua atamalada con queso sin lactosa", "Quinoa cremosa com queijo sem lactose"),
      desc: B("Cremosa y blanda · sin gluten", "Cremosa e macia · sem glúten") },
    { id: "an_sudado", slot: "lunch", kcal: 450, protein: 30, diet: 3, region: ["andean"], contains: ["fish"], soft: true, highProtein: true,
      name: B("Sudado de pescado con arroz y yuca", "Peixe ensopado com arroz e mandioca"),
      desc: B("Pescado jugoso y blando", "Peixe suculento e macio") },
    { id: "br_pf_frango", slot: "lunch", kcal: 520, protein: 34, diet: 3, region: ["br"], contains: [], highProtein: true,
      name: B("Arroz, frijoles y pollo a la plancha con verduras", "Arroz, feijão e frango grelhado com legumes"),
      desc: B("Plato brasileño completo", "Prato brasileiro completo") },
    { id: "br_pf_ovo", slot: "lunch", kcal: 470, protein: 20, diet: 2, region: ["br"], contains: ["egg"], fibre: true, highProtein: true,
      name: B("Arroz, frijoles, huevo cocido y col salteada", "Arroz, feijão, ovo cozido e couve refogada"),
      desc: B("Equilibrado · proteína + fibra", "Equilibrado · proteína + fibra") },
    { id: "br_pf_vegano", slot: "lunch", kcal: 430, protein: 15, diet: 0, region: ["br"], contains: [], fibre: true, lowGI: true, highProtein: true,
      name: B("Arroz, frijoles y calabaza salteada", "Arroz, feijão e abóbora refogada"),
      desc: B("Arroz con frijoles · proteína vegetal", "Arroz com feijão · proteína vegetal") },
    { id: "br_moqueca", slot: "lunch", kcal: 480, protein: 30, diet: 3, region: ["br"], contains: ["fish"], highProtein: true,
      name: B("Moqueca de pescado (suave) con arroz", "Moqueca de peixe (suave) com arroz"),
      desc: B("Proteína de alta calidad", "Proteína de alta qualidade") },
    { id: "br_escondidinho", slot: "lunch", kcal: 450, protein: 16, diet: 1, region: ["br"], contains: ["lactose"], soft: true,
      name: B("Escondidinho de mandioca con queso y verduras", "Escondidinho de mandioca com queijo e legumes"),
      lf_alt: B("Escondidinho de mandioca con queso sin lactosa", "Escondidinho de mandioca com queijo sem lactose"),
      desc: B("Puré blando gratinado", "Purê macio gratinado") },
    { id: "sc_guiso_lentejas", slot: "lunch", kcal: 460, protein: 18, diet: 0, region: ["southcone"], contains: [], fibre: true, highProtein: true,
      name: B("Guiso de lentejas con calabaza y arroz", "Ensopado de lentilha com abóbora e arroz"),
      desc: B("Guiso casero · proteína vegetal", "Ensopado caseiro · proteína vegetal") },
    { id: "sc_pollo_pure", slot: "lunch", kcal: 480, protein: 34, diet: 3, region: ["southcone"], contains: [], soft: true, highProtein: true,
      name: B("Pollo al horno con puré de calabaza", "Frango assado com purê de abóbora"),
      desc: B("Tierno y muy proteico", "Macio e muito proteico") },
    { id: "sc_polenta", slot: "lunch", kcal: 420, protein: 14, diet: 1, region: ["southcone"], contains: ["lactose"], soft: true, bland: true,
      name: B("Polenta con salsa de tomate y queso", "Polenta com molho de tomate e queijo"),
      lf_alt: B("Polenta con salsa de tomate y queso sin lactosa", "Polenta com molho de tomate e queijo sem lactose"),
      desc: B("Blanda y reconfortante · sin gluten", "Macia e reconfortante · sem glúten") },
    { id: "sc_tarta", slot: "lunch", kcal: 440, protein: 18, diet: 2, region: ["southcone"], contains: ["gluten", "lactose", "egg"], highProtein: true,
      name: B("Tarta de acelga y ricota", "Torta de acelga e ricota"),
      desc: B("Clásico casero · proteína y verdura", "Clássico caseiro · proteína e verdura") },
    { id: "gc_arroz_lentejas", slot: "lunch", kcal: 380, protein: 16, diet: 0, region: ALL, contains: [], soft: true, bland: true, lowOdour: true, lowFibre: true, lowGI: true, highProtein: true, gastric: true,
      name: B("Arroz blando con crema de lentejas", "Arroz macio com creme de lentilha"),
      desc: B("Blando, poco volumen y rico en proteína", "Macio, pouco volume e rico em proteína") },
    { id: "gc_pollo_pure", slot: "lunch", kcal: 400, protein: 28, diet: 3, region: ALL, contains: [], soft: true, bland: true, lowFibre: true, highProtein: true, gastric: true,
      name: B("Pollo desmenuzado con puré de papa (porción pequeña)", "Frango desfiado com purê de batata (porção pequena)"),
      desc: B("Blando y muy proteico · bien tolerado", "Macio e muito proteico · bem tolerado") },

    /* ---------- dinner ---------- */
    { id: "mx_sopa_pollo", slot: "dinner", kcal: 360, protein: 26, diet: 3, region: ["mx"], contains: [], soft: true, bland: true, highProtein: true,
      name: B("Sopa de verduras con pollo deshebrado", "Sopa de legumes com frango desfiado"),
      desc: B("Ligera, blanda y proteica", "Leve, macia e proteica") },
    { id: "mx_tacos_frijol", slot: "dinner", kcal: 380, protein: 14, diet: 0, region: ["mx"], contains: [], lowGI: true, highProtein: true, fibre: true,
      name: B("Tacos suaves de frijol y calabacita", "Tacos macios de feijão e abobrinha"),
      desc: B("Tortilla de maíz · proteína vegetal", "Tortilha de milho · proteína vegetal") },
    { id: "mx_calabacitas", slot: "dinner", kcal: 360, protein: 16, diet: 1, region: ["mx"], contains: ["lactose"], soft: true, lowGI: true,
      name: B("Calabacitas con queso fresco y tortillas de maíz", "Abobrinha com queijo fresco e tortilhas de milho"),
      lf_alt: B("Calabacitas con queso sin lactosa y tortillas de maíz", "Abobrinha com queijo sem lactose e tortilhas de milho"),
      desc: B("Cena ligera y suave", "Jantar leve e suave") },
    { id: "mx_huevo_verde", slot: "dinner", kcal: 380, protein: 20, diet: 2, region: ["mx"], contains: ["egg"], highProtein: true,
      name: B("Huevos en salsa verde suave con frijoles", "Ovos em molho verde suave com feijão"),
      desc: B("Proteína de alto valor biológico", "Proteína de alto valor biológico") },
    { id: "an_crema_zapallo", slot: "dinner", kcal: 340, protein: 11, diet: 0, region: ["andean"], contains: [], soft: true, bland: true, lowOdour: true, lowGI: true,
      name: B("Crema de zapallo con quinua", "Creme de abóbora com quinoa"),
      desc: B("Blanda y tibia · sin gluten ni lácteos", "Macio e morno · sem glúten nem laticínios") },
    { id: "an_quinua_verduras", slot: "dinner", kcal: 360, protein: 15, diet: 1, region: ["andean"], contains: ["lactose"], soft: true,
      name: B("Quinua con verduras y queso fresco", "Quinoa com legumes e queijo fresco"),
      lf_alt: B("Quinua con verduras y queso sin lactosa", "Quinoa com legumes e queijo sem lactose"),
      desc: B("Cena andina ligera", "Jantar andino leve") },
    { id: "an_sopa_quinua", slot: "dinner", kcal: 380, protein: 26, diet: 3, region: ["andean"], contains: [], soft: true, highProtein: true,
      name: B("Sopa de quinua con pollo", "Sopa de quinoa com frango"),
      desc: B("Blanda y muy proteica", "Macia e muito proteica") },
    { id: "an_tortilla_papa", slot: "dinner", kcal: 360, protein: 17, diet: 2, region: ["andean", "southcone"], contains: ["egg"], soft: true, highProtein: true,
      name: B("Tortilla de papa y verduras", "Omelete de batata e legumes"),
      desc: B("Blanda, proteica, fácil de preparar", "Macia, proteica, fácil de preparar") },
    { id: "br_canja", slot: "dinner", kcal: 350, protein: 24, diet: 3, region: ["br"], contains: [], soft: true, bland: true, lowOdour: true, lowFibre: true, highProtein: true,
      name: B("Canja (sopa de pollo con arroz)", "Canja de galinha"),
      desc: B("Reconfortante · suave para el estómago", "Reconfortante · leve para o estômago") },
    { id: "br_caldo_feijao", slot: "dinner", kcal: 320, protein: 14, diet: 0, region: ["br"], contains: [], soft: true, lowGI: true, highProtein: true,
      name: B("Caldo de frijol con col", "Caldo de feijão com couve"),
      desc: B("Tibio, blando y nutritivo", "Morno, macio e nutritivo") },
    { id: "br_omelete", slot: "dinner", kcal: 380, protein: 19, diet: 2, region: ["br"], contains: ["egg"], highProtein: true,
      name: B("Tortilla de verduras con arroz", "Omelete de legumes com arroz"),
      desc: B("Rápida y proteica", "Rápida e proteica") },
    { id: "br_pure_mandioquinha", slot: "dinner", kcal: 340, protein: 12, diet: 1, region: ["br"], contains: ["lactose"], soft: true, bland: true,
      name: B("Puré de mandioquinha con queso blanco", "Purê de mandioquinha com queijo branco"),
      lf_alt: B("Puré de mandioquinha con queso sin lactosa", "Purê de mandioquinha com queijo sem lactose"),
      desc: B("Muy blando · fácil de tragar", "Muito macio · fácil de engolir") },
    { id: "sc_sopa_calabaza", slot: "dinner", kcal: 320, protein: 11, diet: 1, region: ["southcone"], contains: ["lactose"], soft: true, bland: true,
      name: B("Sopa crema de calabaza con queso", "Sopa creme de abóbora com queijo"),
      lf_alt: B("Sopa crema de calabaza con queso sin lactosa", "Sopa creme de abóbora com queijo sem lactose"),
      desc: B("Suave y tibia", "Suave e morna") },
    { id: "sc_pollo_arroz", slot: "dinner", kcal: 400, protein: 30, diet: 3, region: ["southcone"], contains: [], soft: true, bland: true, lowFibre: true, highProtein: true,
      name: B("Pollo hervido con arroz blanco y zanahoria", "Frango cozido com arroz branco e cenoura"),
      desc: B("Muy bien tolerado · proteico", "Muito bem tolerado · proteico") },
    { id: "sc_locro", slot: "dinner", kcal: 400, protein: 14, diet: 0, region: ["southcone"], contains: [], fibre: true, highProtein: true,
      name: B("Locro suave de zapallo, maíz y porotos", "Locro suave de abóbora, milho e feijão"),
      desc: B("Guiso tradicional · proteína vegetal", "Ensopado tradicional · proteína vegetal") },
    { id: "gc_crema_pollo", slot: "dinner", kcal: 320, protein: 24, diet: 3, region: ALL, contains: [], soft: true, bland: true, lowFibre: true, highProtein: true, gastric: true,
      name: B("Crema de verduras con pollo desmenuzado (porción pequeña)", "Creme de legumes com frango desfiado (porção pequena)"),
      desc: B("Poco volumen, muy proteica", "Pouco volume, muito proteica") },
    { id: "gc_huevo_pure", slot: "dinner", kcal: 300, protein: 14, diet: 2, region: ALL, contains: ["egg"], soft: true, bland: true, lowFibre: true, highProtein: true, gastric: true,
      name: B("Huevo pochado con puré de calabaza", "Ovo pochê com purê de abóbora"),
      desc: B("Blando y ligero · sin azúcar", "Macio e leve · sem açúcar") },
    { id: "gc_garbanzo", slot: "dinner", kcal: 330, protein: 13, diet: 0, region: ALL, contains: [], soft: true, bland: true, lowFibre: true, highProtein: true, gastric: true,
      name: B("Arroz blando con crema de garbanzo", "Arroz macio com creme de grão-de-bico"),
      desc: B("Blando, vegano, rico en proteína", "Macio, vegano, rico em proteína") }
  ];

  /* fortification add-ons to close energy / protein gaps */
  ONCO.fortifiers = [
    { name: B("1 cdta de aceite de oliva o canola", "1 colher (chá) de azeite ou óleo de canola"), kcal: 45, protein: 0, contains: [] },
    { name: B("Puñado de maní o semillas", "Punhado de amendoim ou sementes"), kcal: 90, protein: 4, contains: ["nuts"], renalLimit: true },
    { name: B("Porción extra de arroz, papa o tortilla de maíz", "Porção extra de arroz, batata ou mandioca"), kcal: 130, protein: 3, contains: [], starch: true },
    { name: B("Medio aguacate", "Meio abacate"), kcal: 120, protein: 1, contains: [], renalLimit: true },
    { name: B("Porción extra de legumbres (frijol, lentejas)", "Porção extra de leguminosas (feijão, lentilha)"), kcal: 110, protein: 9, contains: [], proteinRich: true },
    { name: B("Vaso de leche", "Copo de leite"), kcal: 120, protein: 8, contains: ["lactose"], sub: B("Vaso de leche deslactosada", "Copo de leite sem lactose"), proteinRich: true },
    { name: B("Huevo cocido", "Ovo cozido"), kcal: 75, protein: 6, contains: ["egg"], diet: 2, proteinRich: true },
    { name: B("Medida de suplemento proteico indicado por el clínico", "Medida de suplemento proteico indicado pelo clínico"), kcal: 120, protein: 20, contains: [], proteinRich: true }
  ];

  ONCO.dietRank = { Vegan: 0, Vegetarian: 1, Eggetarian: 2, "Non-vegetarian": 3 };
})();
