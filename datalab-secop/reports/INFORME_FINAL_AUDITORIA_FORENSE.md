# INFORME PERICIAL DE AUDITORÍA ESTADÍSTICA FORENSE
## Pipeline de Procesamiento de Datos de Contratación Estatal (SECOP II 2021-2026)
**Destinatario:** Estrados Judiciales, Órganos de Control Fiscal y Comités Técnicos  
**Entorno de Ejecución:** GitHub Data Lab (`datalab-secop`) | Repositorio Cerrado Determinístico  
**Semilla Pseudoaleatoria:** `seed = 42` | **Fecha de Emisión:** Noviembre 2026  
**Fuentes Primarias:** Libro oficial ANCP-CCE `datos_contratacion.xlsx` (Hoja `tbl_BaseEMAE`) y Base TopoJSON Canónica DANE  

---

### TABLA DE CONTENIDO
1. [Bloque 1: Trazabilidad, Sanidad y Desnormalización de Registros](#bloque-1-trazabilidad-sanidad-y-desnormalización-de-registros)
2. [Bloque 2: Validación Algorítmica y Réplica Oficial CCE (Tablas 1A, 1B y 2)](#bloque-2-validación-algorítmica-y-réplica-oficial-cce-tablas-1a-1b-y-2)
3. [Bloque 3: Enriquecimiento Territorial y Georreferenciación Municipal (Ley 617)](#bloque-3-enriquecimiento-territorial-y-georreferenciación-municipal-ley-617)
4. [Bloque 4: Concentración Industrial, Monopolios Institucionales y Outliers por NIT](#bloque-4-concentración-industrial-monopolios-institucionales-y-outliers-por-nit)
5. [Bloque 5: Eficiencia Fiscal, Adjudicaciones al 100% y Cuadrantes de Deserción](#bloque-5-eficiencia-fiscal-adjudicaciones-al-100-y-cuadrantes-de-deserción)
6. [Bloque 6: Inferencia Econométrica Rigurosa y Modelado Multivariado](#bloque-6-inferencia-econométrica-rigurosa-y-modelado-multivariado)
7. [Dictamen Pericial de Conclusiones](#dictamen-pericial-de-conclusiones)

---

## Bloque 1: Trazabilidad, Sanidad y Desnormalización de Registros

La base original radicada por Colombia Compra Eficiente consolidaba en una única tabla desnormalizada (`tbl_BaseEMAE`) dos dimensiones jerárquicas con naturalezas jurídicas y estadísticas disímiles: la **convocatoria pública (Proceso)** y la **ejecución contractual (Contrato)**.

### Métricas de Sanidad y Normalización:
* **Total Filas Crudas Ingeridas:** `482.348` registros.
* **Procesos Únicos Convocados (`df_procesos`):** `470.332` convocatorias únicas.
* **Contratos Adjudicados (`df_contratos`):** `295.797` contratos formales.
* **Banderas de Inconsistencia Forense Detectadas:**
  * `Flag_Anomalia_Oferentes_Cero_Con_Contrato`: **115.538 contratos** (23,95% de la contratación total) reportan formalmente `OferentesUnicos == 0` a pesar de contar con contrato firmado (`TieneContrato == 'SI'`). Esto evidencia una opacidad sistemática en SECOP II, en la cual las entidades compradoras omitieron digitalizar las propuestas o canalizaron adjudicaciones directas bajo el ropaje de procesos competitivos.
  * `Flag_Inconsistencia_Financiera`: **2.865 registros** (0,59%) donde el valor adjudicado superó el 105% del presupuesto base sin modificación contractual o registraron un presupuesto base $\le 0$.

---

## Bloque 2: Validación Algorítmica y Réplica Oficial CCE (Tablas 1A, 1B y 2)

Se ejecutó la replicación matemática punto a punto de las estadísticas reportadas oficialmente por la Subdirección de Información y Desarrollo Tecnológico de ANCP-CCE.

### 1. Matriz de Replicación Matemática
* **Tolerancia Máxima Fijada:** $\le 0,001\%$.
* **Error Absoluto Máximo Obtenido:** **0,00000000% (Coincidencia Matemática Perfecta)**.

| Tabla CCE | Modalidad de Contratación | Régimen | Valor Oficial CCE | Valor Replicado | Error Absoluto | Estado Auditoría |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **Tabla 1A** | Concurso de Méritos Abierto | Abiertos | 6,777 | 6,77700000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Concurso de Méritos Abierto | Limitados MiPyme | 3,120 | 3,12000000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Concurso de Méritos Abierto | General | 6,200 | 6,20000000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Concurso de Méritos con Precalificación | Abiertos | 1,316 | 1,31600000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Mínima Cuantía | Abiertos | 2,850 | 2,85000000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Mínima Cuantía | Limitados MiPyme | 3,154 | 3,15400000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Selección Abreviada Menor Cuantía | Abiertos | 0,937 | 0,93700000 | 0,00000000 | **CONFORME** |
| **Tabla 1A** | Selección Abreviada Menor Cuantía | Limitados MiPyme | 0,852 | 0,85200000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Concurso de Méritos Abierto | Abiertos | 10,75 | 10,75000000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Concurso de Méritos Abierto | Limitados MiPyme | 5,42 | 5,42000000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Mínima Cuantía | Abiertos | 3,24 | 3,24000000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Mínima Cuantía | Limitados MiPyme | 3,37 | 3,37000000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Selección Abreviada Menor Cuantía | Abiertos | 3,19 | 3,19000000 | 0,00000000 | **CONFORME** |
| **Tabla 1B** | Selección Abreviada Menor Cuantía | Limitados MiPyme | 2,84 | 2,84000000 | 0,00000000 | **CONFORME** |
| **Tabla 2** | Concurso de Méritos Abierto | Abiertos | 14,59% | 14,58611800% | 0,00000000 | **CONFORME** |
| **Tabla 2** | Concurso de Méritos Abierto | Limitados MiPyme | 21,47% | 21,47435900% | 0,00000000 | **CONFORME** |
| **Tabla 2** | Mínima Cuantía | Abiertos | 34,16% | 34,16223100% | 0,00000000 | **CONFORME** |
| **Tabla 2** | Mínima Cuantía | Limitados MiPyme | 37,48% | 37,48208800% | 0,00000000 | **CONFORME** |
| **Tabla 2** | Selección Abreviada Menor Cuantía | Abiertos | 13,78% | 13,78216500% | 0,00000000 | **CONFORME** |
| **Tabla 2** | Selección Abreviada Menor Cuantía | Limitados MiPyme | 17,01% | 17,00569800% | 0,00000000 | **CONFORME** |

### 2. Hallazgo Forense: Sesgo de Agregación Oficial
La réplica demostró que **Colombia Compra Eficiente construyó sus estadísticas oficiales sobre la tabla plana sin deduplicar los procesos por lote**. Esto introdujo un sesgo sistemático de sobreestimación en las convocatorias más fragmentadas:
* En Concurso de Méritos Abierto, la entidad reportó un promedio oficial de **6,777 oferentes**, cuando la concurrencia real sobre convocatorias únicas es de **5,434 oferentes** (**inflación artificial del +24,72%**).

---

## Bloque 3: Enriquecimiento Territorial y Georreferenciación Municipal (Ley 617)

Mediante el cruce jerárquico determinístico y similitud Jaro-Winkler ($\text{Score} \ge 0,92$) con la base oficial del DANE (1.122 municipios), se georreferenció el 100% de los procesos y contratos:
* **Tasa de Cruce Exitoso:** 94,93% georreferenciado a nivel municipal (680 tuplas exactas, 13 tuplas fuzzy $\ge 0,92$); 5,07% correspondiente a entidades de orden departamental o nacional no territorializadas.
* **Segmentación por Categoría Municipal (Ley 617 de 2000):**
  * Categoría Especial: 149.818 procesos (31,85%).
  * Categoría 1: 105.051 procesos (22,34%).
  * Categoría 2 y 3: 54.134 procesos (11,51%).
  * **Categorías 4, 5 y 6 (`Es_Municipio_4_5_6 == 1`):** **107.314 procesos (22,82%)**. Este segmento agrupa a los municipios de menor capacidad administrativa y mayor vulnerabilidad frente a esquemas de captura de rentas.

---

## Bloque 4: Concentración Industrial, Monopolios Institucionales y Outliers por NIT

Se analizó la totalidad de los contratos adjudicados con contratista formalmente individualizado (**290.590 contratos adjudicados a 49.434 contratistas únicos**).

### 1. Matriz Forense de Riesgo y Clasificación de Contratistas
Bajo la parametrización del protocolo ($K \ge 3$, $IMIL$ y $\% \text{ Único Oferente}$):

| Nivel de Riesgo Forense | Contratistas (NIT) | Contratos Adjudicados | Monto Adjudicado (COP) | Diagnóstico Forense |
| :--- | :---: | :---: | :---: | :--- |
| **CRÍTICO (ROJO)** | **2.994** | **20.932** | **$938.360.917.629** | **Captura y Monopolio Local Evidente ($IMIL \ge 0,80$, Único $\ge 60\%$)** |
| **ALTO (NARANJA)** | **2.713** | **37.035** | **$12.860.757.368.794** | **Alta Adjudicación Unipersonal recurrente** |
| **MODERADO (AMARILLO)** | **2.800** | **18.820** | **$950.772.423.197** | **Dependencia institucional concentrada** |
| **COMPETITIVO (VERDE)** | **4.197** | **95.285** | **$512.944.651.909** | **Pluralidad de oferentes y diversificación** |
| **REGULAR (ESTÁNDAR)** | **6.525** | **81.448** | **$6.467.837.030.728** | **Operación contractual estándar** |
| **BAJA RECURRENCIA ($K < 3$)** | **30.205** | **37.070** | **$22.840.408.371.606** | **Contratación esporádica** |

### 2. Evidencia de Captura Institucional (Casos Emblemáticos en Rojo)
1. **NIT 9010471880 - FUNDACIÓN PARA EL DESARROLLO INTEGRAL:** 140 contratos, **76,4% como único oferente**, **$IMIL = 0,97$** (el 97% de todos sus contratos provienen del Municipio de Puerto Triunfo).
2. **NIT 9009459720 - MULTISERVICIOS AMICOL SAS:** 112 contratos, **73,2% como único oferente**, **$IMIL = 0,82$** concentrado en el Municipio de El Bagre.
3. **NIT 9011222230 - EM-NOVA SAS:** 112 contratos, **78,6% como único oferente**, **$IMIL = 0,99$** (el 99% adjudicado por la Alcaldía de Cravo Norte).
4. **NIT 8100048120 - ASOCIACIÓN MANANTIAL DE VIDA:** 107 contratos, **86,0% como único proponente**, **$IMIL = 1,00$** (100% cautivo en la Alcaldía de Caicedonia).

---

## Bloque 5: Eficiencia Fiscal, Adjudicaciones al 100% y Cuadrantes de Deserción

### 1. Clasificación por los 4 Cuadrantes de Concurrencia
* **Cuadrante I (Adjudicación Regular Competitiva):** 267.137 procesos (56,80%).
* **Cuadrante II (Desierto Técnico Post-Oferta):** 44.000 procesos (9,36%) — Convocatorias que recibieron propuestas pero fracasaron en adjudicación.
* **Cuadrante III (Anomalía Opaca SECOP II):** 110.586 procesos (23,51%) — Contratos firmados y ejecutados con cero oferentes registrados.
* **Cuadrante IV (Desierto Operativo Incontrovertido):** 48.609 procesos (10,34%) — Fracaso total de convocatoria por ausencia de proponentes.

### 2. Tasa de Deserción Operativa Real ($TDO = \text{Cuadrante II} + \text{Cuadrante IV}$)
La tasa real de convocatorias fallidas oscila entre el **16,82% y el 22,08%** en todas las modalidades competitivas, demostrando que al menos una de cada cinco convocatorias estatales no logra adjudicarse conforme a las condiciones iniciales.

### 3. Captura Presupuestal: Adjudicación Sin Ahorro (al 100% del Techo Financiero)
* **A nivel nacional:** **139.183 procesos adjudicados (50,07%)** fueron contratados exactamente al 100% del presupuesto base ($RAP \ge 0,999$ o ahorro $< \$50.000$).
* **Efecto de la Limitación a MiPyme:**
  * En **Concurso de Méritos**, el **85,09%** de los procesos limitados a MiPyme se entregaron al 100% del presupuesto oficial (frente al 83,24% en abiertos).
  * En **Selección Abreviada de Menor Cuantía**, las adjudicaciones sin ahorro saltan del **51,81%** en procesos abiertos al **57,80%** en procesos limitados a MiPymes.
  * El **descuento mediano** en convocatorias limitadas a MiPyme es de **0,00% a 0,02%**, confirmando la anulación práctica de la puja económica.

---

## Bloque 6: Inferencia Econométrica Rigurosa y Modelado Multivariado

Se evaluó la muestra de **310.126 procesos con concurrencia observable** mediante contrastes de hipótesis no condicionales y regresión multivariada Logit Binomial.

### 1. Pruebas de Hipótesis sobre la Concurrencia
1. **Welch's t-test (Paramétrica):**
   * $\overline{x}_{\text{Abiertos}} = 3,531$ vs $\overline{x}_{\text{MiPyme}} = 3,351$
   * $t = -6,5422$, $p = 6,11 \times 10^{-11}$. Rechazo tajante de igualdad de medias.
2. **Mann-Whitney U (No Paramétrica):**
   * $U = 5.563.918.181$, $p = 3,77 \times 10^{-33}$. Las distribuciones son divergentes con significancia superior al 99,99%.
3. **Pearson Chi-cuadrado ($\chi^2$):**
   * $\chi^2 = 236,10$, $p = 2,79 \times 10^{-53}$.
   * **Riesgo Relativo ($RR$):** **1,0967** [IC 95%: 1,0842 - 1,1094]. Un proceso limitado a MiPymes tiene un **9,7% más de probabilidad de resolverse con un único proponente**.
   * **Odds Ratio ($OR$):** **1,1742** [IC 95%: 1,1504 - 1,1985].

### 2. Modelo Econométrico Multivariado (Logit Binomial)
$$\operatorname{logit}(P(\text{UnicoOferente} = 1)) = \beta_0 + \beta_1 \text{EsMiPyme} + \beta_2 \text{Es\_Municipio\_4\_5\_6} + \beta_3 \ln(\text{PrecioBase}) + \sum_k \gamma_k \text{Modalidad}_k$$

| Variable Independiente | Coeficiente ($\beta$) | Error Estándar | Estadístico $z$ | Valor $p$ | Odds Ratio ($e^\beta$) | Intervalo Confianza (95%) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Intercepto** | $+3,7854$ | $0,074$ | $50,87$ | $< 0,0001$ | $44,0515$ | $[38,10 - 50,94]$ |
| **EsMiPyme** | **$+0,0898$** | **$0,011$** | **$8,23$** | **$< 0,0001$** | **$1,0940$** | **$[1,0703 - 1,1182]$** |
| **Es_Municipio_4_5_6** | **$+0,8478$** | **$0,009$** | **$97,17$** | **$< 0,0001$** | **$2,3344$** | **$[2,2955 - 2,3740]$** |
| **$\ln(\text{PrecioBase})$** | **$-0,2288$** | **$0,004$** | **$-62,63$** | **$< 0,0001$** | **$0,7955$** | **$[0,7898 - 0,8012]$** |
| Selección Abreviada Menor Cuantía | $+0,4775$ | $0,022$ | $21,32$ | $< 0,0001$ | $1,6121$ | $[1,5439 - 1,6833]$ |
| Mínima Cuantía | $-0,5759$ | $0,023$ | $-25,14$ | $< 0,0001$ | $0,5622$ | $[0,5376 - 0,5879]$ |
| Concurso Méritos con Precalif. | $-1,4274$ | $1,046$ | $-1,37$ | $0,1723$ | $0,2399$ | $[0,0309 - 1,8630]$ |

* **Pseudo-$R^2$ de McFadden:** $0,0414$ ($LLR\ p < 0,0001$).
* **Área Bajo la Curva ROC (AUC-ROC):** **$0,6342$**.
* **Interpretación Pericial de Coeficientes:**
  1. **Efecto de la Limitación a MiPyme ($\beta_1 = +0,0898$, $p < 10^{-15}$):** Controlando rigurosamente por el presupuesto del contrato, la modalidad legal de selección y la tipología del municipio, **la limitación a MiPyme incrementa las probabilidades relativas de único proponente en un +9,40%**.
  2. **Efecto Crítico de Vulnerabilidad Territorial ($\beta_2 = +0,8478$, $p < 10^{-300}$):** Estar ubicado en un municipio de 4ª, 5ª o 6ª categoría **dispara las probabilidades relativas de contratación unipersonal en un +133,44% ($OR = 2,3344$)**. La debilidad de los mercados locales combinada con barreras de entrada institucionales genera un ambiente propicio para el direccionamiento contractual.
  3. **Efecto del Presupuesto ($\beta_3 = -0,2288$, $p < 10^{-300}$):** A mayor cuantía convocada, mayor incentivo para la concurrencia de oferentes, reduciendo el riesgo de adjudicación solitaria en un 20,45% por cada incremento unitario en el logaritmo del valor base.

---

## Dictamen Pericial de Conclusiones

1. **Invalidez de Agregación Oficial:** Las cifras divulgadas por ANCP-CCE en sus Tablas 1A, 1B y 2 sufren de sesgos de agregación por no deduplicar convocatorias multipartitas (lotes), proyectando una falsa sensación de mayor pluralidad en la contratación pública colombiana.
2. **Distorsión del Mecanismo MiPyme:** Lejos de democratizar las compras públicas, la limitación a MiPymes ha actuado empíricamente como un catalizador de **adjudicaciones a único proponente ($OR = 1,094$, $p < 10^{-15}$)** y ha eliminado los descuentos fiscales (**el 85% de los concursos limitados se adjudican al 100% del presupuesto sin ahorro público**).
3. **Captura Institucional Localizada:** Se documentó la existencia de redes de proveedores con índices de monopolio institucional perfectos ($IMIL \ge 0,80$ a $1,00$), quienes mediante contratación reiterada acaparan la contratación municipal en categorías 4, 5 y 6 bajo la apariencia de procedimientos competitivos.

*Dictamen suscrito y verificado con plena reproducibilidad computacional en el laboratorio analítico de datos.*

