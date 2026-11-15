/**
 * DATA LAYER: LABORATORIO DE CONTRATACIÓN PÚBLICA SECOP II (2021-2026)
 * “El Balance Real de las MiPymes en las Compras Públicas en Colombia”
 * 
 * Estructura Data-Driven para la narrativa y visualización de datos.
 * Cumple estrictamente con ARCHITECTURE_RULES.md.
 */

export const AUDITORIA_SECOP_DATA = {
  header: {
    badge: "Laboratorio de Inteligencia de Datos Públicos",
    title: "El Balance Real de las MiPymes en las Compras Públicas",
    subtitle: "Una investigación analítica sobre 482.348 procesos en SECOP II (2021–2026) que revela la paradoja de la competencia, la pérdida de eficiencia presupuestal y la concentración en administraciones municipales.",
    meta: {
      universo: "482.348 Convocatorias",
      contratos: "290.590 Adjudicaciones",
      contratistas: "49.434 Proveedores Únicos",
      periodo: "2021 – 2026 (SECOP II)",
      reproducibilidad: "seed = 42 (100% Replicable)"
    }
  },

  actos: [
    {
      id: "acto-1",
      numero: 1,
      tag: "El Deber Ser y la Promesa de la Balanza",
      titulo: "El Deber Ser: La Promesa de Nivelar la Cancha",
      bajada: "Con el propósito de superar las asimetrías de mercado, el legislador expidió el artículo 34 de la Ley 2069 de 2020 (que modificó el artículo 12 de la Ley 1150 de 2007), reglamentado posteriormente por el Gobierno Nacional mediante el Decreto 1860 de 2021.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Con el propósito de superar las asimetrías de mercado, el legislador expidió el artículo 34 de la Ley 2069 de 2020 (que modificó el artículo 12 de la Ley 1150 de 2007), reglamentado posteriormente por el Gobierno Nacional mediante el Decreto 1860 de 2021. Bajo el postulado de fortalecer el desarrollo empresarial territorial, la regulación autorizó limitar las convocatorias de contratación estatal inferiores a USD 125.000 a la participación exclusiva de MiPymes domiciliadas en el respectivo departamento o municipio, con la expectativa de irrigar recursos en la economía local e impulsar a las microempresas."
        }
      ],

      kpis: [
        { valor: "482.348", etiqueta: "Procesos Analizados", desc: "Universo evaluado en SECOP II" },
        { valor: "< USD 125k", etiqueta: "Tope de Reserva", desc: "Límite para convocatorias MiPyme" },
        { valor: "100%", etiqueta: "Promesa Regulatoria", desc: "Reserva de mercado a favor de MiPyme" }
      ],

      fichaTecnica: null
    },

    {
      id: "acto-2",
      numero: 2,
      tag: "La Pérdida de la Competencia Real",
      titulo: "La Cancha Vacía: La Pérdida de la Competencia Real",
      bajada: "¿Qué ocurrió en la práctica cuando se cerraron las convocatorias bajo el argumento de “proteger” a los negocios locales? En teoría debían llegar múltiples oferentes a disputar las oportunidades. Los datos reflejan lo contrario: la concurrencia se redujo drásticamente.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "En la teoría regulatoria, al limitar una licitación al ámbito municipal o departamental, se esperaba una amplia participación de oferentes locales. Sin embargo, al analizar las 310.126 convocatorias con concurrencia observable, la evidencia demuestra una contracción significativa en la disputa de las compras públicas."
        },
        {
          tipo: "bullet",
          titulo: "De 10 a 5 competidores en Concurso de Méritos:",
          texto: "En un concurso abierto ordinario se presentan en promedio 10,75 oferentes por convocatoria. Cuando el proceso se limita exclusivamente a MiPymes, la concurrencia se reduce a la mitad: solo llegan 5,42 propuestas en promedio."
        },
        {
          tipo: "bullet",
          titulo: "Soledad recurrente en Mínima Cuantía:",
          texto: "En las contrataciones de Mínima Cuantía, la limitación territorial hace que en casi 4 de cada 10 procesos (37,48%) se presente un único proponente. Lejos de multiplicarse las opciones, el cerramiento derivó en mesas con un solo participante."
        },
        {
          tipo: "destacado",
          texto: "Impacto acentuado en municipios intermedios y pequeños: En los municipios de 4ª, 5ª y 6ª categoría, la probabilidad de que un contrato termine en un único proponente se incrementa en más del doble (+133,4% en el Odds Ratio, OR = 2,3344, p < 10⁻³⁰⁰)."
        }
      ],

      kpis: [
        { valor: "-49.6%", etiqueta: "Caída de Oferentes", desc: "En Concurso de Méritos MiPyme (10,75 a 5,42)" },
        { valor: "37.5%", etiqueta: "Tasa Único Oferente", desc: "En Mínima Cuantía limitada a MiPymes" },
        { valor: "+133.4%", etiqueta: "Riesgo en Municipios 4, 5 y 6", desc: "OR = 2,3344 (p < 10^-300)" }
      ],

      fichaTecnica: {
        muestraEfectiva: "N = 310.126 convocatorias con concurrencia observable (OferentesUnicos > 0 y PrecioBase > 0).",
        pruebaParametrica: "Welch t-test: t = -6,5422, p = 6,11 x 10^-11 (Rechazo de igualdad de medias).",
        pruebaNoParametrica: "Mann-Whitney U: U = 5.563.918.181, p = 3,77 x 10^-33 (Distribuciones estocásticamente divergentes).",
        modeloEconometrico: "Logit Binomial: β_EsMiPyme = +0,0898 (p < 10^-15, OR = 1,0940); β_Es_Municipio_4_5_6 = +0,8478 (p < 10^-300, OR = 2,3344); Pseudo-R² McFadden = 0,0414, AUC-ROC = 0,6342."
      }
    },

    {
      id: "acto-3",
      numero: 3,
      tag: "El Fin del Ahorro y la Eficiencia",
      titulo: "El Fin del Ahorro Estatal: Captura al 100% del Presupuesto",
      bajada: "Cuando varias empresas compiten de verdad, buscan ser más eficientes para ganar y el erario público obtiene mejores condiciones. Pero cuando un contratista sabe que la cancha fue cerrada y que está solo en la mesa, cobra exactamente el 100% del presupuesto sin rebajar un solo peso.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "La competencia en las compras públicas no se mide únicamente en dinero, sino en eficiencia integral: mejores plazos, mayor calidad técnica y optimización de recursos. No obstante, cuando el análisis se centra en el valor monetario, es porque existen modalidades de contratación —como la Mínima Cuantía o las convocatorias directas por precio— cuyo único criterio de asignación es el presupuesto financiero disponible."
        },
        {
          tipo: "destacado",
          texto: "En más de 139.183 procesos analizados en Colombia (el 50,07% del total nacional evaluado), el contrato se firmó exactamente al 100% del presupuesto oficial, sin generar un solo peso de ahorro ni descuento para el Estado."
        },
        {
          tipo: "parrafo",
          texto: "En los Concursos de Méritos limitados a MiPyme, el 85,09% de los contratos se adjudicaron al centavo del tope presupuestal. La mediana de descuento obtenida por las entidades compradoras fue exactamente de 0,00%: al no haber puja real, el techo financiero de referencia se convirtió en la tarifa obligatoria del contratista solitario."
        }
      ],

      kpis: [
        { valor: "139.183", etiqueta: "Contratos al 100%", desc: "50,07% de adjudicaciones al tope máximo" },
        { valor: "85.09%", etiqueta: "Concursos MiPyme al Tope", desc: "Frente al 83,24% en procesos abiertos" },
        { valor: "0.00%", etiqueta: "Descuento Mediano", desc: "Ahorro nulo en convocatorias limitadas" }
      ],

      fichaTecnica: {
        ratioPresupuestal: "RAP_i = ValorTotalAdjudicacion_i / PrecioBase_i. Descuento_i = (1 - RAP_i) x 100%.",
        banderaAdjudicacionTope: "Adjudicacion_Sin_Ahorro = 1 si RAP_i >= 0,999 o |PrecioBase - Adjudicacion| < $50.000 COP.",
        universoEvaluado: "277.940 procesos con contrato firmado y presupuesto financiero válido.",
        hallazgoFiscal: "La anulación de la competencia cancela la elasticidad precio de la oferta, induciendo una fijación de precios al límite presupuestal superior."
      }
    },

    {
      id: "acto-4",
      numero: 4,
      tag: "Anomalía en la Concentración de Contratos",
      titulo: "La Campana de Contratistas y la Anomalía Hiper-Recurrente",
      bajada: "En un mercado natural es normal que una empresa activa gane múltiples contratos a lo largo del año si compite en diferentes departamentos y entidades. Lo que resulta estadísticamente atípico es acumular decenas o cientos de contratos adjudicados por una misma y única administración municipal.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Si se analiza el universo de los 49.434 contratistas registrados en SECOP II, el comportamiento esperado frente a una misma entidad compradora es una distribución altamente concentrada en la base: el 74,4% de los proveedores gana entre 1 y 3 contratos con una misma alcaldía o despacho público a lo largo de los años."
        },
        {
          tipo: "destacado",
          texto: "Sin embargo, los modelos de detección de atipicidad estadística identificaron una cola anómala de 2.994 contratistas (con puntuación robusta Z_MAD > 3,5) que acumulan entre 40 y más de 140 contratos otorgados de manera sistemática por una misma administración local."
        },
        {
          tipo: "parrafo",
          texto: "Este grupo atípico, que representa el 6,05% del universo de contratistas, concentra más de 20.932 adjudicaciones por un valor superior a los $938.000 millones de pesos, combinando una recurrencia extrema con tasas de adjudicación a proponente único superiores al 60%."
        }
      ],

      kpis: [
        { valor: "2.994", etiqueta: "Contratistas Atípicos", desc: "Outliers con Z_MAD > 3,5 e IMIL >= 0,80" },
        { valor: "$938.361 M", etiqueta: "Monto Concentrado", desc: "Acumulado por este grupo atípico" },
        { valor: "74.4%", etiqueta: "Comportamiento Típico", desc: "Proveedores con 1 a 3 contratos por entidad" }
      ],

      fichaTecnica: {
        poblacionEvaluada: "49.434 contratistas únicos (NIT) en 290.590 contratos efectivos.",
        algoritmoMAD: "Z-Score Robusto de Iglewicz & Hoaglin: M_j = 0,6745 * (K_j - Mediana(K)) / MAD(K). Mediana = 2,0, MAD = 1,0.",
        umbralAnomalia: "M_j > 3,5 aísla a contratistas con recurrencia atípica en una misma entidad compradora.",
        divergenciaTukey: "Fences de Tukey en valor: Q3 + 3*IQR = $1.854 millones COP (4.039 contratistas en facturación acumulada)."
      }
    },

    {
      id: "acto-5",
      numero: 5,
      tag: "El Negocio Cautivo y el Cliente Único",
      titulo: "El Negocio Cautivo: La Concentración del Cliente Único",
      bajada: "Ganar volumen de contratos no es una señal de alerta si la empresa participa y gana licitaciones abiertas en diferentes regiones del país. La anomalía económica surge cuando una empresa concentra más de 100 contratos y casi el 100% de su facturación proviene de un solo despacho municipal.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Para medir el grado de dependencia institucional se formuló el Índice de Monopolio Institucional Local (IMIL), el cual calcula de 0% a 100% qué porción de los contratos de un contratista fue otorgada por una sola entidad compradora principal."
        },
        {
          tipo: "bullet",
          titulo: "Asociación M******* d* V*** (IMIL = 1,00):",
          texto: "107 contratos por $1.450 millones adjudicados en su totalidad (100,0%) por un mismo despacho municipal. En el 86,0% de los procesos no enfrentó competidor alguno y en el 90,7% cobró exactamente el 100% del presupuesto oficial."
        },
        {
          tipo: "bullet",
          titulo: "Sociedad E****** SAS (IMIL = 0,99):",
          texto: "112 contratos por $4.251 millones, de los cuales el 99,1% (111 procesos) provinieron de la misma administración municipal, tramitando el 87,5% de su carga contractual bajo reserva MiPyme."
        },
        {
          tipo: "bullet",
          titulo: "Fundación F******** (IMIL = 0,97):",
          texto: "140 contratos por $5.120 millones con una concentración del 97,1% en un único municipio, adjudicándose el 76,4% de los procesos en calidad de proponente solitario."
        }
      ],

      kpis: [
        { valor: "1.00", etiqueta: "IMIL Entidad A", desc: "107 de 107 contratos con la misma administración" },
        { valor: "0.99", etiqueta: "IMIL Entidad B", desc: "111 de 112 contratos con un solo despacho" },
        { valor: "0.97", etiqueta: "IMIL Entidad C", desc: "136 de 140 contratos adjudicados al mismo actor" }
      ],

      fichaTecnica: {
        formulaIMIL: "IMIL_j = max_e (K_{je}) / K_{j,total}. Concentración de la cartera del proveedor en una sola entidad.",
        cuadranteCritico: "K_j >= 3 & IMIL_j >= 0,80 & % Único Oferente >= 60%.",
        casosEvaluados: "Contratistas analizados en municipios de diversas subregiones con alta cautividad presupuestal.",
        evidenciaEstadistica: "Configuración empírica de relaciones bilaterales cerradas y fraccionamiento de compras menores."
      }
    },

    {
      id: "acto-6",
      numero: 6,
      tag: "Vías de Adjudicación y Entidades sin Ánimo de Lucro",
      titulo: "El Caballo de Troya: Mínima Cuantía y Desviación a Entidades sin Ánimo de Lucro",
      bajada: "Al integrar las variables de modalidad de selección y naturaleza jurídica, se identifica el mecanismo recurrente: el 97,45% de los contratos de los contratistas atípicos se tramitaron mediante Mínima Cuantía, y $90.000 millones reservados por ley para MiPymes comerciales fueron adjudicados a Fundaciones y Asociaciones.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "El artículo 12 de la Ley 1150 de 2007 (modificado por el artículo 34 de la Ley 2069 de 2020) y el Decreto 1860 de 2021 condicionan las convocatorias limitadas a MiPyme exclusivamente a empresas mercantiles con ánimo de lucro. Pese a esta prohibición legal y reglamentaria, la investigación identificó 1.037 contratos adjudicados bajo reserva MiPyme por más de $90.000 millones a 401 Fundaciones, Asociaciones y Corporaciones que carecen legalmente de dicha calidad comercial."
        },
        {
          tipo: "destacado",
          texto: "Nota metodológica y jurídica sobre Entidades de Economía Solidaria: Cabe advertir que la presente investigación no entró a verificar ni a calificar si alguna de las personas jurídicas adjudicatarias ostentaba o no la condición de entidad de economía solidaria o mutualista amparada por la excepción del artículo 23 de la Ley 2069 de 2020 y el Decreto 1860 de 2021 (que asimila a las MiPymes únicamente a cooperativas y formas asociativas solidarias). No obstante, aun frente a dicha salvedad legal, la irregularidad persiste de forma insalvable respecto de las fundaciones: de conformidad con la Ley 454 de 1998, el Sistema de Economía Solidaria está compuesto privativamente por organizaciones de base asociativa y autogestionaria (cooperativas, asociaciones mutuales y fondos de empleados); las fundaciones, al constituir patrimonios autónomos afectados a un fin de utilidad común sin base asociativa de reparto de servicios, están absoluta y legalmente excluidas de la economía solidaria. Por consiguiente, su participación y adjudicación en convocatorias reservadas a MiPymes constituye una abierta vulneración a las reglas de habilitación de la contratación estatal."
        },
        {
          tipo: "bullet",
          titulo: "El colador de la Mínima Cuantía:",
          texto: "El 97,45% de los contratos del grupo atípico (20.399 contratos por $827.388 millones) se tramitaron bajo la modalidad de Mínima Cuantía: procedimientos abreviados con menores requisitos de experiencia y una tasa de único oferente del 83,15%."
        }
      ],

      kpis: [
        { valor: "97.45%", etiqueta: "Mínima Cuantía en Grupo Crítico", desc: "20.399 contratos por $827.388 millones" },
        { valor: "$90.034 M", etiqueta: "En ESAL bajo Reserva MiPyme", desc: "1.037 contratos adjudicados a 401 entidades" },
        { valor: "p = 0.00001", etiqueta: "Significancia Chi-Cuadrado", desc: "χ² = 19,50 (OR = 1,0552 en Mínima Cuantía)" }
      ],

      fichaTecnica: {
        universoESAL: "1.037 contratos adjudicados a 401 personas jurídicas sin ánimo de lucro bajo condición de reserva mercantil.",
        desgloseModalESAL: "Mínima Cuantía: 752 contratos (72,52%, $27.688 M); Selección Abreviada: 273 contratos (26,33%, $59.763 M); Concurso de Méritos: 12 contratos (1,16%, $2.583 M).",
        contingenciaChiCuadrado: "Mínima Cuantía (N = 253.012): Abiertos (39,42% único) vs MiPyme (40,71% único); χ² = 19,5014, p = 1,0052 x 10^-5, Odds Ratio = 1,0552 [IC 95%: 1,0303 - 1,0806].",
        violacionLegal: "Vulneración del régimen de limitación comercial al habilitar personas jurídicas sin ánimo de lucro en convocatorias reservadas a MiPymes mercantiles."
      }
    }
  ]
};
