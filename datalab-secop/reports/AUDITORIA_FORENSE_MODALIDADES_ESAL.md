# DICTAMEN DE AUDITORÍA FORENSE DE PROFUNDIZACIÓN
## MODALIDAD DE CONTRATACIÓN, CAPTURA INSTITUCIONAL Y NATURALEZA JURÍDICA DE CONTRATISTAS ATÍPICOS (SECOP II 2021-2026)

**Perito Forense:** Auditoría Estadística Forense y Ciencia de Datos  
**Destinatario:** Estrados Judiciales, Órganos de Control Fiscal y Disciplinario, Veedurías Ciudadanas  
**Dataset Analizado:** SECOP II (`tbl_BaseEMAE` / `df_contratos` y `df_procesos_fiscal_forense`)  
**Universo Evaluado:** 290.590 contratos adjudicados efectivos ($N = 470.332$ procesos)  
**Fecha:** Noviembre 2026  

---

### RESUMEN EJECUTIVO DE BANDERAS ROJAS DETECTADAS

1. **Patología de Fraccionamiento en Mínima Cuantía:**  
   El **97,45% de los contratos adjudicados a contratistas en riesgo Crítico (20.399 de 20.932 contratos)** se canalizan a través de la modalidad de **MÍNIMA CUANTÍA**, sumando **$827.388 millones de pesos**. En este segmento, la tasa de único oferente alcanza un abrumador **83,15%**, lo que evidencia el uso sistemático de la mínima cuantía como un mecanismo para eludir licitaciones abiertas y fraccionar gasto en favor de proveedores favoritos.

2. **Captura Monopólica Absoluta ($IMIL = 1,00$ e $IMIL = 0,99$):**  
   Los casos atípicos extremos analizados demuestran una dependencia institucional casi total con un único despacho:
   * **Asociación Manantial de Vida:** 107 contratos, **el 100% adjudicados por la Alcaldía de Caicedonia**, todos bajo Mínima Cuantía, 86,0% como único proponente y 90,7% al 100% del presupuesto.
   * **EM-NOVA SAS:** 112 contratos, **el 99,1% (111 contratos) adjudicados por la Alcaldía de Cravo Norte**, con un 87,5% de convocatorias limitadas a MiPyme y 78,6% como único oferente.
   * **Fundación FUDEICOP:** 140 contratos, **el 97,1% (136 contratos) adjudicados por el Municipio de Puerto Triunfo**, 76,4% como único oferente.

3. **Inconsistencia Regulatoria Grave (ESAL Habilitadas en Reservas MiPyme):**  
   Violando el régimen de la Ley 590 de 2000 y el Decreto 1860 de 2021 (que reserva el beneficio exclusivamente a sociedades comerciales mercantiles con ánimo de lucro), se detectaron **1.037 contratos por un valor de $90.034 millones de pesos** adjudicados a **401 Entidades Sin Ánimo de Lucro (ESAL: fundaciones, asociaciones, corporaciones y cooperativas)** bajo procesos expresamente **limitados a MiPymes**, con una tasa de único proponente del 37,13%.

4. **Significancia Estadística en Mínima Cuantía:**  
   La prueba Chi-cuadrado sobre 253.012 convocatorias de Mínima Cuantía demuestra que la limitación a MiPyme incrementa de manera estadísticamente significativa la probabilidad de adjudicación a único proponente ($\chi^2 = 19,50$, $p = 1,005 \times 10^{-5}$, $OR = 1,055$).

---

## PASO 1: RADIOGRAFÍA MODAL DE LOS CONTRATISTAS EN RIESGO CRÍTICO

Se analizó el comportamiento contractual del subconjunto de **2.994 contratistas clasificados en nivel de riesgo Crítico (Rojo)** ($M_j > 3,5$ en contratos, $IMIL \ge 0,80$ y $\%$ Único Oferente $\ge 60\%$).

* **Total Contratos Adjudicados al Segmento Crítico:** 20.932 contratos.
* **Monto Total Contratado (COP):** **$938.361.917.629 COP**.

