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
      contratos: "290.590",
      contratistas: "49.434 Proveedores Únicos",
      periodo: "2021 – 2026 (SECOP II)"
    },
    descargas: {
      resultadosUrl: "/assets/docs/datos-auditoria-mipymes-secop-ii.xlsx",
      resultadosLabel: "Tablas Procesadas (.xlsx)",
      baseOriginalUrl: "https://drive.google.com/drive/folders/19pa9GXrak6BgKRW8kz5FajXp8MhSYoHs?usp=sharing",
      baseOriginalLabel: "Base Original SECOP II (Drive)"
    },
    kpis: [
      {
        etiqueta: "Convocatorias",
        valor: "482.348",
        desc: "Procesos deduplicados en SECOP II",
        labelClass: "text-stone-500",
        valueClass: "text-stone-900"
      },
      {
        etiqueta: "Sin Rebaja",
        valor: "139.183",
        desc: "50,07% al 100% del tope oficial",
        labelClass: "text-rose-700 font-bold",
        valueClass: "text-rose-700"
      },
      {
        etiqueta: "Riesgo Municipal",
        valor: "OR = 2,33",
        desc: "Momios de único oferente en cat. 4ª, 5ª y 6ª",
        labelClass: "text-amber-800 font-bold",
        valueClass: "text-amber-800"
      },
      {
        etiqueta: "Desviación a ESAL",
        valor: "$90.034 M",
        desc: "Adjudicados a 401 ESAL en reserva MiPyme",
        labelClass: "text-rose-800 font-bold",
        valueClass: "text-rose-800"
      }
    ]
  },

  fichaTecnicaLabels: {
    marcoNormativo: "Marco normativo",
    oficioMincit: "Oficio MINCIT",
    universoBase: "Universo base",
    muestraEfectiva: "Muestra efectiva",
    pruebaParametrica: "Prueba paramétrica",
    pruebaNoParametrica: "Prueba no paramétrica",
    modeloEconometrico: "Modelo econométrico",
    ratioPresupuestal: "Ratio presupuestal (RAP)",
    banderaAdjudicacionTope: "Criterio de adjudicación al tope",
    universoEvaluado: "Universo evaluado",
    hallazgoFiscal: "Hallazgo fiscal",
    poblacionEvaluada: "Población evaluada",
    algoritmoMAD: "Algoritmo MAD",
    umbralAnomalia: "Umbral de anomalía",
    divergenciaTukey: "Divergencia de Tukey",
    formulaIMIL: "Fórmula IMIL",
    cuadranteCritico: "Cuadrante crítico",
    casosEvaluados: "Casos evaluados",
    evidenciaEstadistica: "Evidencia estadística",
    universoESAL: "Universo ESAL",
    desgloseModalESAL: "Desglose modal ESAL",
    contingenciaChiCuadrado: "Contingencia Chi-cuadrado",
    violacionLegal: "Inconsistencia normativa"
  },

  actos: [
    {
      id: "acto-1",
      numero: 1,
      tag: "El Deber Ser y la Promesa de la Balanza",
      titulo: "El Deber Ser: La Promesa de Nivelar la Cancha",
      bajada: "La reforma de 2020 autorizó cerrar convocatorias inferiores a USD 125.000 para impulsar a las MiPymes territoriales, pero se implementó sin línea base ni estudios que acrediten su impacto productivo.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Con el propósito de superar las asimetrías de mercado, el legislador expidió el artículo 34 de la Ley 2069 de 2020 (que modificó el artículo 12 de la Ley 1150 de 2007), reglamentado posteriormente por el Gobierno Nacional mediante el Decreto 1860 de 2021. Bajo el postulado de fortalecer el desarrollo empresarial territorial, la regulación autorizó limitar las convocatorias de contratación estatal inferiores a USD 125.000 a la participación exclusiva de MiPymes domiciliadas en el respectivo departamento o municipio, con la expectativa de irrigar recursos en la economía local e impulsar a las microempresas."
        },
        {
          tipo: "destacado",
          texto: "Sin embargo, la política carece de verificación oficial de resultados: mediante el Oficio MINCIT ODEE 1-2026-034937, el Ministerio de Comercio, Industria y Turismo certificó que no cuenta con estudios técnicos ni evaluaciones empíricas que midan el impacto de la reserva MiPyme sobre la productividad, la generación de empleo o el crecimiento en ventas de las pequeñas empresas beneficiarias."
        }
      ],

      kpis: [
        { valor: "482.348", etiqueta: "Procesos Analizados", desc: "Universo deduplicado en SECOP II" },
        { valor: "< USD 125.000", etiqueta: "Tope de Reserva", desc: "Límite para convocatorias MiPyme" },
        { valor: "0 estudios", etiqueta: "Evaluación MINCIT", desc: "Oficio ODEE 1-2026-034937" }
      ],

      fichaTecnica: {
        marcoNormativo: "Artículos 13 y 333 de la Constitución Política; Ley 590 de 2000 (Art. 2); Ley 1150 de 2007 (Art. 12); Ley 2069 de 2020 (Art. 34); Decreto Reglamentario 1860 de 2021.",
        oficioMincit: "Oficio MINCIT ODEE 1-2026-034937 certificando ausencia de estudios empíricos de impacto sobre productividad, formalización laboral o ventas MiPyme.",
        universoBase: "482.348 procesos deduplicados de SECOP II (2021–2026) con verificación a nivel de proceso licitatorio."
      }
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
          texto: "Sobre el total de convocatorias de Mínima Cuantía (incluyendo procesos sin ofertas en el denominador), la limitación territorial eleva los procesos con único proponente del 34,16% al 37,48%. Si se restringe el cálculo únicamente a procesos con al menos un oferente (submuestra del Acto 6), la cifra alcanza el 40,71%."
        },
        {
          tipo: "destacado",
          texto: "Impacto acentuado en municipios intermedios y pequeños: En municipios de 4ª, 5ª y 6ª categoría, la razón de momios (Odds Ratio) de terminar con un único proponente se más que duplica frente a las grandes ciudades, evidenciando que el cerramiento en mercados locales estrechos profundiza la ausencia de competidores."
        }
      ],

      kpis: [
        { valor: "-49,6%", etiqueta: "Caída de Oferentes", desc: "En Concurso de Méritos MiPyme (10,75 a 5,42)" },
        { valor: "37,48%", etiqueta: "Tasa Único Oferente", desc: "En Mínima Cuantía limitada a MiPymes (total convocatorias)" },
        { valor: "OR = 2,33", etiqueta: "Razón de Momios Municipal", desc: "Más del doble de momios de único oferente en categorías 4, 5 y 6" }
      ],

      fichaTecnica: {
        muestraEfectiva: "N = 310.126 convocatorias con concurrencia observable (OferentesUnicos > 0 y PrecioBase > 0). La tasa de 37,48% en Mínima Cuantía corresponde al universo total de convocatorias de dicha modalidad (réplica Tabla 2 CCE).",
        pruebaParametrica: "Welch t-test: t = -6,5422, p = 6,11 × 10⁻¹¹ (Rechazo de igualdad de medias).",
        pruebaNoParametrica: "Mann-Whitney U: U = 5.563.918.181, p = 3,77 × 10⁻³³ (Distribuciones estocásticamente divergentes).",
        modeloEconometrico: "Logit Binomial: β_EsMiPyme = +0,0898 (p < 10⁻¹⁵, OR = 1,0940); β_Es_Municipio_4_5_6 = +0,8478 (p < 10⁻³⁰⁰, OR = 2,3344); Pseudo-R² McFadden = 0,0414, AUC-ROC = 0,6342."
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
          texto: "La competencia en las compras públicas no se mide únicamente en dinero, sino en eficiencia integral: mejores plazos, mayor calidad técnica y optimización de recursos. Sin embargo, en la Mínima Cuantía —el procedimiento donde por mandato legal el menor precio es el único criterio de adjudicación—, la limitación territorial neutralizó la puja económica: las adjudicaciones al techo presupuestal subieron de 47,31% en convocatorias abiertas a 50,96% en procesos limitados a MiPymes, mientras el descuento mediano para el Estado se desplomó de 0,73% a apenas 0,13%."
        },
        {
          tipo: "destacado",
          texto: "El efecto de la soledad es contundente en Mínima Cuantía MiPyme: cuando compiten dos o más oferentes, el Estado logra un descuento mediano del 4,46% y solo el 37,51% de los contratos se firma al techo. En cambio, cuando queda un único proponente en la mesa, el cobro al 100% del presupuesto oficial se dispara al 70,90% (8.188 contratos) y el ahorro mediano se extingue a exactamente 0,00%."
        },
        {
          tipo: "parrafo",
          texto: "El mismo patrón se replica en Selección Abreviada (donde las adjudicaciones al tope suben de 51,8% a 57,80% bajo reserva MiPyme, con 0,02% de descuento mediano) y en el consolidado nacional (139.183 contratos, equivalentes al 50,07% del país). Más aún, este mecanismo de precio pleno constituye el vehículo financiero que alimenta a los contratistas hiper-recurrentes de los siguientes capítulos: en el grupo crítico con alta cautividad institucional (IMIL ≥ 0,80 y Z_MAD > 3,5), 13.014 contratos de Mínima Cuantía (el 65,88%) se adjudicaron al 100% del presupuesto base por $458.910 millones, con un descuento mediano de 0,00%. (Se excluye del análisis de descuento el Concurso de Méritos, dado que por ley el valor de la oferta no otorga puntaje en dicha modalidad)."
        }
      ],

      kpis: [
        { valor: "70,90%", etiqueta: "Mínima Cuantía (Único Oferente)", desc: "Al tope oficial vs. 37,51% con pluralidad" },
        { valor: "0,00% vs. 4,46%", etiqueta: "Ahorro Mediano MC MiPyme", desc: "Único oferente frente a procesos con pluralidad" },
        { valor: "$458.910 M", etiqueta: "Grupo Crítico MC al 100%", desc: "13.014 contratos (65,88%) en IMIL ≥ 0,80 y Z_MAD > 3,5" }
      ],

      fichaTecnica: {
        ratioPresupuestal: "RAP_i = ValorTotalAdjudicacion_i / PrecioBase_i. Descuento_i = (1 - RAP_i) × 100%.",
        banderaAdjudicacionTope: "Adjudicacion_Sin_Ahorro = 1 si RAP_i ≥ 0,999 o |PrecioBase - Adjudicacion| < $50.000 COP.",
        universoEvaluado: "277.940 contratos con presupuesto base válido; en Mínima Cuantía: 197.212 abiertos (47,31% al tope; mediana 0,73%) vs. 29.197 MiPyme (50,96% al tope; mediana 0,13%).",
        hallazgoFiscal: "En Mínima Cuantía MiPyme con pluralidad (N = 16.755) el ahorro mediano es 4,46%, pero cae a 0,00% con único oferente (N = 11.548; 70,90% al tope). En el grupo crítico (IMIL ≥ 0,80 y Z_MAD > 3,5), 13.014 de 19.754 contratos de MC (65,88%) se adjudicaron al 100% por $458.910 millones (cifra limpia excluyendo errores extremos de digitación)."
      }
    },

    {
      id: "acto-4",
      numero: 4,
      tag: "Anomalía en la Concentración de Contratos",
      titulo: "Distribución de Densidad (Cola Larga) y la Anomalía Hiper-Recurrente",
      bajada: "En un mercado natural es normal que una empresa activa gane múltiples contratos a lo largo del año si compite en diferentes departamentos y entidades. Lo que resulta estadísticamente atípico es acumular decenas o cientos de contratos adjudicados por una misma y única administración municipal.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Si se analiza el universo de los 49.434 contratistas únicos registrados en SECOP II (2021–2026), el comportamiento esperado frente a una misma entidad compradora sigue una distribución de densidad altamente asimétrica positiva: el 74,4% de los proveedores gana entre 1 y 3 contratos (con mediana en 2 y moda en 1 a 2 contratos)."
        },
        {
          tipo: "destacado",
          texto: "Al aplicar el filtro robusto de atipicidad estadística (Z_MAD > 3,5, que con Mediana = 2,0 y MAD = 1,0 corta matemáticamente en K ≥ 8 contratos), emergen 2.994 contratistas atípicos que superan ampliamente el rango natural y acumulan 20.932 adjudicaciones. En el extremo derecho de esta cola larga aparecen casos severos que superan los 40, 100 y hasta 140 contratos otorgados de forma reiterada por una misma administración local."
        },
        {
          tipo: "parrafo",
          texto: "Este grupo atípico, que representa el 6,05% del universo de contratistas del país, concentra $938.361 millones (más de $938.000 millones), combinando una recurrencia extrema con tasas de adjudicación a proponente único superiores al 60%."
        }
      ],

      kpis: [
        { valor: "2.994", etiqueta: "Contratistas Atípicos", desc: "Superan umbral Z_MAD > 3,5 (K ≥ 8 contratos)" },
        { valor: "$938.361 M", etiqueta: "Monto Concentrado", desc: "20.932 adjudicaciones en la cola atípica" },
        { valor: "74,4%", etiqueta: "Comportamiento Típico", desc: "Proveedores con 1 a 3 contratos en 5 años" }
      ],

      fichaTecnica: {
        poblacionEvaluada: "49.434 contratistas únicos (NIT) en 290.590 contratos efectivos.",
        algoritmoMAD: "Z-Score Robusto de Iglewicz & Hoaglin: M_j = 0,6745 × (K_j - Mediana(K)) / MAD(K). Con Mediana = 2,0 y MAD = 1,0.",
        umbralAnomalia: "M_j > 3,5 equivale matemáticamente a K_j ≥ 8 contratos (3,5 / 0,6745 + 2 = 7,19), aislando 2.994 contratistas atípicos; los casos extremos de la cola superan 40 a 140+ contratos.",
        divergenciaTukey: "Fences de Tukey en valor: Q3 + 3 × IQR = $1.854 millones COP (4.039 contratistas en facturación acumulada)."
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
          texto: "Para medir el grado de dependencia institucional se formuló el Índice de Monopolio Institucional Local (IMIL), el cual calcula de 0,00 a 1,00 (0% a 100%) qué proporción de los contratos de un proveedor fue otorgada por una sola entidad compradora principal."
        },
        {
          tipo: "parrafo",
          texto: "Cuando un contratista supera el umbral de cautividad (IMIL ≥ 0,80) con un volumen elevado de contratos (K_j ≥ 30) y tasas mayoritarias de único proponente, deja de comportarse como un actor competitivo del mercado abierto para operar como un proveedor cautivo de un único despacho. Explore a continuación los 3 casos emblemáticos documentados en el cuadrante crítico."
        }
      ],

      kpis: [
        { valor: "1,00", etiqueta: "IMIL Caso A", desc: "107 de 107 contratos con la misma administración" },
        { valor: "0,99", etiqueta: "IMIL Caso B", desc: "111 de 112 contratos con un solo despacho" },
        { valor: "0,97", etiqueta: "IMIL Caso C", desc: "136 de 140 contratos adjudicados al mismo actor" }
      ],

      fichaTecnica: {
        formulaIMIL: "IMIL_j = max_e (K_{je}) / K_{j,total}. Concentración de la cartera del proveedor en una sola entidad.",
        cuadranteCritico: "K_j ≥ 30 & IMIL_j ≥ 0,80 & % Único Oferente ≥ 60%.",
        casosEvaluados: "3 casos emblemáticos anonimizados en el cuadrante de monopolio institucional local (107, 112 y 140 contratos).",
        evidenciaEstadistica: "Configuración empírica de relaciones bilaterales cerradas y fraccionamiento reiterado de compras menores."
      }
    },

    {
      id: "acto-6",
      numero: 6,
      tag: "Vías de Adjudicación y Entidades sin Ánimo de Lucro",
      titulo: "El Caballo de Troya: Mínima Cuantía y Desviación a Entidades sin Ánimo de Lucro",
      bajada: "Al integrar las variables de modalidad de selección y naturaleza jurídica, se identifica el mecanismo recurrente: el 97,45% de los contratos de los contratistas atípicos se tramitaron mediante Mínima Cuantía, y $90.034 millones reservados por ley para MiPymes comerciales fueron adjudicados a Fundaciones y Asociaciones.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "El artículo 12 de la Ley 1150 de 2007 (modificado por el artículo 34 de la Ley 2069 de 2020) y el Decreto 1860 de 2021 condicionan las convocatorias limitadas a MiPyme exclusivamente a empresas mercantiles con ánimo de lucro. Pese a esta restricción legal y reglamentaria, la investigación identificó 1.037 contratos adjudicados bajo reserva MiPyme por $90.034 millones (más de $90.000 millones) a 401 Fundaciones, Asociaciones y Corporaciones que carecen legalmente de dicha calidad comercial."
        },
        {
          tipo: "bullet",
          titulo: "El colador de la Mínima Cuantía:",
          texto: "El 97,45% de los contratos del grupo atípico (20.399 contratos por $827.388 millones) se tramitaron bajo la modalidad de Mínima Cuantía: procedimientos abreviados con menores requisitos de experiencia y una tasa de único oferente del 83,15%."
        },
        {
          tipo: "acordeon",
          titulo: "Nota metodológica y jurídica sobre Entidades de Economía Solidaria",
          texto: "Cabe advertir que la presente investigación no entró a verificar ni a calificar si alguna de las personas jurídicas adjudicatarias ostentaba o no la condición de entidad de economía solidaria o mutualista amparada por la excepción del artículo 23 de la Ley 2069 de 2020 y el Decreto 1860 de 2021 (que asimila a las MiPymes únicamente a cooperativas y formas asociativas solidarias). No obstante, aun frente a dicha salvedad legal, la irregularidad persiste de forma insalvable respecto de las fundaciones: de conformidad con la Ley 454 de 1998, el Sistema de Economía Solidaria está compuesto privativamente por organizaciones de base asociativa y autogestionaria (cooperativas, asociaciones mutuales y fondos de empleados); las fundaciones, al constituir patrimonios autónomos afectados a un fin de utilidad común sin base asociativa de reparto de servicios, están absoluta y legalmente excluidas de la economía solidaria. Por consiguiente, su participación y adjudicación en convocatorias reservadas a MiPymes constituye una abierta vulneración a las reglas de habilitación de la contratación estatal."
        }
      ],

      kpis: [
        { valor: "97,45%", etiqueta: "Mínima Cuantía en Grupo Crítico", desc: "20.399 contratos por $827.388 millones" },
        { valor: "$90.034 M", etiqueta: "En ESAL bajo Reserva MiPyme", desc: "1.037 contratos adjudicados a 401 entidades" },
        { valor: "p = 0,00001", etiqueta: "Significancia Chi-Cuadrado", desc: "χ² = 19,50 (OR = 1,0552 en Mínima Cuantía)" }
      ],

      fichaTecnica: {
        universoESAL: "1.037 contratos adjudicados por $90.034 millones a 401 personas jurídicas sin ánimo de lucro bajo condición de reserva mercantil.",
        desgloseModalESAL: "Mínima Cuantía: 752 contratos (72,52%, $27.688 M); Selección Abreviada: 273 contratos (26,33%, $59.763 M); Concurso de Méritos: 12 contratos (1,16%, $2.583 M).",
        contingenciaChiCuadrado: "Submuestra Mínima Cuantía con concurrencia observable (OferentesUnicos > 0, N = 253.012, excluyendo procesos sin ofertas): Abiertos (39,42% único) vs. MiPyme (40,71% único); χ² = 19,5014, p = 1,0052 × 10⁻⁵, OR = 1,0552 [IC 95%: 1,0303 – 1,0806]. (Sobre el total bruto incluyendo desiertos reportado en el Acto 2, la tasa MiPyme es 37,48%).",
        violacionLegal: "Vulneración del régimen de limitación comercial al habilitar personas jurídicas sin ánimo de lucro —en particular fundaciones— en convocatorias reservadas a MiPymes mercantiles."
      }
    }
  ]
};
