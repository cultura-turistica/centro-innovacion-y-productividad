/**
 * DATA LAYER: LABORATORIO DE AUDITORÍA FORENSE SECOP II (2021-2026)
 * "El Balance Real de las MiPymes en las Compras Públicas en Colombia"
 * 
 * Estructura Data-Driven para los 6 Actos del Data Storytelling.
 * Cumple estrictamente con ARCHITECTURE_RULES.md (Capa de datos desacoplada de UI).
 */

export const AUDITORIA_SECOP_DATA = {
  header: {
    badge: "Laboratorio Forense de Contratación Estatal",
    title: "El Balance Real de las MiPymes en las Compras Públicas",
    subtitle: "Una investigación analítica sobre 482.348 procesos en SECOP II (2021-2026) que revela la paradoja de la competencia, el fin del ahorro público y la captura de rentas en municipios de 4ª, 5ª y 6ª categoría.",
    meta: {
      universo: "482.348 Convocatorias",
      contratos: "290.590 Adjudicaciones",
      contratistas: "49.434 Proveedores Únicos",
      periodo: "2021 – 2026 (SECOP II)",
      reproducibilidad: "seed = 42 (100% Determinístico)"
    }
  },

  actos: [
    {
      id: "acto-1",
      numero: 1,
      tag: "La Promesa y el Deber Ser",
      titulo: "El Balance que se Buscaba (La Promesa Rota)",
      bajada: "Durante décadas, las pequeñas empresas de provincia enfrentaron una cancha inclinada contra gigantes de las capitales. La ley prometió nivelar la balanza cerrando procesos para MiPymes locales. Pero el Estado confesó que no tiene un solo estudio que demuestre que sirvió.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Durante décadas, la contratación pública en Colombia funcionó como una cancha inclinada: las pequeñas empresas locales de los municipios más apartados tenían que competir de frente contra los gigantes económicos de las grandes capitales, perdiendo casi siempre."
        },
        {
          tipo: "destacado",
          texto: "Para corregir esta desigualdad histórica, el Congreso expidió la Ley 590 de 2000 y el Gobierno Nacional el Decreto 1860 de 2021. La promesa era sencilla e inspiradora: nivelar la balanza. Se ordenó que las convocatorias de menor cuantía pudieran 'cerrarse' exclusivamente para las MiPymes locales, garantizando que el dinero público se quedara en la región, creando empleo local y fortaleciendo el tejido empresarial de los pueblos de 4ª, 5ª y 6ª categoría."
        },
        {
          tipo: "parrafo",
          texto: "Sin embargo, detrás de esa noble promesa existía un vacío silencioso: al solicitarle formalmente al Ministerio de Comercio, Industria y Turismo (MINCIT) los estudios técnicos que demostraran si esta reserva de mercado generó empleo o aumentó las ventas de las pequeñas empresas, la respuesta oficial fue categórica: el Estado no tiene ni un solo estudio que demuestre que la medida haya tenido impacto productivo."
        }
      ],

      kpis: [
        { valor: "482.348", etiqueta: "Procesos Analizados", desc: "Universo total SECOP II 2021-2026" },
        { valor: "0", etiqueta: "Estudios de Impacto MINCIT", desc: "Confesión en Oficio ODEE 1-2026-034937" },
        { valor: "100%", etiqueta: "Promesa Regulatoria", desc: "Reserva de mercado a favor de MiPyme" }
      ],

      fichaTecnica: {
        marcoNormativo: "Artículos 13 y 333 de la Constitución Política; Ley 590 de 2000 (Art. 2); Ley 1150 de 2007 (Art. 12); Ley 2069 de 2020; Decreto Reglamentario 1860 de 2021.",
        confesionInstitucional: "Oficio MINCIT ODEE 1-2026-034937 certificando ausencia absoluta de estudios empíricos de productividad, formalización laboral o competitividad territorial.",
        universoBase: "482.348 registros brutos de SECOP II (Hoja tbl_BaseEMAE de datos_contratacion.xlsx).",
        diagnosticoForense: "Implementación de una política de restricción de oferta sin línea de base econométrica ni sistema de monitoreo de impacto real."
      }
    },

    {
      id: "acto-2",
      numero: 2,
      tag: "La Cancha Vacía",
      titulo: "La Pérdida de la Competencia Real",
      bajada: "¿Qué ocurrió en la vida real cuando se cerró la cancha para 'proteger' a las empresas locales? En teoría debían llegar decenas de microempresas a competir. Los datos demuestran exactamente lo contrario: la cancha se vació.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "En la teoría del regulador, al limitar una licitación al ámbito municipal o departamental, se desataría una fiesta de pequeños emprendedores compitiendo con entusiasmo. Al procesar las 310.126 convocatorias con oferentes observables, la evidencia empírica desnuda una realidad opuesta."
        },
        {
          tipo: "bullet",
          titulo: "De 10 a 5 competidores en Concurso de Méritos:",
          texto: "En un concurso abierto normal se presentan en promedio 10,75 oferentes por convocatoria (más de 10 propuestas). Cuando el proceso se limita a MiPyme, la concurrencia se desploma a la mitad: solo llegan 5,42 propuestas."
        },
        {
          tipo: "bullet",
          titulo: "La soledad en la Mínima Cuantía:",
          texto: "En los contratos pequeños de Mínima Cuantía, la limitación hace que en casi 4 de cada 10 procesos (37,48%) solo se presente una única empresa. No hubo fiesta de oferentes; hubo un cerramiento que dejó a un solo jugador en el campo."
        },
        {
          tipo: "destacado",
          texto: "El golpe crítico en municipios pequeños: En los municipios de 4ª, 5ª y 6ª categoría, el riesgo de que un contrato termine en un único proponente se más que duplica (+133,4% de incremento en el Odds Ratio)."
        }
      ],

      kpis: [
        { valor: "-49.6%", etiqueta: "Caída de Oferentes", desc: "En Concurso de Méritos MiPyme (10.75 a 5.42)" },
        { valor: "37.5%", etiqueta: "Tasa Único Oferente", desc: "En Mínima Cuantía limitada a MiPymes" },
        { valor: "+133.4%", etiqueta: "Riesgo en Municipios 4, 5 y 6", desc: "OR = 2.3344 (p < 10^-300)" }
      ],

      fichaTecnica: {
        muestraEfectiva: "N = 310.126 convocatorias con concurrencia observable (OferentesUnicos > 0 y PrecioBase > 0).",
        pruebaParametrica: "Welch t-test: t = -6.5422, p = 6.11 x 10^-11 (Rechazo tajante de igualdad de medias).",
        pruebaNoParametrica: "Mann-Whitney U: U = 5.563.918.181, p = 3.77 x 10^-33 (Distribuciones estocásticamente divergentes).",
        modeloEconometrico: "Logit Binomial: β_EsMiPyme = +0.0898 (p < 10^-15, OR = 1.0940); β_Es_Municipio_4_5_6 = +0.8478 (p < 10^-300, OR = 2.3344); Pseudo-R² McFadden = 0.0414, AUC-ROC = 0.6342."
      }
    },

    {
      id: "acto-3",
      numero: 3,
      tag: "El Precio de la Soledad",
      titulo: "El Fin del Ahorro Estatal (Captura al 100%)",
      bajada: "Cuando varias empresas compiten de verdad, bajan sus precios para ganar y el Estado ahorra. Pero cuando un contratista sabe que la cancha fue cerrada y que está solo en la mesa, cobra exactamente el 100% del presupuesto sin rebajar un solo peso.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "En cualquier mercado, la competencia genera descuentos en beneficio del comprador. En las compras públicas pasa exactamente lo mismo: la puja de precios permite que los recursos tributarios de los ciudadanos rindan más."
        },
        {
          tipo: "destacado",
          texto: "En más de 139.183 procesos adjudicados en Colombia (el 50,07% del total nacional evaluado), el contrato se firmó exactamente al 100% del presupuesto oficial, sin generar un solo peso de ahorro para el erario público."
        },
        {
          tipo: "parrafo",
          texto: "En los Concursos de Méritos limitados a MiPyme, el 85,09% de los contratos se adjudicaron al centavo del tope presupuestal. La mediana de descuento obtenida por el Estado fue exactamente de 0,00%: la limitación legal transformó el techo financiero de referencia en la tarifa obligatoria del contratista solitario."
        }
      ],

      kpis: [
        { valor: "139.183", etiqueta: "Contratos al 100%", desc: "50.07% de las adjudicaciones sin ahorro público" },
        { valor: "85.09%", etiqueta: "Concursos MiPyme al Tope", desc: "Frente al 83.24% en procesos abiertos" },
        { valor: "0.00%", etiqueta: "Descuento Mediano", desc: "Ahorro nulo en convocatorias limitadas" }
      ],

      fichaTecnica: {
        ratioPresupuestal: "RAP_i = ValorTotalAdjudicacion_i / PrecioBase_i. Descuento_i = (1 - RAP_i) x 100%.",
        banderaAdjudicacionTope: "Adjudicacion_Sin_Ahorro = 1 si RAP_i >= 0.999 o |PrecioBase - Adjudicacion| < $50.000 COP.",
        universoEvaluado: "277.940 procesos con contrato firmado y presupuesto financiero válido.",
        hallazgoFiscal: "La anulación de la competencia cancela la elasticidad precio de la oferta, induciendo una fijación de precios al límite presupuestal superior."
      }
    },

    {
      id: "acto-4",
      numero: 4,
      tag: "La Distribución Rota",
      titulo: "La Campana y los Hiper-Recurrentes",
      bajada: "En un mercado sano, la gran mayoría de pequeñas empresas gana 1 o 2 contratos al año: compiten, a veces ganan y a veces pierden. Pero los datos revelaron una cola atípica de 2.994 contratistas que acumulan cientos de contratos por más de $938.000 millones.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Si graficamos la distribución de todos los contratistas de Colombia, el comportamiento natural es una campana concentrada en la base: el 74,4% de los proveedores gana entre 1 y 3 contratos a lo largo de los años."
        },
        {
          tipo: "destacado",
          texto: "Sin embargo, los algoritmos de detección de anomalías aislaron un grupo extremo de 2.994 contratistas atípicos (clasificados en riesgo Crítico Rojo) que rompen cualquier comportamiento estadístico ordinario."
        },
        {
          tipo: "parrafo",
          texto: "Este grupo del 6,05% de los contratistas del país concentra más de 20.932 contratos adjudicados y más de $938.000 millones de pesos, combinando una recurrencia extrema con tasas de adjudicación a único proponente superiores al 60%."
        }
      ],

      kpis: [
        { valor: "2.994", etiqueta: "Contratistas Críticos", desc: "Outliers MAD Z-score > 3.5 e IMIL >= 0.80" },
        { valor: "$938.361 M", etiqueta: "Monto Concentrado", desc: "Acumulado por este grupo atípico" },
        { valor: "74.4%", etiqueta: "Base Natural de Mercado", desc: "Proveedores que ganan solo de 1 a 3 contratos" }
      ],

      fichaTecnica: {
        poblacionEvaluada: "49.434 contratistas únicos (NIT) en 290.590 contratos efectivos.",
        algoritmoMAD: "Z-Score Robusto de Iglewicz & Hoaglin: M_j = 0.6745 * (K_j - Mediana(K)) / MAD(K). Mediana = 2.0, MAD = 1.0.",
        umbralAnomalia: "M_j > 3.5 aísla a 8.037 contratistas en volumen contractual.",
        divergenciaTukey: "Fences de Tukey en valor: Q3 + 3*IQR = $1.854 millones COP (4.039 contratistas outliers severos en facturación)."
      }
    },

    {
      id: "acto-5",
      numero: 5,
      tag: "El Cliente Único",
      titulo: "El Índice IMIL y el Negocio Cautivo",
      bajada: "Ganar muchos contratos no es malo si una empresa compite en varias ciudades y departamentos. Lo que rompe cualquier lógica económica es una empresa que gane más de 100 contratos y el 100% provenga del mismo alcalde.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "Para medir la dependencia institucional construimos el Índice de Monopolio Institucional Local (IMIL), que calcula de 0% a 100% qué proporción de los contratos de un proveedor provienen de una única entidad compradora principal."
        },
        {
          tipo: "bullet",
          titulo: "Asociación Manantial de Vida (IMIL = 1,00):",
          texto: "107 contratos ganados por $1.450 millones. El 100,0% adjudicados por la misma entidad: la Alcaldía de Caicedonia (Valle). En el 86,0% no tuvo ningún competidor en la mesa y en el 90,7% cobró el 100% del presupuesto."
        },
        {
          tipo: "bullet",
          titulo: "EM-NOVA SAS (IMIL = 0,99):",
          texto: "112 contratos por $4.251 millones. El 99,1% (111 contratos) adjudicados por la Alcaldía de Cravo Norte (Arauca), tramitando el 87,5% bajo reserva MiPyme y ganando casi el 80% como único proponente."
        },
        {
          tipo: "bullet",
          titulo: "Fundación FUDEICOP (IMIL = 0,97):",
          texto: "140 contratos por $5.120 millones, con el 97,1% concentrado en el Municipio de Puerto Triunfo (Antioquia), resolviendo el 76,4% en soledad."
        }
      ],

      kpis: [
        { valor: "1.00", etiqueta: "IMIL Caicedonia", desc: "107 de 107 contratos con la misma alcaldía" },
        { valor: "0.99", etiqueta: "IMIL Cravo Norte", desc: "111 de 112 contratos concentrados en un despacho" },
        { valor: "0.97", etiqueta: "IMIL Puerto Triunfo", desc: "136 de 140 contratos entregados a la misma fundación" }
      ],

      fichaTecnica: {
        formulaIMIL: "IMIL_j = max_e (K_{je}) / K_{j,total}. RCE_e = max_j (K_{je}) / K_{e,total}.",
        cuadranteCritico: "K_j >= 3 & IMIL_j >= 0.80 & % Único Oferente >= 60%.",
        casosEmblematicos: "Caicedonia (Valle), Cravo Norte (Arauca), Puerto Triunfo (Antioquia), El Bagre (Antioquia).",
        evidenciaPericial: "Configuración de monopsonios bilaterales e indicios graves de direccionamiento y fraccionamiento contractual."
      }
    },

    {
      id: "acto-6",
      numero: 6,
      tag: "El Caballo de Troya",
      titulo: "La Mínima Cuantía y las ESAL Irregulares",
      bajada: "Al unir todas las piezas del rompecabezas, descubrimos el vehículo exacto de la captura: el 97,45% de los contratos críticos se tramitan por Mínima Cuantía, y $90.000 millones reservados por ley para MiPymes comerciales terminaron en manos de Fundaciones y Asociaciones.",
      
      narrativa: [
        {
          tipo: "parrafo",
          texto: "El análisis conjunto de modalidad y naturaleza jurídica reveló el engranaje definitivo de la distorsión contractual en las regiones colombianas."
        },
        {
          tipo: "bullet",
          titulo: "El embudo de la Mínima Cuantía:",
          texto: "El 97,45% de los contratos de los contratistas críticos (20.399 contratos por $827.388 millones) se tramitaron mediante Mínima Cuantía. Procesos exprés que se publican y cierran en horas o pocos días, con mínimas exigencias y baja vigilancia."
        },
        {
          tipo: "bullet",
          titulo: "Entidades Sin Ánimo de Lucro en reservas comerciales:",
          texto: "La Ley 590 de 2000 y el Decreto 1860 de 2021 condicionan las convocatorias limitadas a MiPyme exclusivamente a empresas mercantiles con ánimo de lucro. Sin embargo, encontramos 1.037 contratos por más de $90.000 millones adjudicados bajo reserva MiPyme a 401 Fundaciones, Asociaciones y Corporaciones."
        },
        {
          tipo: "destacado",
          texto: "Nota jurídica: Las Fundaciones Civiles son por definición legal patrimonios de beneficencia sin dueños ni ánimo de lucro (Art. 633 C.C.). Su habilitación en convocatorias reservadas a MiPymes mercantiles carece de sustento legal y constituye una causal objetiva de investigación disciplinaria y fiscal."
        }
      ],

      kpis: [
        { valor: "97.45%", etiqueta: "Mínima Cuantía en Grupo Crítico", desc: "20.399 contratos por $827.388 millones" },
        { valor: "$90.034 M", etiqueta: "En ESAL bajo Reserva MiPyme", desc: "1.037 contratos irregulares a 401 entidades" },
        { valor: "p = 0.00001", etiqueta: "Significancia Chi-Cuadrado", desc: "χ² = 19.50 (OR = 1.0552 en Mínima Cuantía)" }
      ],

      fichaTecnica: {
        universoESAL: "1.037 contratos adjudicados a 401 personas jurídicas tipo ESAL/Cooperativas bajo EsMiPyme == 1.",
        desgloseModalESAL: "Mínima Cuantía: 752 contratos (72,52%, $27.688 M); Selección Abreviada: 273 contratos (26,33%, $59.763 M); Concurso de Méritos: 12 contratos (1,16%, $2.583 M).",
        contingenciaChiCuadrado: "Mínima Cuantía (N = 253.012): Abiertos (39,42% único) vs MiPyme (40,71% único); χ² = 19.5014, p = 1.0052 x 10^-5, Odds Ratio = 1.0552 [IC 95%: 1.0303 - 1.0806].",
        violacionLegal: "Vulneración abierta del Decreto 1860 de 2021 y Código de Comercio al calificar ESAL en reservas comerciales."
      }
    }
  ]
};

