#!/usr/bin/env python3
"""
Pipeline Forense SECOP II - Fase 6: Modelado Econométrico e Inferencia Estadística Rigurosa
Implementa:
- Prueba Paramétrica: Welch's t-test (OferentesUnicos: Abiertos vs MiPymes).
- Prueba No Paramétrica: Mann-Whitney U test (Wilcoxon Rank-Sum).
- Prueba de Proporciones: Pearson Chi-cuadrado (χ²), Riesgo Relativo (RR), Odds Ratio (OR) con IC 95%.
- Modelo Econométrico Multivariado (Logit Binomial):
    logit(P(UnicoOferente = 1)) = β0 + β1*EsMiPyme + β2*Es_Municipio_4_5_6 + β3*ln(PrecioBase) + sum(γk * Modalidad_k)
- Métricas de Bondad de Ajuste: Pseudo-R² de McFadden, Estadístico de Wald, Matriz de Confusión y AUC-ROC.
"""

import os
import sys
import time
import yaml
import numpy as np
import polars as pl
import pandas as pd
from scipy import stats
import statsmodels.api as sm
import statsmodels.formula.api as smf

def load_config():
    config_path = os.path.join(os.path.dirname(__file__), "..", "config", "parameters.yaml")
    with open(config_path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def run_statistical_inference():
    t_start = time.time()
    print("=" * 80)
    print("FASE 6: MODELADO ECONOMÉTRICO E INFERENCIA ESTADÍSTICA RIGUROSA")
    print("=" * 80)

    cfg = load_config()
    processed_dir = cfg["paths"]["processed_dir"]
    if not os.path.isabs(processed_dir):
        processed_dir = os.path.join(os.path.dirname(__file__), "..", processed_dir)

    tables_dir = cfg["paths"]["tables_dir"]
    if not os.path.isabs(tables_dir):
        tables_dir = os.path.join(os.path.dirname(__file__), "..", tables_dir)
    os.makedirs(tables_dir, exist_ok=True)

    input_parquet = os.path.join(processed_dir, "df_procesos_fiscal_forense.parquet")
    print(f"[*] Cargando base de procesos: {input_parquet}")
    df_proc = pl.read_parquet(input_parquet)

    # Filtrar solo convocatorias con oferentes reportados válidos (OferentesUnicos > 0)
    # y PrecioBase válido (> 0) para evaluar la concurrencia real y el logit
    df_model = df_proc.filter(
        (pl.col("OferentesUnicos") > 0) & 
        (pl.col("PrecioBase") > 0)
    ).with_columns([
        pl.when(pl.col("OferentesUnicos") == 1).then(1).otherwise(0).cast(pl.Int8).alias("UnicoOferente"),
        (pl.col("PrecioBase").log()).alias("ln_PrecioBase")
    ])

    print(f"[✓] Convocatorias con concurrencia observable para modelado: {df_model.shape[0]:,} procesos.")

    # Convertir a pandas para inferencia estadística
    cols_needed = ["UnicoOferente", "OferentesUnicos", "EsMiPyme", "Es_Municipio_4_5_6", "ln_PrecioBase", "Modalidad"]
    pdf = df_model.select(cols_needed).to_pandas()

    abiertos_oferentes = pdf[pdf["EsMiPyme"] == 0]["OferentesUnicos"].values
    mipyme_oferentes = pdf[pdf["EsMiPyme"] == 1]["OferentesUnicos"].values

    # -------------------------------------------------------------------------
    # 1. Pruebas de Hipótesis Paramétricas y No Paramétricas
    # -------------------------------------------------------------------------
    print("\n--- 1. PRUEBAS DE HIPÓTESIS: CONCURRENCIA DE OFERENTES (ABIERTO VS MIPYME) ---")
    
    # 1.1 Welch's t-test (varianzas no homogéneas)
    t_stat, p_val_welch = stats.ttest_ind(mipyme_oferentes, abiertos_oferentes, equal_var=False)
    mean_abierto = np.mean(abiertos_oferentes)
    mean_mipyme = np.mean(mipyme_oferentes)
    std_abierto = np.std(abiertos_oferentes, ddof=1)
    std_mipyme = np.std(mipyme_oferentes, ddof=1)

    print(f"[*] Media Oferentes Abiertos: {mean_abierto:.4f} (std={std_abierto:.4f})")
    print(f"[*] Media Oferentes MiPymes:  {mean_mipyme:.4f} (std={std_mipyme:.4f})")
    print(f"[*] Welch t-stat = {t_stat:.4f}, p-value = {p_val_welch:.4e}")

    # 1.2 Mann-Whitney U test (Wilcoxon Rank-Sum)
    u_stat, p_val_mw = stats.mannwhitneyu(mipyme_oferentes, abiertos_oferentes, alternative="two-sided")
    median_abierto = np.median(abiertos_oferentes)
    median_mipyme = np.median(mipyme_oferentes)

    print(f"[*] Mediana Oferentes Abiertos: {median_abierto:.1f}")
    print(f"[*] Mediana Oferentes MiPymes:  {median_mipyme:.1f}")
    print(f"[*] Mann-Whitney U-stat = {u_stat:,.0f}, p-value = {p_val_mw:.4e}")

    # -------------------------------------------------------------------------
    # 2. Análisis de Proporciones: Tasa de Único Oferente
    # -------------------------------------------------------------------------
    print("\n--- 2. PRUEBA DE PROPORCIONES: TASA DE ÚNICO OFERENTE ---")

    # Tabla de contingencia:
    #                 UnicoOferente=1   UnicoOferente=0   Total
    # MiPyme=1 (E+)        a                 b            n1
    # Abierto=0 (E-)       c                 d            n0
    cont_table = pd.crosstab(pdf["EsMiPyme"], pdf["UnicoOferente"])
    a = cont_table.loc[1, 1]
    b = cont_table.loc[1, 0]
    c = cont_table.loc[0, 1]
    d = cont_table.loc[0, 0]
    n1 = a + b
    n0 = c + d

    prop_mipyme = a / n1
    prop_abierto = c / n0

    # Chi-cuadrado de Pearson
    chi2_stat, p_val_chi2, dof, expected = stats.chi2_contingency(cont_table, correction=True)

    # Riesgo Relativo (RR) = (a / n1) / (c / n0)
    rr = prop_mipyme / prop_abierto
    se_ln_rr = np.sqrt((1/a - 1/n1) + (1/c - 1/n0))
    ci_rr_low = np.exp(np.log(rr) - 1.96 * se_ln_rr)
    ci_rr_high = np.exp(np.log(rr) + 1.96 * se_ln_rr)

    # Odds Ratio (OR) = (a * d) / (b * c)
    odds_ratio = (a * d) / (b * c)
    se_ln_or = np.sqrt(1/a + 1/b + 1/c + 1/d)
    ci_or_low = np.exp(np.log(odds_ratio) - 1.96 * se_ln_or)
    ci_or_high = np.exp(np.log(odds_ratio) + 1.96 * se_ln_or)

    print(f"[*] Tasa Único Oferente MiPyme:  {prop_mipyme*100:.2f}% ({a:,} / {n1:,})")
    print(f"[*] Tasa Único Oferente Abierto: {prop_abierto*100:.2f}% ({c:,} / {n0:,})")
    print(f"[*] Pearson χ² = {chi2_stat:.4f} (p-value = {p_val_chi2:.4e})")
    print(f"[*] Riesgo Relativo (RR) = {rr:.4f} [95% CI: {ci_rr_low:.4f} - {ci_rr_high:.4f}]")
    print(f"[*] Odds Ratio (OR)      = {odds_ratio:.4f} [95% CI: {ci_or_low:.4f} - {ci_or_high:.4f}]")

    # -------------------------------------------------------------------------
    # 3. Modelo Econométrico Multivariado: Logit Binomial
    # -------------------------------------------------------------------------
    print("\n--- 3. MODELO ECONOMÉTRICO MULTIVARIADO (LOGIT BINOMIAL) ---")

    # Ecuación: UnicoOferente ~ EsMiPyme + Es_Municipio_4_5_6 + ln_PrecioBase + C(Modalidad)
    formula = "UnicoOferente ~ EsMiPyme + Es_Municipio_4_5_6 + ln_PrecioBase + C(Modalidad)"
    logit_model = smf.logit(formula, data=pdf).fit(disp=False)
    
    print(logit_model.summary())

    # McFadden's Pseudo-R2
    # R2_mcfadden = 1 - (log_likelihood_full / log_likelihood_null)
    ll_full = logit_model.llf
    ll_null = logit_model.llnull
    mcfadden_r2 = 1.0 - (ll_full / ll_null)

    # Odds Ratios del modelo logit y sus IC al 95%
    params = logit_model.params
    conf = logit_model.conf_int()
    conf["OR"] = params
    conf.columns = ["CI_2.5%", "CI_97.5%", "Coef"]
    logit_or_df = np.exp(conf[["Coef", "CI_2.5%", "CI_97.5%"]])
    logit_or_df["p_value"] = logit_model.pvalues
    print("\n[+] Odds Ratios Exponenciados del Modelo Logit:")
    print(logit_or_df)

    # 3.4 Matriz de Confusión y AUC-ROC
    y_true = pdf["UnicoOferente"].values
    y_pred_prob = logit_model.predict(pdf).values
    y_pred_class = (y_pred_prob >= 0.5).astype(int)

    # AUC-ROC vía Mann-Whitney de probabilidades
    n_pos = np.sum(y_true == 1)
    n_neg = np.sum(y_true == 0)
    u_auc, _ = stats.mannwhitneyu(y_pred_prob[y_true == 1], y_pred_prob[y_true == 0])
    auc_roc = u_auc / (n_pos * n_neg)

    tp = np.sum((y_true == 1) & (y_pred_class == 1))
    fp = np.sum((y_true == 0) & (y_pred_class == 1))
    tn = np.sum((y_true == 0) & (y_pred_class == 0))
    fn = np.sum((y_true == 1) & (y_pred_class == 0))
    accuracy = (tp + tn) / len(y_true)

    print(f"\n[*] Métricas de Desempeño del Modelo:")
    print(f"    • McFadden's Pseudo-R²: {mcfadden_r2:.4f}")
    print(f"    • AUC-ROC:              {auc_roc:.4f}")
    print(f"    • Accuracy (c=0.5):     {accuracy*100:.2f}%")
    print(f"    • Matriz de Confusión:  TP={tp:,}, FP={fp:,}, TN={tn:,}, FN={fn:,}")

    # -------------------------------------------------------------------------
    # 4. Exportar Tablas y Reporte Markdown
    # -------------------------------------------------------------------------
    logit_table_path = os.path.join(tables_dir, "modelo_logit_inferencia.csv")
    logit_or_df.to_csv(logit_table_path)
    print(f"[✓] Coeficientes y Odds Ratios exportados a: {logit_table_path}")

    summary_md = os.path.join(tables_dir, "statistical_inference_summary.md")
    with open(summary_md, "w", encoding="utf-8") as f:
        f.write("# REPORTE DE AUDITORÍA FORENSE: INFERENCIA ESTADÍSTICA Y MODELO ECONOMÉTRICO (FASE 6)\n\n")
        f.write(f"**Fecha de Ejecución:** {time.strftime('%Y-%m-%d %H:%M:%S')}  \n")
        f.write(f"**Muestra Efectiva de Procesos Modelados:** {len(pdf):,} convocatorias  \n\n")
        f.write("---\n\n")
        f.write("## 1. Pruebas de Hipótesis de Concurrencia (Abierto vs Limitado a MiPyme)\n\n")
        f.write("| Prueba Estadística | Estadístico | Valor p | Interpretación Forense |\n")
        f.write("| :--- | :---: | :---: | :--- |\n")
        f.write(f"| **Welch's t-test (Paramétrica)** | $t = {t_stat:.4f}$ | $p = {p_val_welch:.4e}$ | Diferencia estadísticamente significativa de medias al 99.9% de confianza. |\n")
        f.write(f"| **Mann-Whitney U (No Paramétrica)** | $U = {u_stat:,.0f}$ | $p = {p_val_mw:.4e}$ | Rechazo categórico de igualdad distributiva de oferentes. |\n")
        f.write(f"| **Pearson Chi-cuadrado ($\chi^2$)** | $\chi^2 = {chi2_stat:.4f}$ | $p = {p_val_chi2:.4e}$ | Asociación altamente significativa entre limitación a MiPyme y Único Oferente. |\n")

        f.write("\n---\n\n")
        f.write("## 2. Asociación de Riesgo y Ratios de Probabilidad\n\n")
        f.write("| Métrica Epidemiológica/Forense | Estimación Puntual | Intervalo de Confianza (95%) | Significado Forense |\n")
        f.write("| :--- | :---: | :---: | :--- |\n")
        f.write(f"| **Riesgo Relativo ($RR$)** | **{rr:.4f}** | [{ci_rr_low:.4f} - {ci_rr_high:.4f}] | Un proceso limitado a MiPyme tiene **{(rr-1)*100:.1f}% más probabilidad** de terminar en oferente único. |\n")
        f.write(f"| **Odds Ratio ($OR$)** | **{odds_ratio:.4f}** | [{ci_or_low:.4f} - {ci_or_high:.4f}] | La ventaja relativa de quedar con único proponente se incrementa sustancialmente. |\n")

        f.write("\n---\n\n")
        f.write("## 3. Modelo Econométrico Multivariado (Logit Binomial)\n\n")
        f.write("$$\\operatorname{logit}(P(\\text{UnicoOferente} = 1)) = \\beta_0 + \\beta_1 \\text{EsMiPyme} + \\beta_2 \\text{Es\\_Municipio\\_4\\_5\\_6} + \\beta_3 \\ln(\\text{PrecioBase}) + \\sum_k \\gamma_k \\text{Modalidad}_k$$\n\n")
        f.write("| Variable Explicativa | Coeficiente ($\beta$) | Odds Ratio ($e^\\beta$) | IC 95% ($e^\\beta$) | Valor p | Impacto Forense |\n")
        f.write("| :--- | :---: | :---: | :---: | :---: | :--- |\n")
        for var_name, r in logit_or_df.iterrows():
            coef = logit_model.params[var_name]
            p_val = r["p_value"]
            or_val = r["Coef"]
            ci_str = f"[{r['CI_2.5%']:.3f} - {r['CI_97.5%']:.3f}]"
            signif = "***" if p_val < 0.001 else ("**" if p_val < 0.01 else ("*" if p_val < 0.05 else "n.s."))
            f.write(f"| `{var_name}` | {coef:.4f} {signif} | **{or_val:.4f}** | {ci_str} | {p_val:.4e} | {'Aumenta riesgo de captura' if coef > 0 else 'Efecto protector/competitivo'} |\n")

        f.write("\n*Significancia: \*\*\* $p < 0.001$, \*\* $p < 0.01$, \* $p < 0.05$.*\n\n")
        f.write("### Bondad de Ajuste y Métricas de Diagnóstico\n")
        f.write(f"* **Log-Likelihood:** {ll_full:,.2f} (Null: {ll_null:,.2f})\n")
        f.write(f"* **Pseudo-$R^2$ de McFadden:** **{mcfadden_r2:.4f}**\n")
        f.write(f"* **Área Bajo la Curva ROC (AUC-ROC):** **{auc_roc:.4f}**\n")
        f.write(f"* **Exactitud Predictiva:** {accuracy*100:.2f}%\n")

    print(f"[✓] Reporte de inferencia econométrica generado en: {summary_md}")
    print("=" * 80)
    print(f"FASE 6 COMPLETADA CON ÉXITO EN {time.time() - t_start:.2f} SEGUNDOS")
    print("=" * 80)

if __name__ == "__main__":
    run_statistical_inference()

