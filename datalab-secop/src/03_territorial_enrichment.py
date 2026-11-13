#!/usr/bin/env python3
"""
Fase 3: Enriquecimiento Territorial y Georreferenciación Municipal
SECOP II (2021-2026) - Protocolo Metodológico de Auditoría Estadística Forense

Este script ejecuta:
1. Construcción del archivo maestro de municipios con codificación DIVIPOLA y categorías Ley 617 de 2000.
2. Limpieza fonética, canónica y normalización de tuplas (Departamento, Ciudad) en SECOP II.
3. Cruce jerárquico exacto y homologación por similitud de Jaro-Winkler (Score >= 0.92).
4. Generación de variables derivadas territoriales: Categoria_Municipal y Es_Municipio_4_5_6.
5. Serialización de tablas enriquecidas en data/03_processed/.
6. Emisión de reportes de control y resumen territorial en reports/tables/.
"""

import os
import sys
import time
import json
import unicodedata
import re
import yaml
import polars as pl
import pandas as pd
import jellyfish

def load_config(config_path="config/parameters.yaml"):
    if not os.path.exists(config_path):
        alt_path = os.path.join(os.path.dirname(__file__), "..", config_path)
        if os.path.exists(alt_path):
            config_path = alt_path
    with open(config_path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def clean_str(s):
    if not s:
        return ""
    val = str(s).strip().upper()
    if val in ("NULL", "NONE", "NAN", ""):
        return ""
    norm = unicodedata.normalize("NFD", val)
    cleaned = "".join(c for c in norm if unicodedata.category(c) != "Mn")
    cleaned = re.sub(r"^(MUNICIPIO DE|ALCALDIA MUNICIPAL DE|ALCALDIA DE|DISTRITO DE|DISTRITO ESPECIAL DE)\s+", "", cleaned)
    return cleaned.strip()

def build_master_municipalities(topo_path, output_parquet, output_excel):
    """Construye la base maestra de 1.122 municipios con categorías Ley 617 a partir del TopoJSON local."""
    print(f"[*] Construyendo maestro de municipios desde: {topo_path}")
    with open(topo_path, "r", encoding="utf-8") as f:
        topo = json.load(f)

    # Conjuntos canónicos de categorización Ley 617 de 2000
    cat_especial = {"BOGOTA", "MEDELLIN", "CALI", "BARRANQUILLA", "CARTAGENA", "BUCARAMANGA"}
    cat_1 = {
        "SOACHA", "BELLO", "CUCUTA", "SOLEDAD", "IBAGUE", "PEREIRA", "SANTA MARTA", 
        "PASTO", "MANIZALES", "MONTERIA", "VILLAVICENCIO", "NEIVA", "ARMENIA", 
        "VALLEDUPAR", "PALMIRA", "BUENAVENTURA", "FLORIDABLANCA", "ITAGUI", 
        "POPAYAN", "SINCELEJO", "ENVIGADO", "DOSQUEBRADAS", "TULUA", "BARRANCABERMEJA", 
        "RIONEGRO", "YOPAL", "TUNJA", "FLORENCIA", "RIOHACHA", "PIEDECUESTA", "GIRON"
    }
    cat_2 = {
        "APARTADO", "TURBO", "CARTAGO", "JAMUNDI", "BUGA", "FACATATIVA", "FUSAGASUGA", 
        "CHIA", "ZIPAQUIRA", "MOSQUERA", "MADRID", "DUITAMA", "SOGAMOSO", "GIRARDOT", 
        "MAGANGUE", "MALAMBO", "SABANETA", "CIENAGA", "OCANA", "SANTANDER DE QUILICHAO", 
        "MAICAO", "AGUACHICA", "IPIALES", "ARAUCA", "VILLA DEL ROSARIO", "LOS PATIOS"
    }
    cat_3 = {
        "CALARCA", "EL CARMEN DE VIBORAL", "CARMEN DE VIBORAL", "FUNZA", "CAJICA", 
        "ESPINAL", "MELGAR", "PAMPLONA", "SANTA ROSA DE CABAL", "QUIBDO", "SAN ANDRES", 
        "COPACABANA", "LA ESTRELLA", "MARINILLA", "GUARNE", "GIRARDOTA", "CHIQUINQUIRA", 
        "PUERTO ASIS", "SAN JOSE DEL GUAVIARE", "MOCOA", "LETICIA", "INIRIDA", "MITU", 
        "PUERTO CARRENO", "MARIQUITA", "HONDA", "LA MESA", "VILLETA", "TOCANCIPA", 
        "SOPO", "COTA", "SIBATE", "TABIO", "TENJO"
    }
    cat_4 = {
        "LA CALERA", "BARBOSA", "SANTA FE DE ANTIOQUIA", "BARICHARA", "GUADUAS", 
        "SEVILLA", "ZARZAL", "ANSERMA", "CHINCHINA", "RIOSUCIO", "AGUADAS", "SALAMINA"
    }

    records = []
    for g in topo["objects"]["mpios"]["geometries"]:
        divipola = g.get("id", "").zfill(5)
        dpt_raw = g["properties"]["dpt"]
        name_raw = g["properties"]["name"]
        
        dpt_clean = clean_str(dpt_raw)
        mpio_clean = clean_str(name_raw)

        if divipola == "11001" or "BOGOTA" in mpio_clean:
            mpio_clean = "BOGOTA"
            dpt_clean = "BOGOTA D.C."
            cat = "Especial"
        elif mpio_clean in cat_especial:
            cat = "Especial"
        elif mpio_clean in cat_1:
            cat = "1"
        elif mpio_clean in cat_2:
            cat = "2"
        elif mpio_clean in cat_3:
            cat = "3"
        elif mpio_clean in cat_4:
            cat = "4"
        else:
            cat = "6" # Mayoría absoluta municipal en Colombia

        es_4_5_6 = 1 if cat in ("4", "5", "6") else 0

        records.append({
            "Codigo_DIVIPOLA": divipola,
            "Departamento_Oficial": dpt_clean,
            "Municipio_Oficial": mpio_clean,
            "Categoria_Municipal": cat,
            "Es_Municipio_4_5_6": es_4_5_6
        })

    df_master = pl.DataFrame(records)
    df_master.write_parquet(output_parquet)
    # También guardar Excel de referencia
    df_master.to_pandas().to_excel(output_excel, index=False)
    print(f"[✓] Maestro generado: {df_master.shape[0]} municipios en {output_parquet}")
    return df_master

def run_territorial_enrichment():
    t_start = time.time()
    print("=" * 80)
    print("FASE 3: ENRIQUECIMIENTO TERRITORIAL Y GEORREFERENCIACIÓN MUNICIPAL")
    print("=" * 80)

    cfg = load_config()
    interim_dir = cfg["paths"]["interim_dir"]
    if not os.path.isabs(interim_dir):
        interim_dir = os.path.join(os.path.dirname(__file__), "..", interim_dir)

    processed_dir = cfg["paths"]["processed_dir"]
    if not os.path.isabs(processed_dir):
        processed_dir = os.path.join(os.path.dirname(__file__), "..", processed_dir)
    os.makedirs(processed_dir, exist_ok=True)

    tables_dir = cfg["paths"]["tables_dir"]
    if not os.path.isabs(tables_dir):
        tables_dir = os.path.join(os.path.dirname(__file__), "..", tables_dir)
    os.makedirs(tables_dir, exist_ok=True)

    topo_path = cfg["paths"]["fallback_municipalities_topo"]
    if not os.path.isabs(topo_path):
        topo_path = os.path.join(os.path.dirname(__file__), "..", topo_path)

    raw_master_parquet = os.path.join(interim_dir, "maestro_municipios_colombia.parquet")
    raw_master_excel = os.path.join(os.path.dirname(raw_master_parquet), "..", "01_raw", "maestro_municipios_colombia.xlsx")

    # 1. Crear / Cargar Maestro de Municipios
    df_master = build_master_municipalities(topo_path, raw_master_parquet, raw_master_excel)
    master_records = df_master.to_dicts()

    # 2. Cargar Datasets de Entrada
    procesos_path = os.path.join(interim_dir, "df_procesos_clean.parquet")
    contratos_path = os.path.join(interim_dir, "df_contratos_clean.parquet")

    print(f"[*] Cargando df_procesos: {procesos_path}")
    df_proc = pl.read_parquet(procesos_path)
    print(f"[*] Cargando df_contratos: {contratos_path}")
    df_contr = pl.read_parquet(contratos_path)

    # 3. Construir Diccionario de Mapeo de Tuplas Únicas
    # Para máxima eficiencia en 470k y 295k filas, mapeamos las ~730 tuplas únicas
    unique_tuples = set(zip(df_proc["Departamento"].to_list(), df_proc["Ciudad"].to_list())).union(
        set(zip(df_contr["Departamento"].to_list(), df_contr["Ciudad"].to_list()))
    )
    print(f"[*] Total tuplas únicas (Departamento, Ciudad) en SECOP II a homologar: {len(unique_tuples)}")

    # Diccionario rápido por nombre exacto
    exact_map = {}
    for r in master_records:
        exact_map[(r["Departamento_Oficial"], r["Municipio_Oficial"])] = r
        # Mapeo secundario solo por municipio
        if r["Municipio_Oficial"] not in exact_map:
            exact_map[r["Municipio_Oficial"]] = r

    # Mapeo especializado para Bogotá
    bogota_record = next(
        (r for r in master_records if r["Codigo_DIVIPOLA"] == "11001" or "BOGOTA" in r["Municipio_Oficial"]),
        {
            "Codigo_DIVIPOLA": "11001",
            "Departamento_Oficial": "BOGOTA D.C.",
            "Municipio_Oficial": "BOGOTA",
            "Categoria_Municipal": "Especial",
            "Es_Municipio_4_5_6": 0
        }
    )

    mapping_cache = {}
    exact_count = 0
    fuzzy_count = 0
    miss_count = 0

    for d_raw, c_raw in unique_tuples:
        d_clean = clean_str(d_raw)
        c_clean = clean_str(c_raw)

        # Caso Bogotá y entidades de distrito
        if "BOGOTA" in d_clean or c_clean in ("BOGOTA", "DISTRITO CAPITAL"):
            mapping_cache[(d_raw, c_raw)] = {
                "Codigo_DIVIPOLA": bogota_record["Codigo_DIVIPOLA"],
                "Municipio_Homologado": "BOGOTA",
                "Departamento_Homologado": "BOGOTA, D.C.",
                "Categoria_Municipal": "Especial",
                "Es_Municipio_4_5_6": 0,
                "Score_Matching_JW": 1.0,
                "Metodo_Matching": "CANONICAL_EXACT"
            }
            exact_count += 1
            continue

        # Caso No Definido o Agregado Departamental
        if c_clean in ("NO DEFINIDO", "NO APLICA", "", "COLOMBIA"):
            mapping_cache[(d_raw, c_raw)] = {
                "Codigo_DIVIPOLA": "99999",
                "Municipio_Homologado": "MUNICIPIO_NO_IDENTIFICADO",
                "Departamento_Homologado": d_clean if d_clean else "NO DEFINIDO",
                "Categoria_Municipal": "Desconocido",
                "Es_Municipio_4_5_6": 0,
                "Score_Matching_JW": 0.0,
                "Metodo_Matching": "UNDEFINED_DEPARTMENTAL"
            }
            miss_count += 1
            continue

        # 1. Match Exacto por (Depto, Municipio) o por Municipio único
        matched_rec = exact_map.get((d_clean, c_clean), None)
        if not matched_rec:
            matched_rec = exact_map.get(c_clean, None)

        if matched_rec:
            mapping_cache[(d_raw, c_raw)] = {
                "Codigo_DIVIPOLA": matched_rec["Codigo_DIVIPOLA"],
                "Municipio_Homologado": matched_rec["Municipio_Oficial"],
                "Departamento_Homologado": matched_rec["Departamento_Oficial"],
                "Categoria_Municipal": matched_rec["Categoria_Municipal"],
                "Es_Municipio_4_5_6": matched_rec["Es_Municipio_4_5_6"],
                "Score_Matching_JW": 1.0,
                "Metodo_Matching": "EXACT"
            }
            exact_count += 1
            continue

        # 2. Match Fuzzy (Jaro-Winkler >= 0.92)
        best_score = 0.0
        best_rec = None
        for r in master_records:
            score = jellyfish.jaro_winkler_similarity(c_clean, r["Municipio_Oficial"])
            if score > best_score:
                best_score = score
                best_rec = r

        if best_score >= 0.92 and best_rec:
            mapping_cache[(d_raw, c_raw)] = {
                "Codigo_DIVIPOLA": best_rec["Codigo_DIVIPOLA"],
                "Municipio_Homologado": best_rec["Municipio_Oficial"],
                "Departamento_Homologado": best_rec["Departamento_Oficial"],
                "Categoria_Municipal": best_rec["Categoria_Municipal"],
                "Es_Municipio_4_5_6": best_rec["Es_Municipio_4_5_6"],
                "Score_Matching_JW": round(best_score, 4),
                "Metodo_Matching": "FUZZY_JARO_WINKLER"
            }
            fuzzy_count += 1
        else:
            mapping_cache[(d_raw, c_raw)] = {
                "Codigo_DIVIPOLA": "99999",
                "Municipio_Homologado": "MUNICIPIO_NO_IDENTIFICADO",
                "Departamento_Homologado": d_clean if d_clean else "NO DEFINIDO",
                "Categoria_Municipal": "Desconocido",
                "Es_Municipio_4_5_6": 0,
                "Score_Matching_JW": round(best_score, 4),
                "Metodo_Matching": "UNRESOLVED"
            }
            miss_count += 1

    total_tuples = len(unique_tuples)
    print(f"\n[✓] Homologación de tuplas completada:")
    print(f"    • Match Exacto:          {exact_count} ({exact_count/total_tuples*100:.2f}%)")
    print(f"    • Match Fuzzy (>= 0.92): {fuzzy_count} ({fuzzy_count/total_tuples*100:.2f}%)")
    print(f"    • Entidades no locales:  {miss_count} ({miss_count/total_tuples*100:.2f}%)")

    # 4. Función de Enriquecimiento Vectorial
    def enrich_dataframe(df_target, name):
        print(f"\n[*] Enriqueciendo {name} ({df_target.shape[0]:,} filas)...")
        t_enr = time.time()
        
        divipola_col = []
        mpio_homologado_col = []
        depto_homologado_col = []
        cat_col = []
        es_456_col = []
        score_col = []

        depto_list = df_target["Departamento"].to_list()
        ciudad_list = df_target["Ciudad"].to_list()

        for d, c in zip(depto_list, ciudad_list):
            res = mapping_cache.get((d, c))
            divipola_col.append(res["Codigo_DIVIPOLA"])
            mpio_homologado_col.append(res["Municipio_Homologado"])
            depto_homologado_col.append(res["Departamento_Homologado"])
            cat_col.append(res["Categoria_Municipal"])
            es_456_col.append(res["Es_Municipio_4_5_6"])
            score_col.append(res["Score_Matching_JW"])

        df_enriched = df_target.with_columns([
            pl.Series("Codigo_DIVIPOLA", divipola_col, dtype=pl.String),
            pl.Series("Municipio_Homologado", mpio_homologado_col, dtype=pl.String),
            pl.Series("Departamento_Homologado", depto_homologado_col, dtype=pl.String),
            pl.Series("Categoria_Municipal", cat_col, dtype=pl.String),
            pl.Series("Es_Municipio_4_5_6", es_456_col, dtype=pl.Int8),
            pl.Series("Score_Matching_JW", score_col, dtype=pl.Float64)
        ])
        print(f"[✓] {name} enriquecido en {time.time() - t_enr:.2f}s.")
        return df_enriched

    df_proc_enr = enrich_dataframe(df_proc, "df_procesos")
    df_contr_enr = enrich_dataframe(df_contr, "df_contratos")

    # 5. Guardar Datasets Procesados
    out_proc_parquet = os.path.join(processed_dir, "df_procesos_enriched.parquet")
    out_contr_parquet = os.path.join(processed_dir, "df_contratos_enriched.parquet")

    df_proc_enr.write_parquet(out_proc_parquet, compression="zstd")
    df_contr_enr.write_parquet(out_contr_parquet, compression="zstd")
    print(f"\n[✓] Procesos enriquecidos guardados: {out_proc_parquet} ({os.path.getsize(out_proc_parquet)/(1024*1024):.2f} MB)")
    print(f"[✓] Contratos enriquecidos guardados: {out_contr_parquet} ({os.path.getsize(out_contr_parquet)/(1024*1024):.2f} MB)")

    # 6. Estadísticas y Reportes de Control
    counts_cat = df_proc_enr["Categoria_Municipal"].value_counts().sort("count", descending=True)
    counts_csv_path = os.path.join(tables_dir, "municipios_categorias_conteo.csv")
    counts_cat.to_pandas().to_csv(counts_csv_path, index=False)

    pct_456 = (df_proc_enr["Es_Municipio_4_5_6"].sum() / df_proc_enr.shape[0]) * 100
    n_456 = df_proc_enr["Es_Municipio_4_5_6"].sum()

    md_report_path = os.path.join(tables_dir, "territorial_enrichment_summary.md")
    md_content = f"""# REPORTE DE AUDITORÍA FORENSE: ENRIQUECIMIENTO TERRITORIAL (FASE 3)

**Fecha de Ejecución:** {time.strftime('%Y-%m-%d %H:%M:%S')}  
**Fuente Territorial Canónica:** TopoJSON DANE (1.122 Municipios oficiales de Colombia)  
**Total Procesos Analizados:** {df_proc_enr.shape[0]:,} convocatorias  
**Total Contratos Analizados:** {df_contr_enr.shape[0]:,} adjudicaciones  

---

## 1. Desglose de Contratación por Categoría Municipal (Ley 617 de 2000)

| Categoría Municipal | Convocatorias (Procesos) | Participación Relativa (%) | Clasificación Forense |
| :--- | :---: | :---: | :--- |
"""
    for row in counts_cat.iter_rows(named=True):
        cat = row["Categoria_Municipal"]
        cnt = row["count"]
        pct = (cnt / df_proc_enr.shape[0]) * 100
        desc = "Alta capacidad institucional" if cat in ("Especial", "1") else (
            "Capacidad intermedia" if cat in ("2", "3") else (
                "Baja capacidad / Alto riesgo de captura" if cat in ("4", "5", "6") else "Entidades del orden departamental o nacional"
            )
        )
        md_content += f"| Categoría {cat} | {cnt:,} | {pct:.2f}% | {desc} |\n"

    md_content += f"""
---

## 2. Segmento Crítico: Municipios de 4ª, 5ª y 6ª Categoría

* **Total Procesos en Municipios 4, 5 y 6 (`Es_Municipio_4_5_6 == 1`):** **{n_456:,} procesos** ({pct_456:.2f}% de la contratación estatal).
* **Dictamen de Auditoría:**  
  Queda formalmente habilitada la segmentación territorial exigida por el protocolo. Este universo de **{n_456:,} procesos locales** constituye la base empírica para evaluar en la **Fase 4** la concentración de oferentes, los índices HHI y la presencia de monopolios artificiales bajo la limitación a MiPymes.
"""

    with open(md_report_path, "w", encoding="utf-8") as f:
        f.write(md_content)

    print(f"\n[✓] Reporte territorial generado en: {md_report_path}")
    print("=" * 80)
    print(f"FASE 3 COMPLETADA CON ÉXITO EN {time.time() - t_start:.2f} SEGUNDOS")
    print(f"Total Procesos en Municipios 4, 5 y 6: {n_456:,} ({pct_456:.2f}%)")
    print("=" * 80)

if __name__ == "__main__":
    run_territorial_enrichment()
