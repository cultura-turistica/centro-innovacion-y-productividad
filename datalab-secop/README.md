# Data Lab Forense: Auditoría Estadística SECOP II (2021-2026)

Entorno de investigación analítica cerrada para la auditoría estadística forense y replicación cuantitativa de la contratación pública en Colombia bajo limitación a MiPymes.

## Estructura del Repositorio

```text
datalab-secop/
├── config/
│   └── parameters.yaml              # Umbrales, rutas y tolerancias analíticas
├── data/
│   ├── 01_raw/                      # Insumos inmutables (datos_contratacion.xlsx, maestro_municipios.xlsx)
│   ├── 02_interim/                  # Datasets intermedios en Apache Parquet
│   └── 03_processed/                # Tablas maestras procesadas (df_procesos, df_contratos)
├── src/
│   ├── 01_data_hygiene.py           # Fase 1: Normalización, deduplicación y banderas de anomalía
│   ├── 02_cce_replication.py        # Fase 2: Replicación Tablas 1A, 1B y 2 de Colombia Compra Eficiente
│   ├── 03_territorial_enrichment.py # Fase 3: Cruce DIVIPOLA y categorización Ley 617 de 2000
│   ├── 04_nit_anomaly_chain.py      # Fase 4: Concentración (HHI, CR4), MAD, Tukey e índice IMIL
│   ├── 05_fiscal_efficiency.py      # Fase 5: Adjudicaciones al 100% y 4 cuadrantes de deserción
│   └── 06_statistical_inference.py  # Fase 6: Pruebas de hipótesis y regresión logística binomial
├── reports/
│   ├── audit_logs/                  # data_sanitization.log
│   └── tables/                      # Tablas de salida y contrastes econométricos
├── PROTOCOLO_METODOLOGICO.md        # Especificación metodológica forense completa
└── requirements.txt                 # Dependencias científicas fijadas
```

## Fases de Ejecución Secuencial

1. **Fase 1 (Data Hygiene):** Carga de `tbl_BaseEMAE`, desnormalización a nivel proceso (`df_procesos`) y contrato (`df_contratos`), saneamiento de tipos y emisión de `data_sanitization.log`.
2. **Fase 2 (Replicación Oficial CCE):** Reconstrucción de Tablas 1A, 1B y 2 oficiales con tolerancia de error $\le 0.001\%$.
3. **Fase 3 (Enriquecimiento Territorial):** Homologación canónica y fuzzy Jaro-Winkler contra el maestro de municipios (identificación de municipios 4ª, 5ª y 6ª categoría).
4. **Fase 4 (Cadena de Anomalías por NIT):** Métricas de concentración ($HHI, CR_4$), Z-score robusto MAD, barreras de Tukey e Índice de Monopolio Institucional Local (IMIL).
5. **Fase 5 (Eficiencia Fiscal y Deserción):** Ratio de adjudicación presupuestal ($RAP$), tasa al 100% y matriz de 4 cuadrantes de deserción real ($TDO$).
6. **Fase 6 (Inferencia Econométrica):** Pruebas de Mann-Whitney U, $\chi^2$, Odds Ratios y modelo Logit multivariado.

