"use client";
import React from 'react';
import {
  Database,
  FileText,
  ShieldCheck,
  ChevronDown,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { AUDITORIA_SECOP_DATA } from '../../../../data/laboratorios/auditoriaSecopData';
import BalanzaIncentivos from './BalanzaIncentivos';
import GraficoConcurrenciaDesplome from './GraficoConcurrenciaDesplome';
import CascadaAhorroFiscal from './CascadaAhorroFiscal';
import DistribucionContratistasOutliers from './DistribucionContratistasOutliers';
import ScatterPlotIMIL from './ScatterPlotIMIL';
import DesgloseModalESAL from './DesgloseModalESAL';

const ACTOS_COMPONENTS = {
  "acto-1": BalanzaIncentivos,
  "acto-2": GraficoConcurrenciaDesplome,
  "acto-3": CascadaAhorroFiscal,
  "acto-4": DistribucionContratistasOutliers,
  "acto-5": ScatterPlotIMIL,
  "acto-6": DesgloseModalESAL,
};

/**
 * Diccionario explícito de etiquetas en español correcto para las Fichas Técnicas
 * (Evita el renderizado crudo de claves camelCase).
 */
const FICHA_TECNICA_LABELS = {
  marcoNormativo: "Marco normativo",
  oficioMincit: "Oficio MINCIT",
  universoBase: "Universo base",
  muestraEfectiva: "Muestra efectiva",
  pruebaParametrica: "Prueba paramétrica",
  pruebaNoParametrica: "Prueba no paramétrica",
  modeloEconometrico: "Modelo econométrico",
  ratioPresupuestal: "Ratio presupuestal (RAP)",
  banderaAdjudicacionTope: "Criterio de adjudicación al tope",
  universoEvaluado: "Universo evaluado",
  hallazgoFiscal: "Hallazgo fiscal",
  poblacionEvaluada: "Población evaluada",
  algoritmoMAD: "Algoritmo MAD",
  umbralAnomalia: "Umbral de anomalía",
  divergenciaTukey: "Divergencia de Tukey",
  formulaIMIL: "Fórmula IMIL",
  cuadranteCritico: "Cuadrante crítico",
  casosEvaluados: "Casos evaluados",
  evidenciaEstadistica: "Evidencia estadística",
  universoESAL: "Universo ESAL",
  desgloseModalESAL: "Desglose modal ESAL",
  contingenciaChiCuadrado: "Contingencia Chi-cuadrado",
  violacionLegal: "Inconsistencia normativa",
};

export default function StoryController() {
  const { header, actos } = AUDITORIA_SECOP_DATA;

  return (
    <article className="w-full max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-stone-900">
      
      {/* =========================================================================
          1. MASTHEAD EDITORIAL
          ========================================================================= */}
      <header className="mb-16 pb-12 border-b border-stone-300">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-300 text-stone-700 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
          <Database className="w-3.5 h-3.5 text-stone-600" />
          {header.badge}
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-[1.08] mb-6">
          {header.title}
        </h1>

        <p className="text-lg sm:text-2xl text-stone-600 font-serif leading-relaxed mb-8">
          {header.subtitle}
        </p>

        {/* Metadatos de la Investigación (Sin badge de semilla aleatoria en el Hero) */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-t border-b border-stone-200 text-xs text-stone-600 font-mono">
          <div className="flex flex-wrap items-center gap-4 text-stone-500">
            <span>Período: <strong>{header.meta.periodo}</strong></span>
            <span>Universo: <strong>{header.meta.universo}</strong></span>
            <span>Adjudicaciones: <strong>{header.meta.contratos}</strong></span>
          </div>
        </div>

        {/* 4 KPIs de Alto Impacto Ciudadano (Formato numérico español unificado) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 block">Convocatorias</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">482.348</div>
            <p className="text-xs text-stone-500 mt-1">Procesos deduplicados en SECOP II</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-700 font-bold block">Sin Rebaja</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-700 mt-1">139.183</div>
            <p className="text-xs text-stone-500 mt-1">50,07% al 100% del tope oficial</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-800 font-bold block">Riesgo Municipal</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-800 mt-1">OR = 2,33</div>
            <p className="text-xs text-stone-500 mt-1">Momios de único oferente en cat. 4ª, 5ª y 6ª</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-800 font-bold block">Desviación a ESAL</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mt-1">$90.034 M</div>
            <p className="text-xs text-stone-500 mt-1">Adjudicados a 401 ESAL en reserva MiPyme</p>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2. NARRATIVA CONTINUA (LONGFORM): CADA SECCIÓN CON SU HISTORIA Y SU GRÁFICA
          ========================================================================= */}
      <div className="space-y-20 sm:space-y-28">
        {actos.map((acto, index) => {
          const VisualComponent = ACTOS_COMPONENTS[acto.id];

          return (
            <section
              key={acto.id}
              id={acto.id}
              className="scroll-mt-12 space-y-8"
            >
              {/* Encabezado Único y Fluido */}
              <div className="space-y-3 pb-3 border-b border-stone-200">
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-stone-900 leading-tight">
                  {acto.titulo}
                </h2>

                <p className="text-base sm:text-xl font-serif italic text-stone-700 leading-relaxed pl-4 border-l-2 border-stone-400">
                  {acto.bajada}
                </p>
              </div>

              {/* Narrativa en Prosa Continua */}
              <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed font-sans">
                {acto.narrativa.map((bloque, bIdx) => {
                  if (bloque.tipo === 'destacado') {
                    return (
                      <div key={bIdx} className="p-5 my-4 bg-amber-50/80 rounded-2xl border border-amber-200 font-medium text-stone-900 leading-relaxed">
                        {bloque.texto}
                      </div>
                    );
                  }
                  if (bloque.tipo === 'bullet') {
                    return (
                      <div key={bIdx} className="pl-4 my-2 border-l-2 border-stone-300">
                        <strong className="text-stone-900 font-serif block text-lg">{bloque.titulo}</strong>
                        <p className="text-stone-700 mt-1">{bloque.texto}</p>
                      </div>
                    );
                  }
                  if (bloque.tipo === 'acordeon') {
                    return (
                      <details
                        key={bIdx}
                        className="group my-4 bg-amber-50/60 rounded-2xl border border-amber-200/90 text-sm sm:text-base text-stone-800 overflow-hidden"
                      >
                        <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none font-serif font-bold text-stone-900 select-none hover:bg-amber-100/50 transition-colors">
                          <span className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                            <span>{bloque.titulo}</span>
                          </span>
                          <ChevronDown className="w-4 h-4 text-amber-800 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                        </summary>
                        <div className="px-5 pb-5 pt-1 text-sm text-stone-700 leading-relaxed border-t border-amber-200/60">
                          {bloque.texto}
                        </div>
                      </details>
                    );
                  }
                  return (
                    <p key={bIdx}>
                      {bloque.texto}
                    </p>
                  );
                })}
              </div>

              {/* Recurso Gráfico Visual a Pantalla Completa (In-Line) */}
              <div className="w-full my-8">
                {VisualComponent && <VisualComponent />}
              </div>

              {/* Ficha Técnica Colapsable con Diccionario de Etiquetas en Español */}
              {acto.fichaTecnica && (
                <details className="group bg-stone-100/75 rounded-2xl border border-stone-200 text-xs sm:text-sm text-stone-700 overflow-hidden">
                  <summary className="flex items-center justify-between gap-2 px-6 py-4 cursor-pointer list-none text-xs font-mono uppercase tracking-wider text-stone-700 font-bold select-none hover:bg-stone-200/50 transition-colors">
                    <span className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-stone-500" />
                      <span>Ficha Técnica y Respaldo Estadístico</span>
                    </span>
                    <ChevronDown className="w-4 h-4 text-stone-500 transition-transform duration-200 group-open:rotate-180" />
                  </summary>

                  <div className="px-6 pb-6 pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(acto.fichaTecnica).map(([k, v]) => (
                      <div key={k}>
                        <span className="font-mono text-[11px] uppercase font-bold text-stone-500 block mb-0.5">
                          {FICHA_TECNICA_LABELS[k] || k}:
                        </span>
                        <span className="text-stone-800 leading-snug font-mono text-xs">{v}</span>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              {/* Salvaguarda Jurídica Colapsable (Debajo de la Ficha Técnica de cierre) */}
              {acto.id === "acto-6" && (
                <details className="group mt-4 bg-stone-100/90 rounded-2xl border border-stone-300 text-xs sm:text-sm text-stone-700 overflow-hidden">
                  <summary className="flex items-center justify-between gap-2 px-5 py-3.5 cursor-pointer list-none text-xs font-mono uppercase tracking-wider text-stone-700 font-bold select-none hover:bg-stone-200/60 transition-colors">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-stone-600" />
                      <span>Salvaguarda de Alcance e Imparcialidad Técnica</span>
                    </span>
                    <ChevronDown className="w-4 h-4 text-stone-500 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 pt-2 border-t border-stone-200">
                    <p className="leading-relaxed">
                      Si bien la presente investigación no formula acusaciones directas ni imputa responsabilidad penal, fiscal o disciplinaria a ningún oferente o entidad pública en particular, los datos oficiales de SECOP II evidencian inconsistencias objetivas desde el plano estadístico y empírico respecto de las organizaciones referenciadas. La habilitación de figuras sin ánimo de lucro en convocatorias reservadas a sociedades mercantiles, sumada a la recurrencia atípica de adjudicaciones a único proponente, constituye un patrón fáctico observable que amerita la revisión técnica de las autoridades de control para salvaguardar la transparencia del régimen de contratación pública.
                    </p>
                  </div>
                </details>
              )}

              {/* Separador sutil solo entre actos intermedios */}
              {index < actos.length - 1 && (
                <div className="pt-12 flex items-center justify-center">
                  <div className="w-24 h-px bg-stone-300" />
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* =========================================================================
          3. CIERRE EDITORIAL: 3 AJUSTES URGENTES PARA SECOP II
          ========================================================================= */}
      <section className="mt-16 p-6 sm:p-8 bg-white rounded-2xl border border-stone-300 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-800 font-bold">
          <CheckCircle2 className="w-4 h-4 text-amber-700" />
          <span>Recomendaciones de Política Pública</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
          3 ajustes urgentes para SECOP II
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-stone-900 text-white font-mono text-xs font-bold">1</span>
            <h4 className="font-serif font-bold text-stone-900 text-base">
              Validación automática de naturaleza jurídica
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Integrar un bloqueo técnico en la plataforma que impida habilitar fundaciones y demás ESAL excluidas de la economía solidaria en convocatorias bajo reserva mercantil MiPyme.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-stone-900 text-white font-mono text-xs font-bold">2</span>
            <h4 className="font-serif font-bold text-stone-900 text-base">
              Alertas tempranas de índice IMIL
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Activar tableros preventivos en municipios de 4ª, 5ª y 6ª categoría cuando un mismo proveedor supere el umbral de cautividad institucional (IMIL ≥ 0,80) con alta recurrencia.
            </p>
          </div>

          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-stone-900 text-white font-mono text-xs font-bold">3</span>
            <h4 className="font-serif font-bold text-stone-900 text-base">
              Mayor control de concurrencia en Mínima Cuantía
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Reforzar la publicidad efectiva y la verificación de precios de referencia en Mínima Cuantía cuando se reiteren adjudicaciones a único proponente al 100% del tope oficial.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. SÍNTESIS METODOLÓGICA Y PROTOCOLO DE REPLICABILIDAD
          ========================================================================= */}
      <footer className="mt-10 pt-8 border-t border-stone-300 text-stone-700 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Protocolo de Replicabilidad e Inferencia de Datos</span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-stone-900">
          Investigación Exploratoria sobre Datos Abiertos de SECOP II
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Esta investigación procesó la totalidad de registros brutos de compras públicas en SECOP II (2021–2026). Todos los cálculos incorporan deduplicación estricta a nivel de proceso de contratación para corregir el sesgo de agregación por efecto de lotes múltiples (+24,72% de sobreestimación observada en estadísticas no deduplicadas).
        </p>

        {/* Flujo de Muestra (Cascada N) */}
        <div className="p-5 bg-white rounded-2xl border border-stone-200 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-stone-700">
            Flujo de Filtrado de la Muestra (Cascada N)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="font-mono font-bold text-stone-900 text-base">482.348</div>
              <div className="font-semibold text-stone-700 mt-0.5">Convocatorias brutas</div>
              <p className="text-stone-500 mt-1 leading-snug">Universo deduplicado a nivel de proceso licitatorio (SECOP II 2021–2026).</p>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="font-mono font-bold text-stone-900 text-base">310.126</div>
              <div className="font-semibold text-stone-700 mt-0.5">Con concurrencia observable</div>
              <p className="text-stone-500 mt-1 leading-snug">Procesos con al menos un proponente registrado (OferentesUnicos &gt; 0).</p>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="font-mono font-bold text-stone-900 text-base">290.590</div>
              <div className="font-semibold text-stone-700 mt-0.5">Contratos efectivos</div>
              <p className="text-stone-500 mt-1 leading-snug">Adjudicaciones en firme distribuidas entre 49.434 NIT únicos.</p>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <div className="font-mono font-bold text-stone-900 text-base">277.940</div>
              <div className="font-semibold text-stone-700 mt-0.5">Presupuesto base válido (RAP)</div>
              <p className="text-stone-500 mt-1 leading-snug">Excluye 12.650 contratos con precio base en $0 o valores atípicos extremos.</p>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Las pruebas estadísticas de significancia reportadas en la investigación (Welch t-test con p = 6,11 × 10⁻¹¹, Mann-Whitney U con p = 3,77 × 10⁻³³, prueba Chi-cuadrado en Mínima Cuantía con χ² = 19,50 y p = 1,005 × 10⁻⁵, y el Modelo Logit Multivariado con p &lt; 10⁻³⁰⁰) son procedimientos analíticos determinísticos, completamente reproducibles sobre la base deduplicada.
        </p>

        <div className="pt-6 border-t border-stone-200 text-xs font-mono text-stone-500 flex flex-wrap justify-between items-center gap-4">
          <span>Laboratorio de Contratación Pública y Territorio • CIP</span>
          <span>Bogotá D.C., Colombia • 2026</span>
        </div>
      </footer>

    </article>
  );
}
