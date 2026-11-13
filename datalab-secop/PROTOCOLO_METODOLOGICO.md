# Protocolo Metodológico de Auditoría Estadística Forense y Pipeline de Procesamiento de Datos de Contratación Estatal (SECOP II 2021-2026)

## 1. Arquitectura del Repositorio y Entorno Cerrado (GitHub Data Lab)
Para garantizar la inmutabilidad de la evidencia, la trazabilidad algorítmica y la reproducibilidad total requerida en estrados judiciales y comités técnicos, el proyecto debe estructurarse como un laboratorio cerrado de ciencia de datos bajo control de versiones en GitHub.
La organización del repositorio adopta el estándar internacional de proyectos analíticos auditables, segregando estrictamente el código fuente, los datos crudos, los datos intermedios y los reportes finales:

* `config/`: Contiene `parameters.yaml` con umbrales analíticos, tolerancias de réplica y rutas del sistema.
* `data/01_raw/`: Repositorio de lectura exclusiva para los insumos inmutables (`datos_contratacion.xlsx` y `maestro_municipios_colombia.xlsx`).
* `data/02_interim/`: Almacén de datasets serializados en formato binario columnar Apache Parquet tras las fases de limpieza y homologación.
* `data/03_processed/`: Tablas maestras consolidadas a nivel proceso, contrato y matriz de concentración de oferentes.
* `src/`: Scripts modulares secuenciales debidamente desacoplados:
  * `01_data_hygiene.py`: Normalización de tipos, deduplicación y banderas de inconsistencia.
  * `02_cce_replication.py`: Reconstrucción algorítmica de Tablas 1A, 1B y 2 de Colombia Compra Eficiente.
  * `03_territorial_enrichment.py`: Georreferenciación y cruce determinístico con categorías de la Ley 617 de 2000.
  * `04_nit_anomaly_chain.py`: Pipeline encadenado de concentración, curvas de concentración, anomalías y monopolios institucionales.
  * `05_fiscal_efficiency.py`: Auditoría de variación presupuestal, adjudicaciones al 100% y cuadrantes de deserción.
  * `06_statistical_inference.py`: Modelos econométricos multivariados y pruebas de hipótesis formales.
* `reports/audit_logs/`: Bitácoras estructuradas de sanitización (`data_sanitization.log`).
* `reports/tables/`: Salidas tabulares de control e inferencia.

El entorno virtual de trabajo debe configurarse en Python 3.10 o superior, fijando dependencias determinísticas (`pandas>=2.1.0`, `polars>=0.20.0`, `openpyxl>=3.1.2`, `numpy>=1.26.0`, `scipy>=1.11.0`, `statsmodels>=0.14.0` y `pyarrow>=14.0.0`). Toda ejecución analítica debe inicializarse fijando una semilla pseudoaleatoria determinística (`seed = 42`) para garantizar la invarianza de remuestreos y convergencias numéricas.

---

## 2. Diccionario de Datos, Tipificación y Protocolo de Limpieza Forense
La fuente primaria suministrada por la Agencia Nacional de Contratación Pública - Colombia Compra Eficiente (ANCP-CCE) mediante radicado oficial corresponde al libro de Excel `datos_contratacion.xlsx`, específicamente la pestaña o tabla `tbl_BaseEMAE`. La tabla contiene variables generadas a nivel de proceso y a nivel de contrato que requieren una normalización rigurosa antes de cualquier cálculo estadístico.

### Granularidad de Datos y Claves Primarias
El dataset original consolida dos dimensiones jerárquicas distintas en una estructura desnormalizada:
* **Nivel Proceso:** Identificado unívocamente por `ID del Proceso`. Un proceso representa la convocatoria pública estructurada por la entidad compradora.
* **Nivel Contrato:** Identificado unívocamente por `ID Contrato`. Un proceso competitivo puede culminar en cero contratos (desierto o cancelado), un contrato (adjudicación global) o múltiples contratos (procesos divididos por lotes o segmentos).

La presencia simultánea del campo `LimitacionProcesoMyPimesPorLote` exige que la IA ejecutora no calcule métricas de pluralidad de oferentes o tasas de concurrencia sobre la base plana desnormalizada. Un proceso con múltiples lotes multiplicaría sus registros de oferentes, sesgando artificialmente las medias ponderadas hacia procesos fragmentados.

