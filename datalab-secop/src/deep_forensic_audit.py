#!/usr/bin/env python3
"""
Auditoría Forense de Profundización:
Modalidad de Contratación y Naturaleza Jurídica de Contratistas Atípicos (SECOP II 2021-2026)
Pasos 1 a 4.
"""

import os
import re
import unicodedata
import polars as pl
import pandas as pd
import numpy as np
from scipy import stats

def clean_text(s):
    if not s:
        return ""
    s = str(s).strip().upper()
    norm = unicodedata.normalize("NFD", s)
    return "".join(ch for ch in norm if unicodedata.category(ch) != "Mn")

def run_deep_audit():
    print("=" * 80)
    print("EJECUTANDO AUDITORÍA FORENSE DE PROFUNDIZACIÓN")
    print("=" * 80)

    base_dir = os.path.dirname(os.path.abspath(__file__))
    processed_dir = os.path.join(base_dir, "..", "data", "03_processed")
    tables_dir = os.path.join(base_dir, "..", "reports", "tables")
    os.makedirs(tables_dir, exist_ok=True)

    df_c = pl.read_parquet(os.path.join(processed_dir, "df_contratos_enriched.parquet"))
    df_p = pl.read_parquet(os.path.join(processed_dir, "df_procesos_fiscal_forense.parquet"))
    df_risk = pl.read_parquet(os.path.join(processed_dir, "matriz_riesgo_contratistas.parquet"))

    # Normalizar Valor del Contrato a COP real (factor 10^6 de SECOP II)
    df_c = df_c.with_columns([
        pl.when(pl.col("Valor del Contrato") >= 1e8)
          .then(pl.col("Valor del Contrato") / 1e6)
          .otherwise(pl.col("Valor del Contrato"))
          .alias("Valor_Contrato_COP")
    ])

    # Unir df_contratos con df_procesos para heredar atributos de convocatoria:
    # UnicoOferente, Adjudicacion_Sin_Ahorro, PrecioBase, etc.
    proc_sub = df_p.select([
        "ID del Proceso",
        "OferentesUnicos",
        "PrecioBase",
        "ValorTotalAdjudicacion",
        "Adjudicacion_Sin_Ahorro",
        pl.when(pl.col("OferentesUnicos") == 1).then(1).otherwise(0).alias("UnicoOferente_Indicador")
    ])

    df_linked = df_c.filter(
        (pl.col("TieneContrato") == "SI") &
        (pl.col("ID Contrato") != "SIN_CONTRATO") &
        (pl.col("Documento Proveedor").is_not_null()) &
        (pl.col("Documento Proveedor") != "") &
        (pl.col("Documento Proveedor") != "NO_REGISTRA")
    ).join(
        proc_sub,
        on="ID del Proceso",
        how="left"
    ).with_columns([
        pl.col("UnicoOferente_Indicador").fill_null(0).alias("UnicoOferente_Indicador"),
        pl.col("Adjudicacion_Sin_Ahorro").fill_null(0).alias("Adjudicacion_Sin_Ahorro")
    ])

    print(f"[✓] Contratos efectivos analizados: {df_linked.shape[0]:,}")

    # =========================================================================
    # PASO 1: RADIOGRAFÍA MODAL DE CONTRATISTAS EN RIESGO CRÍTICO
    # =========================================================================
    print("\n" + "=" * 80)
    print("PASO 1: RADIOGRAFÍA MODAL DE CONTRATISTAS EN RIESGO CRÍTICO")
    print("=" * 80)

    # Contratistas en CRITICO (ROJO)
    criticos_nits = df_risk.filter(pl.col("Nivel_Riesgo_Forense") == "CRITICO (ROJO)")["Documento Proveedor"].to_list()
    criticos_set = set(criticos_nits)
    print(f"[*] Total contratistas únicos en riesgo Crítico (Rojo): {len(criticos_set):,}")

    df_crit_contr = df_linked.filter(pl.col("Documento Proveedor").is_in(criticos_set))
    total_contr_crit = df_crit_contr.shape[0]
    total_val_crit = df_crit_contr["Valor_Contrato_COP"].sum()
    print(f"[*] Total contratos de este grupo crítico: {total_contr_crit:,}")
    print(f"[*] Valor total contratado (COP): ${total_val_crit:,.0f}")

    # Agrupar por Modalidad, EsMiPyme, UnicoOferente_Indicador
    paso1_detallado = df_crit_contr.group_by(["Modalidad", "EsMiPyme", "UnicoOferente_Indicador"]).agg([
        pl.len().alias("Num_Contratos"),
        pl.col("Valor_Contrato_COP").sum().alias("Valor_Total_COP"),
        pl.col("Adjudicacion_Sin_Ahorro").sum().alias("Num_Sin_Ahorro")
    ]).sort(["Modalidad", "EsMiPyme", "UnicoOferente_Indicador"])

    # Agrupar consolidado por Modalidad para métricas directas requeridas
    paso1_modalidad = df_crit_contr.group_by("Modalidad").agg([
        pl.len().alias("Total_Contratos"),
        pl.col("Valor_Contrato_COP").sum().alias("Valor_Total_COP"),
        pl.col("EsMiPyme").sum().alias("Contratos_Limitados_MiPyme"),
        pl.col("UnicoOferente_Indicador").sum().alias("Contratos_Unico_Oferente"),
        pl.col("Adjudicacion_Sin_Ahorro").sum().alias("Contratos_Sin_Ahorro")
    ]).with_columns([
        ((pl.col("Total_Contratos") / total_contr_crit) * 100.0).alias("Pct_Del_Grupo_Critico"),
        ((pl.col("Contratos_Unico_Oferente") / pl.col("Total_Contratos")) * 100.0).alias("Tasa_Unico_Oferente_Pct"),
        ((pl.col("Contratos_Limitados_MiPyme") / pl.col("Total_Contratos")) * 100.0).alias("Pct_Limitado_MiPyme"),
        ((pl.col("Contratos_Sin_Ahorro") / pl.col("Total_Contratos")) * 100.0).alias("Pct_Sin_Ahorro")
    ]).sort("Total_Contratos", descending=True)

    print("\nConsolidado por Modalidad en Grupo Crítico:")
    print(paso1_modalidad)

    # Porcentaje de Mínima Cuantía
    minima_row = paso1_modalidad.filter(pl.col("Modalidad") == "MINIMA CUANTIA")
    if minima_row.shape[0] > 0:
        pct_minima = minima_row["Pct_Del_Grupo_Critico"][0]
        cant_minima = minima_row["Total_Contratos"][0]
        val_minima = minima_row["Valor_Total_COP"][0]
        tasa_u_minima = minima_row["Tasa_Unico_Oferente_Pct"][0]
        print(f"\n[!] MÍNIMA CUANTÍA EN GRUPO CRÍTICO: {cant_minima:,} contratos ({pct_minima:.2f}%) por ${val_minima:,.0f} COP.")
        print(f"[!] TASA DE ÚNICO OFERENTE EN MÍNIMA CUANTÍA: {tasa_u_minima:.2f}%")

    # =========================================================================
    # PASO 2: AUDITORÍA ESPECÍFICA DE CASOS EXTREMOS
    # =========================================================================
    print("\n" + "=" * 80)
    print("PASO 2: AUDITORÍA ESPECÍFICA DE CASOS EXTREMOS")
    print("=" * 80)

    target_nits = [
        ("9010471880", "FUNDACION PARA EL DESARROLLO INTEGRAL", "Puerto Triunfo"),
        ("8100048120", "ASOCIACION MANANTIAL DE VIDA", "Caicedonia"),
        ("9011222230", "EM-NOVA SAS", "Cravo Norte"),
        ("9009459720", "MULTISERVICIOS AMICOL SAS", "El Bagre")
    ]

    paso2_results = []
    for nit, expected_name, expected_loc in target_nits:
        sub = df_linked.filter(pl.col("Documento Proveedor") == nit)
        n_c = sub.shape[0]
        v_c = sub["Valor_Contrato_COP"].sum()
        nombre_real = sub["Proveedor Adjudicado"][0] if n_c > 0 else "NO ENCONTRADO"
        
        # Modalidades
        mod_counts = sub.group_by("Modalidad").agg([
            pl.len().alias("Contratos"),
            pl.col("Valor_Contrato_COP").sum().alias("Valor_COP"),
            pl.col("EsMiPyme").sum().alias("EsMiPyme_1"),
            pl.col("UnicoOferente_Indicador").sum().alias("UnicoOferente_1"),
            pl.col("Adjudicacion_Sin_Ahorro").sum().alias("Sin_Ahorro")
        ]).sort("Contratos", descending=True)

        # Entidades compradoras
        ent_counts = sub.group_by(["Entidad", "Ciudad", "Departamento"]).agg([
            pl.len().alias("Contratos"),
            pl.col("Valor_Contrato_COP").sum().alias("Valor_COP")
        ]).sort("Contratos", descending=True)

        k_mipyme = sub.filter(pl.col("EsMiPyme") == 1).shape[0]
        k_unico = sub.filter(pl.col("UnicoOferente_Indicador") == 1).shape[0]
        k_sin_ahorro = sub.filter(pl.col("Adjudicacion_Sin_Ahorro") == 1).shape[0]
        pct_sin_ahorro = (k_sin_ahorro / n_c * 100.0) if n_c > 0 else 0.0

        top_ent_nom = ent_counts["Entidad"][0] if ent_counts.shape[0] > 0 else "N/A"
        top_ent_mun = ent_counts["Ciudad"][0] if ent_counts.shape[0] > 0 else "N/A"
        top_ent_dpt = ent_counts["Departamento"][0] if ent_counts.shape[0] > 0 else "N/A"
        top_ent_k = ent_counts["Contratos"][0] if ent_counts.shape[0] > 0 else 0
        pct_top_ent = (top_ent_k / n_c * 100.0) if n_c > 0 else 0.0

        paso2_results.append({
            "NIT": nit,
            "Nombre_Proveedor": nombre_real,
            "Total_Contratos": n_c,
            "Valor_Total_COP": v_c,
            "Contratos_MiPyme": k_mipyme,
            "Contratos_Unico_Oferente": k_unico,
            "Pct_Unico_Oferente": (k_unico / n_c * 100.0) if n_c > 0 else 0.0,
            "Contratos_Sin_Ahorro": k_sin_ahorro,
            "Pct_Sin_Ahorro": pct_sin_ahorro,
            "Entidad_Principal": top_ent_nom,
            "Ciudad_Entidad": top_ent_mun,
            "Dpto_Entidad": top_ent_dpt,
            "Pct_Contratos_Entidad_Principal": pct_top_ent,
            "Modalidades_Detalle": mod_counts.to_dicts(),
            "Entidades_Detalle": ent_counts.to_dicts()
        })

        print(f"\n[+] NIT: {nit} | {nombre_real}")
        print(f"    Total Contratos: {n_c} | Valor: ${v_c:,.0f} COP")
        print(f"    Limitados a MiPyme (EsMiPyme=1): {k_mipyme} ({k_mipyme/n_c*100:.1f}%)")
        print(f"    Único Oferente: {k_unico} ({k_unico/n_c*100:.1f}%)")
        print(f"    Sin Ahorro (100% presupuesto): {k_sin_ahorro} ({pct_sin_ahorro:.1f}%)")
        print(f"    Entidad Dominante: {top_ent_nom} ({top_ent_mun}, {top_ent_dpt}) -> {top_ent_k}/{n_c} contratos ({pct_top_ent:.1f}%)")
        print("    Desglose por Modalidad:")
        for m in mod_counts.to_dicts():
            print(f"      • {m['Modalidad']}: {m['Contratos']} contratos (MiPyme: {m['EsMiPyme_1']}, Único: {m['UnicoOferente_1']}, Sin Ahorro: {m['Sin_Ahorro']})")

    # =========================================================================
    # PASO 3: DETECCIÓN DE PATOLOGÍA REGULATORIA (ESAL EN PROCESOS MiPyme)
    # =========================================================================
    print("\n" + "=" * 80)
    print("PASO 3: DETECCIÓN DE PATOLOGÍA REGULATORIA (ESAL EN PROCESOS MiPyme)")
    print("=" * 80)

    # Palabras clave ESAL: FUNDACION, ASOCIACION, CORPORACION, COOPERATIVA, ESAL
    esal_pattern = r"\b(FUNDACION|FUNDACION|ASOCIACION|ASOCIACION|CORPORACION|CORPORACION|COOPERATIVA|ESAL)\b"
    
    # Filtrar sobre df_linked
    df_esal = df_linked.filter(
        pl.col("Proveedor Adjudicado").str.to_uppercase().str.contains(esal_pattern)
    )
    total_contratos_esal = df_esal.shape[0]
    total_nits_esal = df_esal["Documento Proveedor"].n_unique()
    print(f"[*] Contratos adjudicados a proveedores con razón social tipo ESAL/Cooperativa: {total_contratos_esal:,} (NITs únicos: {total_nits_esal:,})")

    # Condición Inconsistente: ESAL Y EsMiPyme == 1
    df_esal_mipyme = df_esal.filter(pl.col("EsMiPyme") == 1)
    n_esal_mipyme = df_esal_mipyme.shape[0]
    nits_esal_mipyme = df_esal_mipyme["Documento Proveedor"].n_unique()
    val_esal_mipyme = df_esal_mipyme["Valor_Contrato_COP"].sum()
    u_esal_mipyme = df_esal_mipyme.filter(pl.col("UnicoOferente_Indicador") == 1).shape[0]
    tasa_u_esal_mipyme = (u_esal_mipyme / n_esal_mipyme * 100.0) if n_esal_mipyme > 0 else 0.0

    print(f"\n[!] ALERTA FORENSE REGULATORIA: ESAL HABILITADAS Y ADJUDICADAS EN PROCESOS LIMITADOS A MIPYME:")
    print(f"    • Total Contratos Irregulares: {n_esal_mipyme:,} contratos")
    print(f"    • Contratistas Únicos (NITs ESAL en MiPyme): {nits_esal_mipyme:,}")
    print(f"    • Monto Total Adjudicado: ${val_esal_mipyme:,.0f} COP")
    print(f"    • Tasa de Único Oferente en este grupo: {tasa_u_esal_mipyme:.2f}% ({u_esal_mipyme:,} contratos)")

    # Modalidades bajo las cuales se les adjudicó
    esal_mod_summary = df_esal_mipyme.group_by("Modalidad").agg([
        pl.len().alias("Num_Contratos"),
        pl.col("Valor_Contrato_COP").sum().alias("Valor_Total_COP"),
        pl.col("UnicoOferente_Indicador").sum().alias("Contratos_Unico_Oferente"),
        pl.col("Adjudicacion_Sin_Ahorro").sum().alias("Contratos_Sin_Ahorro")
    ]).with_columns([
        ((pl.col("Num_Contratos") / n_esal_mipyme) * 100.0).alias("Pct_Del_Total"),
        ((pl.col("Contratos_Unico_Oferente") / pl.col("Num_Contratos")) * 100.0).alias("Tasa_Unico_Oferente_Pct"),
        ((pl.col("Contratos_Sin_Ahorro") / pl.col("Num_Contratos")) * 100.0).alias("Pct_Sin_Ahorro")
    ]).sort("Num_Contratos", descending=True)

    print("\nDesglose por Modalidad de Contratos ESAL en Procesos MiPyme:")
    print(esal_mod_summary)

    # Top 10 ESAL con más contratos en procesos MiPyme
    top_esal_mipyme = df_esal_mipyme.group_by(["Documento Proveedor", "Proveedor Adjudicado"]).agg([
        pl.len().alias("Contratos_MiPyme"),
        pl.col("Valor_Contrato_COP").sum().alias("Valor_Total_COP"),
        pl.col("UnicoOferente_Indicador").sum().alias("Unico_Oferente"),
        pl.col("Adjudicacion_Sin_Ahorro").sum().alias("Sin_Ahorro"),
        pl.col("Entidad").first().alias("Entidad_Muestra")
    ]).sort("Contratos_MiPyme", descending=True).head(10)
    print("\nTop 10 Contratistas ESAL en Procesos MiPyme:")
    print(top_esal_mipyme)

    # =========================================================================
    # PASO 4: PRUEBAS DE SIGNIFICANCIA ESTADÍSTICA (MÍNIMA CUANTÍA)
    # =========================================================================
    print("\n" + "=" * 80)
    print("PASO 4: PRUEBAS DE SIGNIFICANCIA ESTADÍSTICA (MÍNIMA CUANTÍA)")
    print("=" * 80)

    # Universo de convocatorias de Mínima Cuantía con oferentes reportados válidos (> 0)
    # y precio base > 0 para evaluar Único Oferente
    df_minima_proc = df_p.filter(
        (pl.col("Modalidad") == "MINIMA CUANTIA") &
        (pl.col("OferentesUnicos") > 0)
    ).with_columns([
        pl.when(pl.col("OferentesUnicos") == 1).then(1).otherwise(0).alias("UnicoOferente")
    ])

    pdf_minima = df_minima_proc.select(["EsMiPyme", "UnicoOferente"]).to_pandas()
    n_minima_total = len(pdf_minima)
    print(f"[*] Total procesos de Mínima Cuantía evaluados: {n_minima_total:,}")

    # Tabla de contingencia:
    #                     UnicoOferente=1   UnicoOferente=0   Total
    # MiPyme=1 (Expuesto)      a                 b            n1
    # Abierto=0 (No expuesto)  c                 d            n0
    cont_minima = pd.crosstab(pdf_minima["EsMiPyme"], pdf_minima["UnicoOferente"])
    print("\nTabla de Contingencia (Mínima Cuantía: EsMiPyme vs Único Oferente):")
    print(cont_minima)

    a = cont_minima.loc[1, 1]
    b = cont_minima.loc[1, 0]
    c = cont_minima.loc[0, 1]
    d = cont_minima.loc[0, 0]
    n1 = a + b
    n0 = c + d

    prop_mipyme = a / n1
    prop_abierto = c / n0

    # Chi-cuadrado con corrección de Yates
    chi2_val, p_val_chi2, dof, exp = stats.chi2_contingency(cont_minima, correction=True)

    # Odds Ratio e Intervalo de Confianza 95%
    odds_ratio = (a * d) / (b * c)
    se_ln_or = np.sqrt(1/a + 1/b + 1/c + 1/d)
    ci_or_low = np.exp(np.log(odds_ratio) - 1.96 * se_ln_or)
    ci_or_high = np.exp(np.log(odds_ratio) + 1.96 * se_ln_or)

    # Riesgo Relativo
    rr = prop_mipyme / prop_abierto
    se_ln_rr = np.sqrt((1/a - 1/n1) + (1/c - 1/n0))
    ci_rr_low = np.exp(np.log(rr) - 1.96 * se_ln_rr)
    ci_rr_high = np.exp(np.log(rr) + 1.96 * se_ln_rr)

    print(f"\nResultados Estadísticos:")
    print(f"    • Tasa Único Oferente en Mínima Cuantía MiPyme:  {prop_mipyme*100:.2f}% ({a:,} / {n1:,})")
    print(f"    • Tasa Único Oferente en Mínima Cuantía Abierta: {prop_abierto*100:.2f}% ({c:,} / {n0:,})")
    print(f"    • Diferencia Absoluta de Riesgo (ARR):           +{(prop_mipyme - prop_abierto)*100:.2f} puntos porcentuales")
    print(f"    • Estadístico Chi-cuadrado (χ²):                {chi2_val:.4f}")
    print(f"    • Valor p (p-value):                             {p_val_chi2:.4e}")
    print(f"    • Odds Ratio (OR):                               {odds_ratio:.4f} [IC 95%: {ci_or_low:.4f} - {ci_or_high:.4f}]")
    print(f"    • Riesgo Relativo (RR):                          {rr:.4f} [IC 95%: {ci_rr_low:.4f} - {ci_rr_high:.4f}]")

    return {
        "paso1_modalidad": paso1_modalidad,
        "paso1_detallado": paso1_detallado,
        "paso2_results": paso2_results,
        "n_esal_mipyme": n_esal_mipyme,
        "nits_esal_mipyme": nits_esal_mipyme,
        "val_esal_mipyme": val_esal_mipyme,
        "tasa_u_esal_mipyme": tasa_u_esal_mipyme,
        "u_esal_mipyme": u_esal_mipyme,
        "esal_mod_summary": esal_mod_summary,
        "top_esal_mipyme": top_esal_mipyme,
        "chi2_val": chi2_val,
        "p_val_chi2": p_val_chi2,
        "odds_ratio": odds_ratio,
        "ci_or_low": ci_or_low,
        "ci_or_high": ci_or_high,
        "rr": rr,
        "ci_rr_low": ci_rr_low,
        "ci_rr_high": ci_rr_high,
        "prop_mipyme": prop_mipyme,
        "prop_abierto": prop_abierto,
        "a": a, "b": b, "c": c, "d": d, "n1": n1, "n0": n0
    }

if __name__ == "__main__":
    run_deep_audit()
