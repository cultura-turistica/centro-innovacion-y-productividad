# ESTADO DE MEMORIA PERPETUA: LABORATORIO DE AUDITORÍA FORENSE SECOP II (2021-2026)
**Fecha de Congelación / Guardado de Memoria:** 12 de Noviembre de 2026, 23:50 COT  
**Ubicación del Proyecto:** `/Users/cultur/.gemini/antigravity/scratch/repo-github/datalab-secop/`  
**Rama Git:** `main` | **Último Commit:** `cfb02dc0` (`feat(datalab): complete forensic statistical audit pipeline SECOP II 2021-2026 (Phases 1-6)`)  
**Entorno Python:** `datalab-secop/venv/bin/python` (Python 3.15 con `pandas`, `polars`, `numpy`, `scipy`, `statsmodels`, `pyarrow`, `pyyaml`, `jellyfish`, `fastexcel`, `python-calamine`)  
**Semilla Determinística:** `seed = 42` (Garantía de invarianza y reproducibilidad total).

---

## 1. RESUMEN EJECUTIVO Y LOGROS ALCANZADOS
Se construyó e implementó de extremo a extremo el laboratorio forense aislado de ciencia de datos bajo el protocolo metodológico formal solicitado por el usuario (`PROTOCOLO_METODOLOGICO.md`).

### Pipeline Modular Secuencial Ejecutado al 100%:
1. **Fase 1: Data Hygiene & Normalización Forense (`src/01_data_hygiene.py`):**
   * **Insumo Crudo Inmutable:** `data/01_raw/datos_contratacion.xlsx` (482.348 filas, 30 columnas, pestaña `tbl_BaseEMAE`).
   * **Salidas:** `data/02_interim/df_procesos_clean.parquet` (470.332 procesos únicos) y `data/02_interim/df_contratos_clean.parquet` (295.797 contratos únicos).
   * **Hallazgos:** Banderas de opacidad: 115.538 contratos (23,95%) con `OferentesUnicos == 0` y `TieneContrato == 'SI'`. Bitácora formal en `reports/audit_logs/data_sanitization.log`.

2. **Fase 2: Validación Algorítmica y Réplica Oficial CCE (`src/02_cce_replication.py`):**
   * **Replicación:** Tablas 1A, 1B y 2 oficiales de Colombia Compra Eficiente replicadas con **error absoluto = 0,00000000%** (por debajo de la tolerancia $\le 0,001\%$).
   * **Sesgo de Agregación Demostrado:** CCE calculó sus cifras sobre la tabla plana no deduplicada, inflando la concurrencia de Concurso de Méritos Abierto de 5,434 a 6,777 (+24,72%). Reportes en `reports/tables/cce_replication_matrix.csv`, `reports/tables/cce_aggregation_bias_comparison.csv` y `reports/tables/cce_replication_summary.md`.

3. **Fase 3: Enriquecimiento Territorial y Georreferenciación (`src/03_territorial_enrichment.py`):**
   * **Base Canónica Local:** `public/data/conocimiento/colombia-municipios.topo.json` (1.122 municipios oficiales DANE) exportada a `data/02_interim/maestro_municipios_colombia.parquet` y `data/01_raw/maestro_municipios_colombia.xlsx`.
   * **Efectividad:** 94,93% georreferenciado a nivel municipal (680 exactos, 13 Jaro-Winkler $\ge 0,92$). 107.314 convocatorias (22,82%) en municipios de 4ª, 5ª y 6ª categoría (`Es_Municipio_4_5_6 == 1`).

4. **Fase 4: Cadena de Detección de Anomalías por NIT (`src/04_nit_anomaly_chain.py`):**
   * **Muestra:** 290.590 contratos adjudicados con contratista individualizado (49.434 contratistas únicos NIT).
   * **Normalización Monetaria Forense:** Corrección del factor de escala $10^6$ en el campo `Valor del Contrato` de SECOP II a COP estándar.
   * **Concentración:** 682 municipios analizados ($CR_4$, $HHI$ y $\Delta HHI_m$) en `reports/tables/concentracion_municipal_hhi.csv`.
   * **Atípicos:** 8.037 outliers MAD Z-Score ($M_j > 3,5$) y 4.039 outliers severos Tukey en valor ($> Q_3 + 3 \times IQR$).
   * **Matriz de Riesgo:** 2.994 contratistas clasificados en **CRÍTICO (ROJO)** acaparando 20.932 contratos ($IMIL \ge 0,80$, $\%$ Único Oferente $\ge 60\%$). Identificados monopolios locales con $IMIL = 1,00$. Top 20 en `reports/tables/top_20_contratistas_recurrentes.csv`.

5. **Fase 5: Eficiencia Fiscal y Deserción Operativa Real (`src/05_fiscal_efficiency.py`):**
   * **Cuadrantes de Concurrencia:** Cuadrante I (56,80%), Cuadrante II (9,36%), Cuadrante III (23,51%), Cuadrante IV (10,34%).
   * **TDO Real:** Fracaso pre/post oferta entre 16,82% y 22,08%.
   * **Captura Presupuestal:** 139.183 procesos adjudicados (50,07%) entregados exactamente al 100% del presupuesto base ($RAP \ge 0,999$). En Concurso de Méritos MiPyme, el 85,09% no tuvo descuento (descuento mediano 0,00%). Reportes en `reports/tables/eficiencia_fiscal_ahorro_por_regimen.csv` y `reports/tables/tasa_desercion_operativa_tdo.csv`.