El pipeline debe generar dos tablas analíticas segregadas:
* `df_procesos`: Con clave primaria única `ID del Proceso`. Consolida los atributos de la convocatoria: modalidad, presupuesto base, oferentes reportados y estado administrativo.
* `df_contratos`: Con clave primaria única `ID Contrato`. Consolida los atributos de ejecución: contratista adjudicatario, NIT, valor contractual y fecha de firma.

### Normalización y Saneamiento de Variables
| Variable Original | Tipo Original | Tipo Destino | Protocolo de Normalización y Limpieza |
| :--- | :--- | :--- | :--- |
| `ID del Proceso` | Texto / Mixto | String | Eliminación de espacios en los extremos, conversión a mayúsculas y supresión de caracteres de escape ocultos. |
| `ID Contrato` | Texto / Mixto | String | Strip de espacios; si figura nulo o vacío y `TieneContrato == 'NO'`, imputar cadena explícita `'SIN_CONTRATO'`. |
| `Documento Proveedor` | Texto / Numérico | String | Limpieza forense de identificación tributaria: remover puntos, guiones, espacios y dígito de verificación final (-DV). Conservar solo caracteres numéricos enteros para unificar personas jurídicas y naturales. |
| `NitEntidad` | Texto / Numérico | String | Extracción estricta de dígitos numéricos; remover caracteres especiales y dígitos de verificación. |
| `PrecioBase` | Numérico / Moneda | Float64 | Conversión determinística; remover símbolos monetarios (\$, COP); si `PrecioBase <= 0` o nulo, marcar con bandera de inconsistencia financiera. |
| `ValorTotalAdjudicacion`| Numérico / Moneda | Float64 | Limpieza idéntica a `PrecioBase`. |
| `Valor del Contrato` | Numérico / Moneda | Float64 | Limpieza idéntica a `PrecioBase`. |
| `OferentesUnicos` | Numérico / Texto | Int64 | Coerción forzada a entero. Valores negativos o nulos no admisibles; imputar 0 si el campo original es nulo y el estado indica desierto. |
| `ConteoOfertas` | Numérico / Texto | Int64 | Coerción forzada a entero; debe satisfacer la restricción lógica: `ConteoOfertas >= OferentesUnicos`. |
| `EsMiPyme` | Numérico / Booleano| Int8 | Variable binaria: 1 si el proceso tuvo limitación a MiPyme (general o por lote), 0 si fue abierto. |
| `Es Pyme` | Texto | String | Clasificación empresarial del proveedor (SI, NO, NO REGISTRA). Mantener conceptualmente separada de `EsMiPyme`. |
| `FechaPublicacion` | Fecha / Texto | DateTime | Estandarización a formato ISO-8601 (YYYY-MM-DD). |
| `Fecha de Firma` | Fecha / Texto | DateTime | Estandarización a formato ISO-8601 (YYYY-MM-DD). |
| `Ciudad` | Texto | String | Normalización léxica: strip de espacios, eliminación de tildes y caracteres diacríticos, mayúsculas sostenidas. |
| `Departamento` | Texto | String | Normalización léxica idéntica a Ciudad. |

### Aislamiento de Anomalías Forenses de SECOP II
El reporte oficial de ANCP-CCE reconoció una contradicción estructural en los registros de SECOP II: la existencia de procesos que reportan cero oferentes únicos (`OferentesUnicos == 0`), pero que simultáneamente registran un contrato firmado y ejecutado (`TieneContrato == 'SI'`).
La IA ejecutora no debe eliminar arbitrariamente estos registros, sino aislarlos y documentarlos mediante banderas booleanas de auditoría:
* `Flag_Anomalia_Oferentes_Cero_Con_Contrato`: Se asigna 1 cuando `OferentesUnicos == 0` y `TieneContrato == 'SI'`. Estos registros representan una patología informativa grave: u operó un mecanismo de contratación directa camuflado en un procedimiento competitivo, o la entidad omitió la digitalización de las propuestas en la plataforma SECOP II.
* `Flag_Inconsistencia_Financiera`: Se asigna 1 cuando `ValorTotalAdjudicacion > (PrecioBase * 1.05)` sin un acto modificatorio debidamente registrado en el metadato, o cuando `PrecioBase <= 0`.