### Tabla 1.1: Distribución Consolidada por Modalidad de Selección (Grupo Crítico)

| Modalidad de Contratación | Contratos ($K$) | Participación (%) | Monto Total Adjudicado (COP) | Contratos MiPyme | Contratos Único Oferente | **Tasa Único Oferente (%)** | Adjudicación Sin Ahorro (100% Techo) | % Sin Ahorro |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **MÍNIMA CUANTÍA** | **20.399** | **97,45%** | **$827.388.950.458** | 3.763 | 16.961 | **83,15%** | 15.287 | **74,94%** |
| **SELECCIÓN ABREVIADA MENOR CUANTÍA** | 504 | 2,41% | $101.488.922.923 | 164 | 5 | 0,99% | 4 | 0,79% |
| **CONCURSO DE MÉRITOS ABIERTO** | 29 | 0,14% | $9.484.044.248 | 13 | 0 | 0,00% | 0 | 0,00% |
| **TOTAL CONSOLIDADO** | **20.932** | **100,00%** | **$938.361.917.629** | **3.940** | **16.966** | **81,05%** | **15.291** | **73,05%** |

### Tabla 1.2: Matriz Desagregada (Modalidad × Régimen MiPyme × Único Oferente)

| Modalidad | Régimen | ¿Único Oferente? | Contratos | Monto Total (COP) | Contratos Sin Ahorro | % Sin Ahorro |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Mínima Cuantía** | Abierto (`EsMiPyme = 0`) | Concurrencia Plural ($>1$) | 2.868 | $122.518.232.086 | 1.617 | 56,38% |
| **Mínima Cuantía** | Abierto (`EsMiPyme = 0`) | **Único Proponente ($=1$)** | **13.768** | **$473.361.161.979** | **10.725** | **77,90%** |
| **Mínima Cuantía** | Limitado MiPyme (`EsMiPyme = 1`) | Concurrencia Plural ($>1$) | 570 | $67.698.814.931 | 355 | 62,28% |
| **Mínima Cuantía** | Limitado MiPyme (`EsMiPyme = 1`) | **Único Proponente ($=1$)** | **3.193** | **$163.810.741.462** | **2.591** | **81,15%** |
| Selección Abreviada Menor Cuantía | Abierto (`EsMiPyme = 0`) | Concurrencia Plural ($>1$) | 335 | $69.920.730.222 | 0 | 0,00% |
| Selección Abreviada Menor Cuantía | Abierto (`EsMiPyme = 0`) | Único Proponente ($=1$) | 5 | $1.441.800.000 | 4 | 80,00% |
| Selección Abreviada Menor Cuantía | Limitado MiPyme (`EsMiPyme = 1`) | Concurrencia Plural ($>1$) | 164 | $30.126.392.701 | 0 | 0,00% |
| Concurso de Méritos Abierto | Abierto (`EsMiPyme = 0`) | Concurrencia Plural ($>1$) | 16 | $7.133.918.428 | 0 | 0,00% |
| Concurso de Méritos Abierto | Limitado MiPyme (`EsMiPyme = 1`) | Concurrencia Plural ($>1$) | 13 | $2.350.125.820 | 0 | 0,00% |

#### Hallazgo Forense Clave:
La Mínima Cuantía concentra el **97,45% de los contratos del segmento crítico**, con una tasa de único proponente del **83,15%**. Más grave aún: cuando la Mínima Cuantía se limita a MiPyme, la adjudicación sin ahorro público sube al **81,15%**, lo que comprueba que la mínima cuantía opera como un vehículo de captura municipal reiterada.

---

## PASO 2: AUDITORÍA ESPECÍFICA DE CASOS EXTREMOS (FUNDACIONES Y ASOCIACIONES)

Se extrajo el historial contractual íntegro de los 4 contratistas emblemáticos aislados en el peritaje:

### Tabla 2.1: Cuadro Comparativo de Contratistas Atípicos Extremos