6. **Fase 6: Inferencia Econométrica y Modelado Multivariado (`src/06_statistical_inference.py`):**
   * **Contraste de Hipótesis:** Welch t-test ($t = -6,54$, $p = 6,11 \times 10^{-11}$), Mann-Whitney U ($p = 3,77 \times 10^{-33}$), Chi-cuadrado ($\chi^2 = 236,10$, $p = 2,79 \times 10^{-53}$).
   * **Riesgo Relativo:** $RR = 1,0967$ [IC 95%: 1,0842 - 1,1094].
   * **Logit Binomial:**
     * $\beta(\text{EsMiPyme}) = +0,0898$ ($p < 10^{-15}$, $OR = 1,0940$): la limitación a MiPyme eleva significativamente el riesgo de único oferente en +9,4%.
     * $\beta(\text{Es\_Municipio\_4\_5\_6}) = +0,8478$ ($p < 10^{-300}$, $OR = 2,3344$): estar en municipios 4, 5 y 6 más que duplica (+133,4%) el riesgo de adjudicación solitaria.
     * Pseudo-$R^2 = 0,0414$, AUC-ROC = $0,6342$.

7. **Documento Maestro Final:**
   * Redactado y consolidado con los 6 bloques en **`reports/INFORME_FINAL_AUDITORIA_FORENSE.md`**.

---

## 2. ESTRUCTURA DE ARCHIVOS Y ESTADO DEL REPOSITORIO
```
datalab-secop/
├── .gitignore                          # Ignora venv/ y grandes parquets; fuerza tracking de scripts y tablas
├── PROTOCOLO_METODOLOGICO.md           # Protocolo forense íntegro de 8 secciones
├── README.md                           # Documentación de reproducción rápida
├── requirements.txt                    # Dependencias congeladas determinísticas
├── config/
│   └── parameters.yaml                 # Umbrales analíticos, tolerancias y rutas relativas
├── data/
│   ├── 01_raw/
│   │   ├── datos_contratacion.xlsx     # 79.6 MB inmutable
│   │   └── maestro_municipios_colombia.xlsx
│   ├── 02_interim/
│   │   ├── base_emae_clean.parquet     # 482.348 filas
│   │   ├── df_procesos_clean.parquet   # 470.332 filas
│   │   ├── df_contratos_clean.parquet  # 295.797 filas
│   │   └── maestro_municipios_colombia.parquet # 1.122 municipios
│   └── 03_processed/
│       ├── df_procesos_enriched.parquet
│       ├── df_contratos_enriched.parquet
│       ├── df_procesos_fiscal_forense.parquet
│       └── matriz_riesgo_contratistas.parquet
├── reports/
│   ├── INFORME_FINAL_AUDITORIA_FORENSE.md # Informe pericial oficial consolidado
│   ├── audit_logs/
│   │   └── data_sanitization.log
│   └── tables/
│       ├── cce_replication_matrix.csv
│       ├── cce_aggregation_bias_comparison.csv
│       ├── cce_replication_summary.md
│       ├── territorial_enrichment_summary.md
│       ├── municipios_categorias_conteo.csv
│       ├── concentracion_municipal_hhi.csv
│       ├── top_20_contratistas_recurrentes.csv
│       ├── nit_anomaly_summary.md
│       ├── tasa_desercion_operativa_tdo.csv
│       ├── eficiencia_fiscal_ahorro_por_regimen.csv
│       ├── fiscal_efficiency_summary.md
│       ├── modelo_logit_inferencia.csv
│       └── statistical_inference_summary.md
└── src/
    ├── __init__.py
    ├── 01_data_hygiene.py
    ├── 02_cce_replication.py
    ├── 03_territorial_enrichment.py
    ├── 04_nit_anomaly_chain.py
    ├── 05_fiscal_efficiency.py
    └── 06_statistical_inference.py
```

---

## 3. PRÓXIMOS PASOS IDENTIFICADOS PARA CUANDO RETOMEMOS
Cuando el usuario regrese mañana, las posibles vías de profundización o entrega final son:
1. **Generación de Gráficas y Visualizaciones Forenses:**
   * Curvas de concentración de Lorenz / Gini por departamento y municipio.
   * Diagrama de cajas (boxplots) de concurrencia de oferentes (Abierto vs MiPymes).
   * Matriz de dispersión de los 4 Cuadrantes de Deserción y Concurrencia.
   * Curva ROC y calibración del modelo Logit.
2. **Dashboard o Visualizador Interactivo:**
   * Interfaz web liviana (Streamlit o HTML interactivo) para explorar los contratistas en riesgo rojo/naranja por municipio.
3. **Exportación Formal para Estrados / Resumen Ejecutivo en PDF / Word:**
   * Si el usuario requiere compilar el informe pericial en formato ejecutivo o peritaje judicial listo para radicar.

---
*Memoria guardada y sincronizada en Git de forma íntegra y reproducible.*