Todas las filas filtradas o ajustadas deben quedar registradas en un archivo de bitácora formal denominado `data_sanitization.log`, que reporte el conteo de filas iniciales, frecuencias por bandera de inconsistencia y total de filas efectivas por nivel jerárquico.

---

## 3. Protocolo de Reconstrucción y Validación Cruzada de Tablas Oficiales
Antes de formular cualquier inferencia adicional, la IA debe reconstruir y verificar punto a punto los cálculos presentados por la Subdirección de Información y Desarrollo Tecnológico de ANCP-CCE en su respuesta técnica. Esta fase determina si los estadísticos oficiales fueron construidos con rigor o si adolecen de sesgos de agregación.

### Replicación de la Tabla 1A (Universo Completo de Procesos)
La Tabla 1A reportada por la entidad calcula el promedio aritmético de oferentes únicos ($\overline{x}$) para el universo íntegro de procesos, sin filtrar por concurrencia efectiva:
$$\overline{\text{Oferentes}}_{m, p} = \frac{1}{N_{m, p}} \sum_{i=1}^{N_{m, p}} \text{OferentesUnicos}_i$$
Donde $m$ denota la modalidad de contratación y $p$ indica si el proceso fue abierto ($p=0$) o limitado a MiPyme ($p=1$).

Cifras de control oficiales:
* Concurso de méritos abierto: Abiertos = 6,777 | Limitados a MiPyme = 3,120 | Promedio general = 6,200.
* Concurso de méritos con precalificación: Abiertos = 1,316 | Limitados a MiPyme = No registra / 0 | Promedio general = 1,316.
* Mínima cuantía: Abiertos = 2,850 | Limitados a MiPyme = 3,154 | Promedio general = 2,887.
* Selección Abreviada de Menor Cuantía: Abiertos = 0,937 | Limitados a MiPyme = 0,852 | Promedio general = 0,921.
* Promedio general consolidado: Abiertos = 2,463 | Limitados a MiPyme = 2,145 | Promedio general = 2,417.

### Replicación de la Tabla 1B (Procesos con Participación Efectiva)
La Tabla 1B evalúa la pluralidad condicionada a la existencia de competencia real, restringiendo el cómputo a procesos donde $\text{OferentesUnicos} > 0$:
$$\overline{\text{Oferentes}}_{m, p}^{\text{efectivo}} = \frac{\sum_{i \in \{j : \text{OferentesUnicos}_j > 0\}} \text{OferentesUnicos}_i}{\sum_{i=1}^{N_{m, p}} \mathbb{I}(\text{OferentesUnicos}_i > 0)}$$

Cifras de verificación obligatoria:
* Concurso de méritos abierto: Abiertos = 15,45 | Limitados a MiPyme = 6,83 | Total general = 14,05.
* Concurso de méritos con precalificación: Abiertos = 3,85 | Limitados a MiPyme = No registra | Total general = 3,85.
* Mínima cuantía: Abiertos = 3,24 | Limitados a MiPyme = 3,37 | Total general = 3,26.
* Selección Abreviada de Menor Cuantía: Abiertos = 3,19 | Limitados a MiPyme = 2,84 | Total general = 3,12.
* Total general consolidado: Abiertos = 3,70 | Limitados a MiPyme = 3,42 | Total general = 3,66.

### Replicación de la Tabla 2 (Tasa de Único Oferente)
La Tabla 2 mide la proporción de convocatorias resueltas con un único proponente a través del indicador binario derivado `UnicoOferente_Indicador`:
$$\text{UnicoOferente\_Indicador}_i = \begin{cases} 1 & \text{si } \text{OferentesUnicos}_i = 1 \\ 0 & \text{si } \text{OferentesUnicos}_i \ne 1 \end{cases}$$
$$\% \text{ Único Oferente}_{m, p} = \left( \frac{1}{N_{m, p}} \sum_{i=1}^{N_{m, p}} \text{UnicoOferente\_Indicador}_i \right) \times 100$$

