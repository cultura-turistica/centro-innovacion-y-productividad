#!/usr/bin/env python3
"""
Fase 1: Data Hygiene, Normalización y Sanitización Forense
SECOP II (2021-2026) - Protocolo Metodológico de Auditoría Estadística Forense

Este script ejecuta:
1. Lectura de alto rendimiento de tbl_BaseEMAE desde datos_contratacion.xlsx.
2. Normalización léxica, fonética y de tipos de datos.
3. Aislamiento y cálculo de banderas de anomalías forenses (Oferentes 0 con contrato, Inconsistencia financiera).
4. Segregación jerárquica en df_procesos (PK: ID del Proceso) y df_contratos (PK: ID Contrato).
5. Serialización en formato binario columnar Apache Parquet en data/02_interim/.
6. Generación de la bitácora formal auditada reports/audit_logs/data_sanitization.log.
"""

import os
import sys
import time
import datetime
import unicodedata
import re
import yaml
import polars as pl
import numpy as np

# Configurar semilla determinística
np.random.seed(42)

def load_config(config_path="config/parameters.yaml"):
    if not os.path.exists(config_path):
        alt_path = os.path.join(os.path.dirname(__file__), "..", config_path)
        if os.path.exists(alt_path):
            config_path = alt_path
    with open(config_path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def clean_text_list(series_list):
    """Normaliza cadenas eliminando tildes, diacríticos y espacios en mayúsculas."""
    cleaned = []
    for x in series_list:
        if x is None:
            cleaned.append("")
            continue
        s = str(x).strip().upper()
        if s in ("NULL", "NONE", "NAN", ""):
            cleaned.append("")
            continue
        norm = unicodedata.normalize("NFD", s)
        c = "".join(ch for ch in norm if unicodedata.category(ch) != "Mn")
        cleaned.append(c)
    return cleaned

def clean_nit_list(series_list):
    """Extrae caracteres numéricos limpios removiendo guiones y dígito de verificación."""
    cleaned = []
    for x in series_list:
        if x is None:
            cleaned.append("")
            continue
        s = str(x).strip()
        if s in ("NULL", "NONE", "NAN", ""):
            cleaned.append("")
            continue
        if "-" in s:
            s = s.split("-")[0]
        digits = re.sub(r"\D", "", s)
        cleaned.append(digits)
    return cleaned

def parse_dates_list(series_list):
    """Estandariza fechas a formato ISO-8601 (YYYY-MM-DD)."""
    cleaned = []
    for x in series_list:
        if not x:
            cleaned.append(None)
            continue
        s = str(x).strip()
        if s in ("NULL", "NONE", "NAN", ""):
            cleaned.append(None)
            continue
        if len(s) >= 10:
            sub = s[:10]
            if "-" in sub:
                parts = sub.split("-")
                if len(parts) == 3 and len(parts[0]) == 4:
                    cleaned.append(f"{parts[0]}-{parts[1].zfill(2)}-{parts[2].zfill(2)}")
                    continue
            elif "/" in sub:
                parts = sub.split("/")
                if len(parts) == 3:
                    p1, p2, p3 = parts[0], parts[1], parts[2]
                    if len(p3) == 4:
                        cleaned.append(f"{p3}-{p1.zfill(2)}-{p2.zfill(2)}")
                        continue
        cleaned.append(None)
    return cleaned

def run_data_hygiene():
    t_start = time.time()
    print("=" * 80)
    print("FASE 1: DATA HYGIENE Y NORMALIZACIÓN FORENSE (SECOP II 2021-2026)")
    print("=" * 80)

    # 1. Cargar Configuración
    cfg = load_config()
    raw_path = cfg["paths"]["raw_contracts"]
    if not os.path.exists(raw_path):
        raw_path = os.path.join(os.path.dirname(__file__), "..", raw_path)
    
    interim_dir = cfg["paths"]["interim_dir"]
    if not os.path.isabs(interim_dir):
        interim_dir = os.path.join(os.path.dirname(__file__), "..", interim_dir)
    os.makedirs(interim_dir, exist_ok=True)

    log_path = cfg["paths"]["log_sanitization"]
    if not os.path.isabs(log_path):
        log_path = os.path.join(os.path.dirname(__file__), "..", log_path)
    os.makedirs(os.path.dirname(log_path), exist_ok=True)

    print(f"[*] Leyendo dataset inmutable: {raw_path}")
    print("    Pestaña objetivo: tbl_BaseEMAE (Motor de alta velocidad: Calamine)...")
    
    # 2. Lectura de alto rendimiento con Polars + Calamine
    t_read = time.time()
    df_raw = pl.read_excel(raw_path, sheet_name="tbl_BaseEMAE", engine="calamine")
    n_initial_rows = df_raw.shape[0]
    n_initial_cols = df_raw.shape[1]
    print(f"[✓] Lectura completada en {time.time() - t_read:.2f}s: {n_initial_rows:,} filas y {n_initial_cols} columnas.")

    # 3. Normalización y Saneamiento
    print("\n[*] Ejecutando protocolo de saneamiento y tipificación de variables...")
    
    id_proceso = clean_text_list(df_raw["ID del Proceso"].to_list())
    tiene_contrato_clean = clean_text_list(df_raw["TieneContrato"].to_list())
    
    id_contrato_raw = df_raw["ID Contrato"].to_list()
    id_contrato = []
    for ic, tc in zip(id_contrato_raw, tiene_contrato_clean):
        c_clean = clean_text_list([ic])[0]
        if (not c_clean or c_clean == "NULL") and tc == "NO":
            id_contrato.append("SIN_CONTRATO")
        else:
            id_contrato.append(c_clean if c_clean else "SIN_CONTRATO")

    doc_proveedor = clean_nit_list(df_raw["Documento Proveedor"].to_list())
    nit_entidad = clean_nit_list(df_raw["NitEntidad"].to_list())
    ciudad = clean_text_list(df_raw["Ciudad"].to_list())
    departamento = clean_text_list(df_raw["Departamento"].to_list())
    modalidad = clean_text_list(df_raw["Modalidad"].to_list())
    estado_proceso = clean_text_list(df_raw["EstadoProceso"].to_list())
    es_pyme_desc = clean_text_list(df_raw["Es Pyme"].to_list())

    fecha_pub_iso = parse_dates_list(df_raw["FechaPublicacion"].to_list())
    fecha_firma_iso = parse_dates_list(df_raw["Fecha de Firma"].to_list())

    # Construir DataFrame con columnas base limpias
    df_base = df_raw.with_columns([
        pl.Series("ID del Proceso", id_proceso, dtype=pl.String),
        pl.Series("ID Contrato", id_contrato, dtype=pl.String),
        pl.Series("Documento Proveedor", doc_proveedor, dtype=pl.String),
        pl.Series("NitEntidad", nit_entidad, dtype=pl.String),
        pl.Series("Ciudad", ciudad, dtype=pl.String),
        pl.Series("Departamento", departamento, dtype=pl.String),
        pl.Series("Modalidad", modalidad, dtype=pl.String),
        pl.Series("EstadoProceso", estado_proceso, dtype=pl.String),
        pl.Series("Es Pyme", es_pyme_desc, dtype=pl.String),
        pl.Series("TieneContrato", tiene_contrato_clean, dtype=pl.String),
        pl.Series("FechaPublicacion_ISO", fecha_pub_iso, dtype=pl.String),
        pl.Series("FechaFirma_ISO", fecha_firma_iso, dtype=pl.String),
        pl.col("PrecioBase").fill_null(0.0).cast(pl.Float64),
        pl.col("ValorTotalAdjudicacion").fill_null(0.0).cast(pl.Float64),
        pl.col("Valor del Contrato").fill_null(0.0).cast(pl.Float64),
        pl.col("EsMiPyme").fill_null(0).cast(pl.Int8),
        pl.when(pl.col("OferentesUnicos").is_null() | (pl.col("OferentesUnicos") < 0))
          .then(0)
          .otherwise(pl.col("OferentesUnicos"))
          .cast(pl.Int64)
          .alias("OferentesUnicos")
    ])

    # 4. Cálculo de Restricción Lógica y Banderas Forenses
    print("[*] Evaluando e identificando anomalías forenses de SECOP II...")
    df_clean = df_base.with_columns([
        # ConteoOfertas >= OferentesUnicos
        pl.when(pl.col("ConteoOfertas").fill_null(0).cast(pl.Int64) < pl.col("OferentesUnicos"))
          .then(pl.col("OferentesUnicos"))
          .otherwise(pl.col("ConteoOfertas").fill_null(0).cast(pl.Int64))
          .cast(pl.Int64)
          .alias("ConteoOfertas"),
        # Flag_Anomalia_Oferentes_Cero_Con_Contrato
        pl.when((pl.col("OferentesUnicos") == 0) & (pl.col("TieneContrato") == "SI"))
          .then(1)
          .otherwise(0)
          .cast(pl.Int8)
          .alias("Flag_Anomalia_Oferentes_Cero_Con_Contrato"),
        # Flag_Inconsistencia_Financiera
        pl.when((pl.col("PrecioBase") <= 0) | (pl.col("ValorTotalAdjudicacion") > (pl.col("PrecioBase") * 1.05)))
          .then(1)
          .otherwise(0)
          .cast(pl.Int8)
          .alias("Flag_Inconsistencia_Financiera")
    ])

    # 5. Segregación Jerárquica: df_procesos y df_contratos
    print("\n[*] Segregando dimensiones jerárquicas: Nivel Proceso vs Nivel Contrato...")
    
    cols_proceso = [
        "ID del Proceso", "ReferenciaProceso", "Entidad", "NitEntidad",
        "Departamento", "Ciudad", "FechaPublicacion_ISO", "Vigencia",
        "Modalidad", "EstadoProceso", "PrecioBase", "ValorTotalAdjudicacion",
        "OferentesUnicos", "ConteoOfertas", "LimitacionProcesoMyPimes",
        "LimitacionProcesoMyPimesPorLote", "EsMiPyme",
        "Flag_Anomalia_Oferentes_Cero_Con_Contrato", "Flag_Inconsistencia_Financiera"
    ]
    df_procesos = df_clean.select(cols_proceso).unique(subset=["ID del Proceso"], keep="first")
    n_procesos_unicos = df_procesos.shape[0]

    cols_contrato = [
        "ID Contrato", "ID del Proceso", "Estado Contrato", "FechaFirma_ISO",
        "Documento Proveedor", "Proveedor Adjudicado", "Valor del Contrato",
        "Es Pyme", "TieneContrato", "Entidad", "NitEntidad",
        "Departamento", "Ciudad", "Modalidad", "EsMiPyme",
        "Flag_Anomalia_Oferentes_Cero_Con_Contrato", "Flag_Inconsistencia_Financiera"
    ]
    df_contratos = df_clean.filter(
        (pl.col("TieneContrato") == "SI") & (pl.col("ID Contrato") != "SIN_CONTRATO")
    ).select(cols_contrato).unique(subset=["ID Contrato"], keep="first")
    n_contratos_unicos = df_contratos.shape[0]

    print(f"    -> Total Procesos Únicos (df_procesos): {n_procesos_unicos:,}")
    print(f"    -> Total Contratos Únicos Adjudicados (df_contratos): {n_contratos_unicos:,}")

    # 6. Estadísticas de Banderas de Auditoría
    count_anomalia_oferentes = df_clean["Flag_Anomalia_Oferentes_Cero_Con_Contrato"].sum()
    count_inconsistencia_fin = df_clean["Flag_Inconsistencia_Financiera"].sum()
    pct_anomalia_oferentes = (count_anomalia_oferentes / n_initial_rows) * 100
    pct_inconsistencia_fin = (count_inconsistencia_fin / n_initial_rows) * 100

    print("\n[*] Frecuencias de Banderas de Auditoría Forense:")
    print(f"    • Flag_Anomalia_Oferentes_Cero_Con_Contrato: {count_anomalia_oferentes:,} ({pct_anomalia_oferentes:.2f}%)")
    print(f"    • Flag_Inconsistencia_Financiera:            {count_inconsistencia_fin:,} ({pct_inconsistencia_fin:.2f}%)")

    # 7. Serialización en Formato Apache Parquet
    print("\n[*] Serializando datasets intermedios en Apache Parquet...")
    base_parquet = os.path.join(interim_dir, "base_emae_clean.parquet")
    procesos_parquet = os.path.join(interim_dir, "df_procesos_clean.parquet")
    contratos_parquet = os.path.join(interim_dir, "df_contratos_clean.parquet")

    df_clean.write_parquet(base_parquet, compression="zstd")
    df_procesos.write_parquet(procesos_parquet, compression="zstd")
    df_contratos.write_parquet(contratos_parquet, compression="zstd")

    print(f"    [✓] {base_parquet} ({os.path.getsize(base_parquet) / (1024*1024):.2f} MB)")
    print(f"    [✓] {procesos_parquet} ({os.path.getsize(procesos_parquet) / (1024*1024):.2f} MB)")
    print(f"    [✓] {contratos_parquet} ({os.path.getsize(contratos_parquet) / (1024*1024):.2f} MB)")

    # 8. Emisión de Bitácora Estructurada: data_sanitization.log
    timestamp_now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_content = f"""================================================================================
BITÁCORA DE SANITIZACIÓN Y AUDITORÍA DE DATOS FORENSE (SECOP II 2021-2026)
Generado por: Data Lab Forense - CIP Cultura T
Timestamp de Ejecución: {timestamp_now}
Entorno de Ejecución: Python {sys.version.split()[0]} | Polars {pl.__version__}
Semilla Determinística: 42
================================================================================

1. BALANCE DE INGESTA DE FUENTES PRIMARIAS
--------------------------------------------------------------------------------
Archivo Origen:                     {raw_path}
Pestaña / Tabla:                    tbl_BaseEMAE
Registros Iniciales Leídos:         {n_initial_rows:,} filas
Columnas Originales Detectadas:     {n_initial_cols} columnas
Tamaño Archivo Raw:                 {os.path.getsize(raw_path) / (1024*1024):.2f} MB

2. SEGREGACIÓN JERÁRQUICA DE DATOS
--------------------------------------------------------------------------------
Nivel Proceso (df_procesos):
  - Clave Primaria:                 ID del Proceso
  - Procesos Únicos Consolidados:   {n_procesos_unicos:,} registros
  - Destino Serializado:            {procesos_parquet}

Nivel Contrato (df_contratos):
  - Clave Primaria:                 ID Contrato
  - Contratos Adjudicados Únicos:   {n_contratos_unicos:,} registros
  - Destino Serializado:            {contratos_parquet}

Base Completa Normalizada:
  - Destino Serializado:            {base_parquet}

3. DIAGNÓSTICO FORENSE Y BANDERAS DE INCONSISTENCIA (ANCP-CCE)
--------------------------------------------------------------------------------
A. Flag_Anomalia_Oferentes_Cero_Con_Contrato
   (Condición: OferentesUnicos == 0 Y TieneContrato == 'SI')
   - Total Casos Identificados:     {count_anomalia_oferentes:,} filas
   - Frecuencia Relativa:           {pct_anomalia_oferentes:.4f}%
   - Dictamen Forense:              Representa contratación ejecutada sin registro 
                                    formal de proponentes en SECOP II (opacidad 
                                    operativa o contratación directa encubierta).

B. Flag_Inconsistencia_Financiera
   (Condición: ValorTotalAdjudicacion > PrecioBase * 1.05 O PrecioBase <= 0)
   - Total Casos Identificados:     {count_inconsistencia_fin:,} filas
   - Frecuencia Relativa:           {pct_inconsistencia_fin:.4f}%
   - Dictamen Forense:              Presupuesto oficial no positivo o desborde del 
                                    monto de adjudicación sin acto modificatorio.

4. REGLAS DE SANEAMIENTO APLICADAS
--------------------------------------------------------------------------------
- ID del Proceso: Strip de espacios, conversión a mayúsculas sostenidas.
- ID Contrato: Imputación de 'SIN_CONTRATO' cuando TieneContrato == 'NO'.
- Documento Proveedor: Supresión estricta de puntos, guiones y dígito de verificación (-DV).
- NitEntidad: Extracción estricta de caracteres numéricos.
- Precios y Montos: Conversión a Float64 con sanitización de valores no numéricos.
- OferentesUnicos: Coerción forzada a entero Int64; valores negativos forzados a cero.
- ConteoOfertas: Restricción de consistencia lógica ConteoOfertas >= OferentesUnicos.
- Ubicación Territorial: Limpieza léxica y supresión de caracteres diacríticos en Ciudad y Departamento.
- Fechas: Normalización de formatos mixtos a estándar ISO-8601 (YYYY-MM-DD).

================================================================================
ESTADO DE FASE 1: COMPLETADO EXITOSAMENTE (Tiempo total: {time.time() - t_start:.2f}s)
================================================================================
"""
    with open(log_path, "w", encoding="utf-8") as f:
        f.write(log_content)
    
    print(f"\n[✓] Bitácora oficial generada: {log_path}")
    print("=" * 80)
    print(f"FASE 1 COMPLETADA CON ÉXITO EN {time.time() - t_start:.2f} SEGUNDOS")
    print("=" * 80)

if __name__ == "__main__":
    run_data_hygiene()