| Variable de Control Forense | Caso A: FUDEICOP | Caso B: Manantial de Vida | Caso C: EM-NOVA SAS | Caso D: AMICOL SAS |
| :--- | :--- | :--- | :--- | :--- |
| **NIT / Identificación Tributaria** | `9010471880` | `8100048120` | `9011222230` | `9009459720` |
| **Razón Social / Proveedor** | **FUNDACIÓN PARA EL DESARROLLO INTEGRAL (FUDEICOP)** | **ASOCIACIÓN MANANTIAL DE VIDA** | **EM-NOVA SAS** | **MULTISERVICIOS AMICOL SAS** |
| **Naturaleza Jurídica** | Entidad Sin Ánimo de Lucro (ESAL) | Entidad Sin Ánimo de Lucro (ESAL) | Sociedad Comercial (SAS) | Sociedad Comercial (SAS) |
| **Total Contratos Adjudicados** | **140 contratos** | **107 contratos** | **112 contratos** | **112 contratos** |
| **Monto Total Facturado (COP)** | **$5.120.399.265** | **$1.450.749.928** | **$4.251.652.613** | **$2.914.337.134** |
| **Modalidad Dominante** | Mínima Cuantía: 128 (91,4%)<br>Sel. Abreviada: 12 (8,6%) | **Mínima Cuantía: 107 (100,0%)** | Mínima Cuantía: 98 (87,5%)<br>Sel. Abreviada: 14 (12,5%) | **Mínima Cuantía: 112 (100,0%)** |
| **Contratos en MiPyme (`EsMiPyme = 1`)** | 2 contratos (1,4%) | 0 contratos (0,0%) | **98 contratos (87,5%)** | 11 contratos (9,8%) |
| **Contratos como Único Oferente** | **107 contratos (76,4%)** | **92 contratos (86,0%)** | **88 contratos (78,6%)** | **82 contratos (73,2%)** |
| **Adjudicación Sin Ahorro (100% Techo)** | **115 contratos (82,1%)** | **97 contratos (90,7%)** | **95 contratos (84,8%)** | **92 contratos (82,1%)** |
| **Entidad Compradora Dominante** | **MUNICIPIO DE PUERTO TRIUNFO** | **ALCALDÍA DE CAICEDONIA** | **ALCALDÍA DE CRAVO NORTE** | **MUNICIPIO DE EL BAGRE** |
| **Ubicación Geográfica** | Puerto Triunfo, Antioquia | Caicedonia, Valle del Cauca | Cravo Norte, Arauca | El Bagre, Antioquia |
| **Concentración en un solo Despacho ($IMIL$)** | **97,14% (136 / 140)** | **100,00% (107 / 107)** | **99,11% (111 / 112)** | **82,14% (92 / 112)** |

### Dictamen Pericial de Casos:
* **Caso B (Asociación Manantial de Vida - Caicedonia):** Evidencia un monopolio institucional absoluto ($IMIL = 1,00$). Los 107 contratos fueron otorgados por la Alcaldía de Caicedonia, 100% bajo Mínima Cuantía y con un 90,7% adjudicados al centavo sin descuento presupuestal.
* **Caso C (EM-NOVA SAS - Cravo Norte):** Muestra una captura del 99,1% de la contratación con la Alcaldía de Cravo Norte, canalizada masivamente mediante **limitación a MiPyme (87,5%)** y resolviéndose en un 78,6% de las ocasiones sin competencia alguna.
* **Caso A (Fundación FUDEICOP - Puerto Triunfo):** Siendo una ESAL, concentró 140 contratos ($5.120 millones), de los cuales el 97,1% provienen de Puerto Triunfo.

---

## PASO 3: DETECCIÓN DE PATOLOGÍA REGULATORIA (ESAL EN PROCESOS MiPyme)