Cifras de réplica obligatoria:
* Concurso de méritos abierto: Abiertos = 14,59% | Limitados a MiPyme = 21,47% | Promedio general = 15,68%.
* Concurso de méritos con precalificación: Abiertos = 2,63% | Limitados a MiPyme = No registra | Promedio general = 2,63%.
* Mínima cuantía: Abiertos = 34,16% | Limitados a MiPyme = 37,48% | Promedio general = 34,56%.
* Selección Abreviada de Menor Cuantía: Abiertos = 13,78% | Limitados a MiPyme = 17,01% | Promedio general = 14,39%.
* Promedio general consolidado: Abiertos = 26,46% | Limitados a MiPyme = 27,50% | Promedio general = 26,61%.

La IA debe imprimir una matriz de validación que reporte: valor oficial, valor replicado y error absoluto. Si el error absoluto supera el 0,001%, la IA debe suspender el pipeline e identificar si la divergencia obedece a duplicidades por lote o a filtrado erróneo de nulos.

---

## 4. Enriquecimiento Territorial y Georreferenciación Municipal
El archivo maestro de municipios (`maestro_municipios_colombia.xlsx` o base canónica DIVIPOLA) contiene la codificación DIVIPOLA del DANE, el nombre estandarizado del departamento y municipio, y la categorización anual certificada por la Contaduría General de la Nación (CGN - Ley 617 de 2000).

### Algoritmo de Cruce y Homologación Léxica
1. **Limpieza Fonética y Canónica:** Minúsculas, remover tildes y signos de puntuación, eliminar prefijos comunes (`municipio de`, `alcaldia municipal de`, `distrito de`). Normalizar denominaciones compuestas (`bogota d.c.` a `bogota`).
2. **Cruce Jerárquico Exacto:** Inner join sobre la tupla normalizada `(Departamento_Clean, Ciudad_Clean)`.
3. **Homologación por Similitud de Cadenas (Fuzzy Matching):** Para registros no coincidentes ($< 2\%$), aplicar similitud de Jaro-Winkler sobre municipios del departamento:
$$\text{Match} = \operatorname{argmax}_{j \in \text{Municipios}(D)} \text{Score}_{\text{JW}}(\text{Ciudad}_{\text{SECOP}}, \text{Ciudad}_{j})$$
Aceptar imputación si $\text{Score}_{\text{JW}} \ge 0,92$. De lo contrario: `'MUNICIPIO_NO_IDENTIFICADO'`.

### Variables Derivadas Territoriales
* `Categoria_Municipal`: Factor con niveles `['Especial', '1', '2', '3', '4', '5', '6', 'Desconocido']`.
* `Es_Municipio_4_5_6`: Variable binaria:
$$\text{Es\_Municipio\_4\_5\_6}_i = \begin{cases} 1 & \text{si } \text{Categoria\_Municipal}_i \in \{'4', '5', '6'\} \\ 0 & \text{en caso contrario} \end{cases}$$

---

## 5. Pipeline Analítico Encadenado: Detección de Concentración, Monopolios y Anomalías por NIT
Cadena analítica de cinco eslabones ejecutada a nivel de proveedor (`df_contratos`):

* **Eslabón 1: Agregación Jerárquica de Contratación:**
  * Nacional: Total contratos ($K_{\text{total}}$) y valor ($V_{\text{total}}$).
  * Municipal: Contratos en municipio $m$ ($K_m$) y valor ($V_m$).
  * Entidad Compradora: Contratos con entidad $e$ ($K_e$) y valor ($V_e$).
* **Eslabón 2: Métricas de Concentración Industrial ($CR_4$ y $HHI$):**
  * $CR_{4, m} = \sum_{j=1}^{\min(4, J)} s_{jm}$
  * $HHI_m = \sum_{j=1}^J (s_{jm} \times 100)^2$
  * Diferencial: $\Delta HHI_m = HHI_{m, \text{MiPyme}} - HHI_{m, \text{Abierto}}$
