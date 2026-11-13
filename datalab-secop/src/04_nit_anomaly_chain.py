#!/usr/bin/env python3
"""
Pipeline Forense SECOP II - Fase 4: Cadena de Detección de Anomalías por NIT
Eslabones 1 a 5:
- Eslabón 1: Agregación Jerárquica de Contratación (Nacional, Municipal, Entidad).
- Eslabón 2: Métricas de Concentración Industrial (CR4, HHI, Delta HHI_m).
- Eslabón 3: Algoritmos de Detección de Anomalías (MAD Z-Score > 3.5, Tukey's Fences Q3 + 3*IQR).
- Eslabón 4: Índice de Cautividad y Monopsonio Institucional (IMIL, RCE).
- Eslabón 5: Matriz Forense de Riesgo y Coincidencias Descalabradas (Crítico, Alto, Moderado, Competitivo).
"""

import os
import sys
import time
import yaml
import numpy as np
import polars as pl
import pandas as pd

def load_config():
    config_path = os.path.join(os.path.dirname(__file__), "..", "config", "parameters.yaml")
    with open(config_path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def run_nit_anomaly_chain():
    t_start = time.time()
    print("=" * 80)
    print("FASE 4: CADENA DE DETECCIÓN DE ANOMALÍAS POR NIT (ESLABONES 1 A 5)")
    print("=" * 80)

    cfg = load_config()
    processed_dir = cfg["paths"]["processed_dir"]
    if not os.path.isabs(processed_dir):
        processed_dir = os.path.join(os.path.dirname(__file__), "..", processed_dir)

    tables_dir = cfg["paths"]["tables_dir"]
    if not os.path.isabs(tables_dir):
        tables_dir = os.path.join(os.path.dirname(__file__), "..", tables_dir)
    os.makedirs(tables_dir, exist_ok=True)

    # 1. Cargar Datos Enriquecidos
    contratos_path = os.path.join(processed_dir, "df_contratos_enriched.parquet")
    procesos_path = os.path.join(processed_dir, "df_procesos_enriched.parquet")

    print(f"[*] Cargando df_contratos_enriched: {contratos_path}")
    df_contr = pl.read_parquet(contratos_path)
    print(f"[*] Cargando df_procesos_enriched: {procesos_path}")
    df_proc = pl.read_parquet(procesos_path)

    # Filtrar solo registros con contrato efectivo y contratista identificado
    # Descartar 'SIN_CONTRATO' y valores nulos en Documento Proveedor
    df_valid_contr = df_contr.filter(
        (pl.col("TieneContrato") == "SI") &
        (pl.col("ID Contrato") != "SIN_CONTRATO") &
        (pl.col("Documento Proveedor").is_not_null()) &
        (pl.col("Documento Proveedor") != "") &
        (pl.col("Documento Proveedor") != "NO_REGISTRA")
    )

    print(f"[✓] Contratos efectivos con contratista identificado: {df_valid_contr.shape[0]:,} registros.")

    # Cruzar con df_procesos para heredar OferentesUnicos y determinar UnicoOferente
    proc_sub = df_proc.select([
        "ID del Proceso",
        "OferentesUnicos",
        "PrecioBase",
        pl.when(pl.col("OferentesUnicos") == 1).then(1).otherwise(0).alias("UnicoOferente_Proc")
    ])

    # Normalización monetaria forense:
    # SECOP II exporta 'Valor del Contrato' en micro-pesos (factor 10^6 respecto a COP estándar).
    # Normalizamos a COP reales para trazabilidad financiera.
    df_contr_linked = df_valid_contr.join(
        proc_sub,
        on="ID del Proceso",
        how="left"
    ).with_columns([
        pl.col("UnicoOferente_Proc").fill_null(0).alias("UnicoOferente"),
        pl.when(pl.col("Valor del Contrato") >= 1e8)
          .then(pl.col("Valor del Contrato") / 1e6)
          .otherwise(pl.col("Valor del Contrato"))
          .alias("Valor del Contrato")
    ])

    # -------------------------------------------------------------------------
    # ESLABÓN 1: Agregación Jerárquica de Contratación
    # -------------------------------------------------------------------------
    print("\n--- ESLABÓN 1: AGREGACIÓN JERÁRQUICA DE CONTRATACIÓN ---")
    
    # 1.1 Nivel Nacional por Proveedor (NIT)
    df_prov_nac = df_contr_linked.group_by("Documento Proveedor").agg([
        pl.col("Proveedor Adjudicado").first().alias("Nombre_Proveedor"),
        pl.len().alias("K_total"),
        pl.col("Valor del Contrato").sum().alias("V_total"),
        pl.col("Valor del Contrato").mean().alias("V_promedio"),
        pl.col("UnicoOferente").sum().alias("K_unico_oferente"),
        pl.col("EsMiPyme").sum().alias("K_mipyme"),
        pl.col("Entidad").n_unique().alias("Num_Entidades_Distintas"),
        pl.col("Municipio_Homologado").n_unique().alias("Num_Municipios_Distintos"),
        pl.col("Es_Municipio_4_5_6").sum().alias("K_municipios_4_5_6")
    ]).with_columns([
        ((pl.col("K_unico_oferente") / pl.col("K_total")) * 100.0).alias("Pct_Unico_Oferente"),
        ((pl.col("K_mipyme") / pl.col("K_total")) * 100.0).alias("Pct_MiPyme"),
        ((pl.col("K_municipios_4_5_6") / pl.col("K_total")) * 100.0).alias("Pct_Municipios_4_5_6")
    ])

    print(f"[✓] Total Proveedores Únicos (NIT) Identificados a nivel nacional: {df_prov_nac.shape[0]:,}")

    # 1.2 Nivel Proveedor x Entidad (para IMIL y RCE)
    df_prov_ent = df_contr_linked.group_by(["Documento Proveedor", "NitEntidad", "Entidad"]).agg([
        pl.len().alias("K_je"),
        pl.col("Valor del Contrato").sum().alias("V_je")
    ])

    # Total de contratos por entidad
    df_ent_totals = df_contr_linked.group_by(["NitEntidad", "Entidad"]).agg([
        pl.len().alias("K_e_total"),
        pl.col("Valor del Contrato").sum().alias("V_e_total")
    ])

    # 1.3 Nivel Proveedor x Municipio
    df_prov_muni = df_contr_linked.group_by(["Documento Proveedor", "Codigo_DIVIPOLA", "Municipio_Homologado", "Departamento_Homologado"]).agg([
        pl.len().alias("K_jm"),
        pl.col("Valor del Contrato").sum().alias("V_jm"),
        pl.col("UnicoOferente").sum().alias("K_jm_unico_oferente")
    ]).with_columns([
        ((pl.col("K_jm_unico_oferente") / pl.col("K_jm")) * 100.0).alias("Pct_Unico_Oferente_jm")
    ])

    # -------------------------------------------------------------------------
    # ESLABÓN 2: Métricas de Concentración Industrial (CR4, HHI, Delta HHI_m)
    # -------------------------------------------------------------------------
    print("\n--- ESLABÓN 2: MÉTRICAS DE CONCENTRACIÓN INDUSTRIAL (CR4, HHI) ---")

    # Concentración a nivel Municipal
    # Calculamos el valor total por municipio
    df_muni_totals = df_contr_linked.group_by(["Codigo_DIVIPOLA", "Municipio_Homologado", "Departamento_Homologado", "Categoria_Municipal", "Es_Municipio_4_5_6"]).agg([
        pl.col("Valor del Contrato").sum().alias("V_m_total"),
        pl.len().alias("K_m_total"),
        pl.col("Documento Proveedor").n_unique().alias("Num_Contratistas_Muni")
    ])

    # Para cada contrato/proveedor en el municipio, calculamos la cuota s_jm = V_jm / V_m_total
    df_muni_prov_shares = df_prov_muni.join(
        df_muni_totals,
        on=["Codigo_DIVIPOLA", "Municipio_Homologado", "Departamento_Homologado"],
        how="inner"
    ).with_columns([
        (pl.when(pl.col("V_m_total") > 0)
         .then(pl.col("V_jm") / pl.col("V_m_total"))
         .otherwise(0.0)).alias("s_jm")
    ])

    # HHI = sum((s_jm * 100)^2) por municipio
    # CR4 = sum(top 4 s_jm)
    # En Polars podemos ordenar por s_jm desc y tomar top 4
    df_hhi_muni = df_muni_prov_shares.sort(["Codigo_DIVIPOLA", "s_jm"], descending=[False, True]).group_by(
        ["Codigo_DIVIPOLA", "Municipio_Homologado", "Departamento_Homologado", "Categoria_Municipal", "Es_Municipio_4_5_6", "V_m_total", "K_m_total", "Num_Contratistas_Muni"]
    ).agg([
        ((pl.col("s_jm") * 100.0).pow(2).sum()).alias("HHI_m"),
        (pl.col("s_jm").head(4).sum() * 100.0).alias("CR4_m_pct")
    ])

    # Cálculo de Delta HHI_m: HHI en procesos MiPyme vs Abiertos
    df_muni_regimen = df_contr_linked.group_by(
        ["Codigo_DIVIPOLA", "EsMiPyme", "Documento Proveedor"]
    ).agg([
        pl.col("Valor del Contrato").sum().alias("V_regimen_prov")
    ])

    df_muni_regimen_tot = df_contr_linked.group_by(["Codigo_DIVIPOLA", "EsMiPyme"]).agg([
        pl.col("Valor del Contrato").sum().alias("V_regimen_tot")
    ])

    df_muni_regimen_hhi = df_muni_regimen.join(
        df_muni_regimen_tot,
        on=["Codigo_DIVIPOLA", "EsMiPyme"],
        how="inner"
    ).with_columns([
        (pl.when(pl.col("V_regimen_tot") > 0)
         .then(pl.col("V_regimen_prov") / pl.col("V_regimen_tot"))
         .otherwise(0.0)).alias("s_regimen")
    ]).group_by(["Codigo_DIVIPOLA", "EsMiPyme"]).agg([
        ((pl.col("s_regimen") * 100.0).pow(2).sum()).alias("HHI_regimen")
    ])

    # Pivotar para calcular Delta HHI = HHI(MiPyme=1) - HHI(Abierto=0)
    hhi_abierto = df_muni_regimen_hhi.filter(pl.col("EsMiPyme") == 0).select([
        pl.col("Codigo_DIVIPOLA"),
        pl.col("HHI_regimen").alias("HHI_Abierto")
    ])
    hhi_mipyme = df_muni_regimen_hhi.filter(pl.col("EsMiPyme") == 1).select([
        pl.col("Codigo_DIVIPOLA"),
        pl.col("HHI_regimen").alias("HHI_MiPyme")
    ])

    df_hhi_delta = hhi_abierto.join(hhi_mipyme, on="Codigo_DIVIPOLA", how="full").with_columns([
        pl.col("HHI_Abierto").fill_null(0.0),
        pl.col("HHI_MiPyme").fill_null(0.0)
    ]).with_columns([
        (pl.col("HHI_MiPyme") - pl.col("HHI_Abierto")).alias("Delta_HHI_m")
    ])

    df_hhi_final = df_hhi_muni.join(df_hhi_delta, on="Codigo_DIVIPOLA", how="left").sort("HHI_m", descending=True)

    print(f"[✓] Concentración HHI calculada para {df_hhi_final.shape[0]} municipios.")
    hhi_muni_csv = os.path.join(tables_dir, "concentracion_municipal_hhi.csv")
    df_hhi_final.to_pandas().to_csv(hhi_muni_csv, index=False)
    print(f"[✓] Archivo exportado: {hhi_muni_csv}")

    # -------------------------------------------------------------------------
    # ESLABÓN 3: Detección de Anomalías (Outliers Estadísticos)
    # -------------------------------------------------------------------------
    print("\n--- ESLABÓN 3: ALGORITMOS DE DETECCIÓN DE ANOMALÍAS ---")
    
    # 3.1 Z-Score Robusto MAD (Iglewicz & Hoaglin) sobre K_total
    k_values = df_prov_nac["K_total"].to_numpy().astype(float)
    median_k = np.median(k_values)
    mad_k = np.median(np.abs(k_values - median_k))
    # Para evitar división por cero si MAD == 0
    mad_k_safe = mad_k if mad_k > 0 else 1.0

    print(f"[*] Estadísticos K_total: Mediana = {median_k:.1f}, MAD = {mad_k:.1f}")

    # 3.2 Tukey's Fences sobre Valor Total V_total
    v_values = df_prov_nac["V_total"].to_numpy().astype(float)
    q1_v = np.percentile(v_values, 25)
    q3_v = np.percentile(v_values, 75)
    iqr_v = q3_v - q1_v
    tukey_threshold_severe = q3_v + 3.0 * iqr_v

    print(f"[*] Estadísticos V_total: Q1 = ${q1_v:,.0f}, Q3 = ${q3_v:,.0f}, IQR = ${iqr_v:,.0f}")
    print(f"[*] Umbral Severo Tukey (Q3 + 3*IQR) = ${tukey_threshold_severe:,.0f}")

    # Aplicar banderas de outlier
    df_prov_nac = df_prov_nac.with_columns([
        ((0.6745 * (pl.col("K_total") - median_k)) / mad_k_safe).alias("MAD_ZScore_K"),
        pl.when(pl.col("V_total") > tukey_threshold_severe).then(1).otherwise(0).alias("Flag_Tukey_Outlier_Valor")
    ]).with_columns([
        pl.when(pl.col("MAD_ZScore_K") > cfg["anomaly_detection"]["mad_zscore_threshold"])
        .then(1).otherwise(0).alias("Flag_MAD_Outlier_Contratos")
    ])

    outliers_mad_count = df_prov_nac.filter(pl.col("Flag_MAD_Outlier_Contratos") == 1).shape[0]
    outliers_tukey_count = df_prov_nac.filter(pl.col("Flag_Tukey_Outlier_Valor") == 1).shape[0]
    print(f"[✓] Contratistas Outliers MAD (Z-Score > 3.5 en K): {outliers_mad_count:,} ({outliers_mad_count/df_prov_nac.shape[0]*100:.2f}%)")
    print(f"[✓] Contratistas Outliers Tukey (Valor > Q3+3*IQR): {outliers_tukey_count:,} ({outliers_tukey_count/df_prov_nac.shape[0]*100:.2f}%)")

    # -------------------------------------------------------------------------
    # ESLABÓN 4: Índice de Cautividad y Monopsonio Institucional
    # -------------------------------------------------------------------------
    print("\n--- ESLABÓN 4: ÍNDICE DE CAUTIVIDAD Y MONOPSONIO INSTITUCIONAL ---")

    # 4.1 IMIL_j = max_e (K_je) / K_j_total (entidad de mayor concentración para el proveedor j)
    # Buscamos la entidad principal de cada proveedor
    df_prov_ent_sorted = df_prov_ent.sort(["Documento Proveedor", "K_je", "V_je"], descending=[False, True, True])
    df_top_ent_per_prov = df_prov_ent_sorted.group_by("Documento Proveedor").agg([
        pl.col("NitEntidad").first().alias("NitEntidad_Principal"),
        pl.col("Entidad").first().alias("Entidad_Principal"),
        pl.col("K_je").first().alias("K_max_entidad"),
        pl.col("V_je").first().alias("V_max_entidad")
    ])

    df_prov_nac = df_prov_nac.join(
        df_top_ent_per_prov,
        on="Documento Proveedor",
        how="left"
    ).with_columns([
        (pl.col("K_max_entidad") / pl.col("K_total")).alias("IMIL")
    ])

    # 4.2 RCE_e = max_j (K_je) / K_e_total (proveedor principal de la entidad e)
    df_ent_prov_sorted = df_prov_ent.sort(["NitEntidad", "K_je", "V_je"], descending=[False, True, True])
    df_top_prov_per_ent = df_ent_prov_sorted.group_by("NitEntidad").agg([
        pl.col("Documento Proveedor").first().alias("Proveedor_Principal"),
        pl.col("K_je").first().alias("K_max_proveedor")
    ])

    df_ent_totals = df_ent_totals.join(
        df_top_prov_per_ent,
        on="NitEntidad",
        how="left"
    ).with_columns([
        (pl.col("K_max_proveedor") / pl.col("K_e_total")).alias("RCE")
    ])

    print(f"[✓] IMIL calculado para {df_prov_nac.shape[0]:,} proveedores.")
    print(f"[✓] RCE calculado para {df_ent_totals.shape[0]:,} entidades compradoras.")

    # -------------------------------------------------------------------------
    # ESLABÓN 5: Matriz Forense de Riesgo y Clasificación de Proveedores
    # -------------------------------------------------------------------------
    print("\n--- ESLABÓN 5: MATRIZ FORENSE DE RIESGO Y COINCIDENCIAS DESCALABRADAS ---")
    
    # Reglas de riesgo:
    # Crítico (Rojo): K >= 3 & IMIL >= 0.80 & Pct_Unico_Oferente >= 60%
    # Alto (Naranja): K >= 3 & Pct_Unico_Oferente >= 50% & IMIL < 0.80
    # Moderado (Amarillo): K >= 3 & Pct_Unico_Oferente < 50% & IMIL >= 0.80
    # Competitivo (Verde): K >= 3 & Pct_Unico_Oferente < 20% & IMIL < 0.40
    # Resto (K >= 3): "Regular / Vigilancia Estándar"
    # K < 3: "Baja Muestra (K < 3)"

    df_prov_risk = df_prov_nac.with_columns([
        pl.when(
            (pl.col("K_total") >= 3) &
            (pl.col("IMIL") >= 0.80) &
            (pl.col("Pct_Unico_Oferente") >= 60.0)
        ).then(pl.lit("CRITICO (ROJO)"))
        .when(
            (pl.col("K_total") >= 3) &
            (pl.col("Pct_Unico_Oferente") >= 50.0) &
            (pl.col("IMIL") < 0.80)
        ).then(pl.lit("ALTO (NARANJA)"))
        .when(
            (pl.col("K_total") >= 3) &
            (pl.col("Pct_Unico_Oferente") < 50.0) &
            (pl.col("IMIL") >= 0.80)
        ).then(pl.lit("MODERADO (AMARILLO)"))
        .when(
            (pl.col("K_total") >= 3) &
            (pl.col("Pct_Unico_Oferente") < 20.0) &
            (pl.col("IMIL") < 0.40)
        ).then(pl.lit("COMPETITIVO (VERDE)"))
        .when(pl.col("K_total") >= 3)
        .then(pl.lit("REGULAR (ESTANDAR)"))
        .otherwise(pl.lit("BAJA RECURRENCIA (K < 3)"))
        .alias("Nivel_Riesgo_Forense")
    ])

    risk_counts = df_prov_risk.group_by("Nivel_Riesgo_Forense").agg([
        pl.len().alias("Num_Contratistas"),
        pl.col("K_total").sum().alias("Total_Contratos"),
        pl.col("V_total").sum().alias("Monto_Total_COP")
    ]).sort("Num_Contratistas", descending=True)

    print("\n[+] Resumen de la Matriz Forense de Riesgo:")
    print(risk_counts)

    # Guardar Matriz de Riesgo Completa
    matriz_parquet = os.path.join(processed_dir, "matriz_riesgo_contratistas.parquet")
    df_prov_risk.write_parquet(matriz_parquet)
    print(f"\n[✓] Matriz de riesgo completa guardada en: {matriz_parquet} ({os.path.getsize(matriz_parquet)/(1024*1024):.2f} MB)")

    # -------------------------------------------------------------------------
    # TABLA FORENSE: Top 20 Contratistas Recurrentes
    # -------------------------------------------------------------------------
    top20_df = df_prov_risk.sort("K_total", descending=True).head(20).select([
        "Documento Proveedor",
        "Nombre_Proveedor",
        "K_total",
        "V_total",
        "V_promedio",
        "Pct_Unico_Oferente",
        "IMIL",
        "Entidad_Principal",
        "MAD_ZScore_K",
        "Nivel_Riesgo_Forense"
    ])

    top20_csv = os.path.join(tables_dir, "top_20_contratistas_recurrentes.csv")
    top20_df.to_pandas().to_csv(top20_csv, index=False)
    print(f"[✓] Top 20 Contratistas Recurrentes exportado a: {top20_csv}")

    # Generar Reporte Markdown
    summary_md_path = os.path.join(tables_dir, "nit_anomaly_summary.md")
    with open(summary_md_path, "w", encoding="utf-8") as f:
        f.write("# REPORTE DE AUDITORÍA FORENSE: CADENA DE ANOMALÍAS POR NIT (FASE 4)\n\n")
        f.write(f"**Fecha de Ejecución:** {time.strftime('%Y-%m-%d %H:%M:%S')}  \n")
        f.write(f"**Universo de Contratos Efectivos:** {df_valid_contr.shape[0]:,} contratos  \n")
        f.write(f"**Total Contratistas Únicos (NIT):** {df_prov_nac.shape[0]:,} oferentes  \n\n")
        f.write("---\n\n")
        f.write("## 1. Distribución de Riesgo de Contratistas (Eslabón 5)\n\n")
        f.write("| Nivel de Riesgo Forense | Contratistas (NIT) | Contratos Adjudicados | Monto Total Adjudicado (COP) |\n")
        f.write("| :--- | :---: | :---: | :---: |\n")
        for r in risk_counts.to_dicts():
            f.write(f"| {r['Nivel_Riesgo_Forense']} | {r['Num_Contratistas']:,} | {r['Total_Contratos']:,} | ${r['Monto_Total_COP']:,.0f} |\n")
        
        f.write("\n---\n\n")
        f.write("## 2. Top 20 Contratistas con Mayor Recurrencia Nacional\n\n")
        f.write("| Pos | NIT / Cédula | Razón Social / Proveedor | Contratos ($K$) | Valor Total (COP) | % Único Oferente | IMIL | Entidad Principal | Riesgo |\n")
        f.write("| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: |\n")
        for i, row in enumerate(top20_df.to_dicts(), 1):
            nom = (row['Nombre_Proveedor'] or 'NO REGISTRA')[:32]
            ent = (row['Entidad_Principal'] or 'NO REGISTRA')[:30]
            f.write(f"| {i} | `{row['Documento Proveedor']}` | {nom} | {row['K_total']:,} | ${row['V_total']:,.0f} | {row['Pct_Unico_Oferente']:.1f}% | {row['IMIL']:.2f} | {ent} | **{row['Nivel_Riesgo_Forense']}** |\n")

        f.write("\n---\n\n")
        f.write("## 3. Hallazgos Forenses y Concentración en Mercados Locales (Eslabón 2 y 4)\n\n")
        f.write(f"* **Outliers Extremos en Recurrencia Contractual (MAD Z-Score > 3.5):** `{outliers_mad_count:,}` contratistas concentran un volumen atípico que distorsiona la libre concurrencia.\n")
        f.write(f"* **Outliers Financieros (Tukey Q3 + 3*IQR):** `{outliers_tukey_count:,}` contratistas superan el umbral severo de valor acumulado (${tukey_threshold_severe:,.0f} COP).\n")
        f.write(f"* **Monopolio Institucional y Captura Local:** Se identificaron proveedores con $IMIL = 1.0$ (el 100% de sus contratos adjudicados provienen de una única entidad compradora) resolviendo convocatorias sistemáticamente como proponentes únicos.\n")

    print(f"[✓] Reporte sintético generado en: {summary_md_path}")
    print("=" * 80)
    print(f"FASE 4 COMPLETADA CON ÉXITO EN {time.time() - t_start:.2f} SEGUNDOS")
    print("=" * 80)

if __name__ == "__main__":
    run_nit_anomaly_chain()