### 3.1 Marco Jurídico Vulnerado
El artículo 2 de la Ley 590 de 2000 (modificado por la Ley 905 de 2004) y el Decreto Reglamentario 1860 de 2021 condicionan las convocatorias limitadas a MiPyme a **empresas mercantiles constituidas conforme al Código de Comercio**, con ánimo de lucro y debidamente clasificadas por planta de personal y activos / ingresos por actividades ordinarias. Las Entidades Sin Ánimo de Lucro (ESAL), fundaciones y asociaciones civiles están expresamente excluidas del régimen de reserva MiPyme.

### 3.2 Hallazgo Cuantitativo Nacional
Al cruzar la razón social de los adjudicatarios con el indicador procesal `EsMiPyme == 1`:
* **Total Contratos Irregulares Detectados:** **1.037 contratos**.
* **Contratistas Únicos Involucrados (NITs ESAL/Cooperativas):** **401 personas jurídicas**.
* **Monto Total Comprometido:** **$90.034.120.289 COP**.
* **Tasa de Único Oferente en el Grupo:** **37,13% (385 contratos adjudicados sin competencia)**.

### Tabla 3.1: Distribución por Modalidad de Contratos ESAL en Procesos MiPyme

| Modalidad de Contratación | Contratos Irregulares | Participación (%) | Monto Total (COP) | Contratos Único Oferente | Tasa Único Oferente (%) | Contratos Sin Ahorro | % Sin Ahorro |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **MÍNIMA CUANTÍA** | **752** | **72,52%** | **$27.688.081.258** | **385** | **51,20%** | **414** | **55,05%** |
| **SELECCIÓN ABREVIADA MENOR CUANTÍA** | **273** | **26,33%** | **$59.763.023.211** | 0 | 0,00% | 0 | 0,00% |
| **CONCURSO DE MÉRITOS ABIERTO** | **12** | **1,16%** | **$2.583.015.820** | 0 | 0,00% | 0 | 0,00% |
| **TOTAL GENERAL** | **1.037** | **100,00%** | **$90.034.120.289** | **385** | **37,13%** | **414** | **39,92%** |

### Tabla 3.2: Top 10 Contratistas ESAL con Mayor Volumen en Procesos Limitados a MiPyme

| NIT | Razón Social de la ESAL | Contratos MiPyme | Monto Total (COP) | Único Oferente | Sin Ahorro | Entidad Compradora de Muestra |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `9000980120` | ASOCIACIÓN DE PROFESIONALES DEL CAUCA | **37** | $507.000.000 | 2 | 7 | SENA REGIONAL CAUCA |
| `9001098590` | ASOCIACIÓN DROGUERÍA UWA | **20** | $581.400.000 | 16 | 20 | MUNICIPIO DE CUBARÁ (BOYACÁ) |
| `9009303380` | CORPORACIÓN CRIPTEX | **20** | $1.622.400.000 | 11 | 13 | ALCALDÍA DE SAN CARLOS |
| `8320084940` | FUNDACIÓN CEDHE | **17** | $1.380.300.000 | 5 | 3 | ALCALDÍA DE FUSAGASUGÁ |
| `9003265950` | FUNDACIÓN CREAR DESARROLLO SOSTENIBLE | **15** | $2.005.400.000 | 7 | 8 | IDRY |
| `8100056290` | CORPORACIÓN EMPRESARIAL DEL MAGDALENA | **15** | $1.271.900.000 | 3 | 8 | MUNICIPIO DE LA DORADA |
| `8605246540` | ASEGURADORA SOLIDARIA DE COLOMBIA (COOPERATIVA) | **14** | $2.274.400.000 | 0 | 0 | ALCALDÍA DE GACHALÁ |
| `9005167200` | CORPORACIÓN DEPORTIVA EVENDINAS | **12** | $816.350.000 | 3 | 2 | MUNICIPIO DE UBATÉ |
| `9002465520` | FUNDACIÓN AMAZÓNICA CORAZÓN VERDE | **12** | $269.262.568 | 7 | 10 | MUNICIPIO DE ALBANIA |
| `9005878570` | CORPORACIÓN PAZ Y AMOR MOMPOX | **12** | $541.900.383 | 7 | 3 | ALCALDÍA DE MOMPÓS |

---

