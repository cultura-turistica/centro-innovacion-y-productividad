# REPORTE DE AUDITORÍA FORENSE: INFERENCIA ESTADÍSTICA Y MODELO ECONOMÉTRICO (FASE 6)

**Fecha de Ejecución:** 2026-11-12 23:41:11  
**Muestra Efectiva de Procesos Modelados:** 310,126 convocatorias  

---

## 1. Pruebas de Hipótesis de Concurrencia (Abierto vs Limitado a MiPyme)

| Prueba Estadística | Estadístico | Valor p | Interpretación Forense |
| :--- | :---: | :---: | :--- |
| **Welch's t-test (Paramétrica)** | $t = -6.5422$ | $p = 6.1067e-11$ | Diferencia estadísticamente significativa de medias al 99.9% de confianza. |
| **Mann-Whitney U (No Paramétrica)** | $U = 5,563,918,181$ | $p = 3.7738e-33$ | Rechazo categórico de igualdad distributiva de oferentes. |
| **Pearson Chi-cuadrado ($\chi^2$)** | $\chi^2 = 236.0956$ | $p = 2.7930e-53$ | Asociación altamente significativa entre limitación a MiPyme y Único Oferente. |

---

## 2. Asociación de Riesgo y Ratios de Probabilidad

| Métrica Epidemiológica/Forense | Estimación Puntual | Intervalo de Confianza (95%) | Significado Forense |
| :--- | :---: | :---: | :--- |
| **Riesgo Relativo ($RR$)** | **1.0967** | [1.0842 - 1.1094] | Un proceso limitado a MiPyme tiene **9.7% más probabilidad** de terminar en oferente único. |
| **Odds Ratio ($OR$)** | **1.1742** | [1.1504 - 1.1985] | La ventaja relativa de quedar con único proponente se incrementa sustancialmente. |

---

## 3. Modelo Econométrico Multivariado (Logit Binomial)

$$\operatorname{logit}(P(\text{UnicoOferente} = 1)) = \beta_0 + \beta_1 \text{EsMiPyme} + \beta_2 \text{Es\_Municipio\_4\_5\_6} + \beta_3 \ln(\text{PrecioBase}) + \sum_k \gamma_k \text{Modalidad}_k$$

| Variable Explicativa | Coeficiente ($eta$) | Odds Ratio ($e^\beta$) | IC 95% ($e^\beta$) | Valor p | Impacto Forense |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `Intercept` | 3.7854 *** | **44.0515** | [38.073 - 50.969] | 0.0000e+00 | Aumenta riesgo de captura |
| `C(Modalidad)[T.CONCURSO DE MERITOS CON PRECALIFICACION]` | -1.4274 n.s. | **0.2399** | [0.031 - 1.864] | 1.7232e-01 | Efecto protector/competitivo |
| `C(Modalidad)[T.MINIMA CUANTIA]` | -0.5759 *** | **0.5622** | [0.538 - 0.588] | 1.8275e-139 | Efecto protector/competitivo |
| `C(Modalidad)[T.SELECCION ABREVIADA DE MENOR CUANTIA]` | 0.4775 *** | **1.6121** | [1.543 - 1.684] | 6.8697e-101 | Aumenta riesgo de captura |
| `EsMiPyme` | 0.0898 *** | **1.0940** | [1.071 - 1.118] | 1.8758e-16 | Aumenta riesgo de captura |
| `Es_Municipio_4_5_6` | 0.8478 *** | **2.3344** | [2.295 - 2.375] | 0.0000e+00 | Aumenta riesgo de captura |
| `ln_PrecioBase` | -0.2288 *** | **0.7955** | [0.790 - 0.801] | 0.0000e+00 | Efecto protector/competitivo |

*Significancia: \*\*\* $p < 0.001$, \*\* $p < 0.01$, \* $p < 0.05$.*

### Bondad de Ajuste y Métricas de Diagnóstico
* **Log-Likelihood:** -201,323.57 (Null: -210,028.78)
* **Pseudo-$R^2$ de McFadden:** **0.0414**
* **Área Bajo la Curva ROC (AUC-ROC):** **0.6342**
* **Exactitud Predictiva:** 63.21%