* **Eslabón 3: Algoritmos de Detección de Anomalías (Outliers):**
  * Z-Score Robusto Basado en la Mediana (MAD - Iglewicz & Hoaglin): $M_j = \frac{0,6745 \cdot (K_j - \operatorname{mediana}(K))}{\operatorname{MAD}(K)}$. Anómalo si $M_j > 3,5$.
  * Divergencia Intercuartílica (Tukey's Fences): Outlier severo si $V_j > Q_3(V) + 3 \times IQR(V)$.
* **Eslabón 4: Índice de Cautividad y Monopsonio Institucional:**
  * Índice de Monopolio Institucional Local: $IMIL_j = \frac{\max_e K_{j, e}}{K_{j, \text{total}}}$
  * Ratio de Cobertura de la Entidad: $RCE_e = \frac{\max_j K_{j, e}}{K_{e, \text{total}}}$
* **Eslabón 5: Matriz Forense de Riesgo y Coincidencias Descalabradas:**
  * *Crítico (Rojo):* $K_{j, m} \ge 3$ Y $IMIL_j \ge 0,80$ Y $\% \text{ Único Oferente}_j \ge 60\%$.
  * *Alto (Naranja):* $K_{j, m} \ge 3$ Y $\% \text{ Único Oferente}_j \ge 50\%$ Y $IMIL_j < 0,80$.
  * *Moderado (Amarillo):* $K_{j, m} \ge 3$ Y $\% \text{ Único Oferente}_j < 50\%$ Y $IMIL_j \ge 0,80$.
  * *Competitivo (Verde):* $K_{j, m} \ge 3$ Y $\% \text{ Único Oferente}_j < 20\%$ Y $IMIL_j < 0,40$.

---

## 6. Auditoría de Eficiencia Fiscal, Adjudicaciones al 100% y Procesos Desiertos
* **Ratio de Adjudicación Presupuestal:** $RAP_i = \frac{A_i}{P_i}$
* **Descuento Obtenido:** $D_i = (1 - RAP_i) \times 100$
* **Adjudicación Sin Ahorro (al 100%):** $\text{Adjudicacion\_Sin\_Ahorro}_i = 1$ si $RAP_i \ge 0,999$ o $|P_i - A_i| < 50.000$.
* **Cuadrantes de Deserción y Concurrencia:**
  * Cuadrante I: `OferentesUnicos > 0` & `TieneContrato == 'SI'` (Adjudicación Regular Competitiva).
  * Cuadrante II: `OferentesUnicos > 0` & `TieneContrato == 'NO'` (Fracaso Post-Oferta / Desierto Técnico).
  * Cuadrante III: `OferentesUnicos == 0` & `TieneContrato == 'SI'` (Anomalía Opaca SECOP II).
  * Cuadrante IV: `OferentesUnicos == 0` & `TieneContrato == 'NO'` (Desierto Operativo Incontrovertido).
* **Tasa de Deserción Operativa Real ($TDO$):**
  $$TDO_{m, p} = \frac{\sum \mathbb{I}(\text{Cuadrante IV}) + \sum \mathbb{I}(\text{Cuadrante II})}{N_{m, p}} \times 100$$

---

## 7. Modelado Econométrico e Inferencia Estadística Rigurosa
* **Prueba Paramétrica:** Welch's t-test.
* **Prueba No Paramétrica:** Mann-Whitney U test (Wilcoxon Rank-Sum).
* **Prueba de Proporciones:** Pearson $\chi^2$, Riesgo Relativo ($RR$), Odds Ratio ($OR$) e $IC_{95\%}$.
* **Modelo Econométrico Multivariado (Logit Binomial):**
  $$\operatorname{logit}(P(\text{UnicoOferente}_i = 1)) = \beta_0 + \beta_1 \text{EsMiPyme}_i + \beta_2 \text{Es\_Municipio\_4\_5\_6}_i + \beta_3 \ln(\text{PrecioBase}_i) + \sum_{k} \gamma_k \text{Modalidad}_{ki} + \epsilon_i$$
* **Bondad de Ajuste:** Pseudo-$R^2$ de McFadden, Wald test, Matriz de Confusión y AUC-ROC.

---

## 8. Estructura de Control, Logging y Reporte Final para Auditoría
Salidas tabulares y bitácora obligatoria en Markdown con los seis bloques analíticos:
1. Bloque de Trazabilidad y Sanidad de Registros.
2. Bloque de Réplica Oficial CCE (error absoluto $\le 0,001\%$).
3. Bloque de Concentración y Monopolios Locales (Top 20 y $\Delta HHI_m$).
4. Bloque de Eficiencia Presupuestal y Ahorro Público.
5. Bloque de Deserción Contractual Forense (4 Cuadrantes y TDO).
6. Bloque de Inferencia y Significancia Econométrica.