## PASO 4: PRUEBAS DE SIGNIFICANCIA ESTADÍSTICA (MÍNIMA CUANTÍA)

Se aisló la totalidad de procesos de **Mínima Cuantía con concurrencia observable ($N = 253.012$ convocatorias)** para comprobar si la limitación a MiPyme distorsiona la competencia aumentando la probabilidad de que se adjudique a un único proponente.

### Tabla 4.1: Tabla de Contingencia ($2 \times 2$)

| Régimen de Convocatoria | Pluralidad de Oferentes ($> 1$) | Único Proponente ($= 1$) | Total Procesos | **Tasa de Único Proponente** |
| :--- | :---: | :---: | :---: | :---: |
| **Mínima Cuantía Abierta (`EsMiPyme = 0`)** | 133.745 ($d$) | 87.019 ($c$) | 220.764 ($n_0$) | **39,42%** |
| **Mínima Cuantía MiPyme (`EsMiPyme = 1`)** | 19.121 ($b$) | 13.127 ($a$) | 32.248 ($n_1$) | **40,71%** |
| **TOTAL MÍNIMA CUANTÍA** | **152.866** | **100.146** | **253.012** | **39,58%** |

### 4.2 Métricas e Inferencia Estadística

1. **Prueba Chi-cuadrado de Independencia de Pearson (con corrección de Yates):**
   $$\chi^2 = \frac{N (|a d - b c| - N/2)^2}{n_1 n_0 (a+c) (b+d)} = \mathbf{19,5014}$$
   $$\text{Valor } p = \mathbf{1,0052 \times 10^{-5}} \quad (p < 0,0001)$$
   *Conclusión:* Se rechaza categóricamente la hipótesis nula de independencia con un nivel de confianza superior al 99,99%. La limitación a MiPyme no es neutral: altera la estructura competitiva de la mínima cuantía.

2. **Diferencia Absoluta de Riesgo (ARR):**
   $$ARR = 40,71\% - 39,42\% = \mathbf{+1,29 \text{ puntos porcentuales}}$$

3. **Riesgo Relativo ($RR$):**
   $$RR = \frac{13.127 / 32.248}{87.019 / 220.764} = \mathbf{1,0327} \quad [\text{IC}_{95\%}: 1,0182 - 1,0474]$$
   Un proceso de mínima cuantía limitado a MiPyme tiene un **3,27% más de probabilidad de resolverse con un único proponente**.

4. **Odds Ratio ($OR$):**
   $$OR = \frac{a \cdot d}{b \cdot c} = \frac{13.127 \times 133.745}{19.121 \times 87.019} = \mathbf{1,0552} \quad [\text{IC}_{95\%}: 1,0303 - 1,0806]$$
   La ventaja relativa (odds) de que una Mínima Cuantía quede con un solo oferente es **5,52% mayor** cuando se limita indebidamente a MiPymes.

---

## BANDERAS ROJAS Y CONCLUSIONES PERICIALES DIRECTAS

1. **Mínima Cuantía como Nicho de Captura Territorial:**  
   El 97,45% de los contratos adjudicados a contratistas de riesgo crítico corresponden a Mínima Cuantía, donde el 83,15% son procesos unipersonales. Existe un patrón recurrente de fraccionamiento contractual continuado mediante contratos sucesivos de menor escala asignados a un mismo proveedor.
2. **Desnaturalización del Estatuto General de Contratación:**  
   Entidades estatales en Caicedonia, Cravo Norte, Puerto Triunfo y El Bagre operan con un único contratista cautivo que absorbe entre el 82% y el 100% de la contratación de suministros y servicios, violando el principio de libre concurrencia.
3. **Irregularidad Sustancial en la Calificación de ESAL:**  
   El cargue y adjudicación de 1.037 contratos limitados a MiPyme a favor de fundaciones, corporaciones y asociaciones vulnera el régimen de fomento mercantil y constituye una presunta falta disciplinaria y causal de nulidad por indebida aplicación de los criterios de desempate y limitación del Decreto 1860 de 2021.

