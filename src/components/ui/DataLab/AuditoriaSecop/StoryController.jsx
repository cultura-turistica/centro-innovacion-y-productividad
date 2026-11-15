"use client";
import React from 'react';
import { 
  Scale, 
  Users, 
  DollarSign, 
  BarChart3, 
  Target, 
  Layers, 
  Database, 
  FileText, 
  CheckCircle2,
  ShieldCheck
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

        {/* Metadatos de la Investigación */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-t border-b border-stone-200 text-xs text-stone-600 font-mono">
          <div className="flex items-center gap-4 text-stone-500">
            <span>Período: <strong>{header.meta.periodo}</strong></span>
            <span>Universo: <strong>{header.meta.universo}</strong></span>
            <span className="text-emerald-700 font-semibold">{header.meta.reproducibilidad}</span>
          </div>
        </div>

        {/* 4 KPIs de Alto Impacto Ciudadano */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 block">Convocatorias</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">482.348</div>
            <p className="text-xs text-stone-500 mt-1">Procesos evaluados en SECOP II</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-700 font-bold block">Sin Rebaja</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-700 mt-1">139.183</div>
            <p className="text-xs text-stone-500 mt-1">Contratos al 100% de presupuesto</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-800 font-bold block">Riesgo Municipal</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-800 mt-1">+133.4%</div>
            <p className="text-xs text-stone-500 mt-1">En municipios de 4ª, 5ª y 6ª categoría</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-800 font-bold block">Fuga a ESAL</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mt-1">$90.034M</div>
            <p className="text-xs text-stone-500 mt-1">Adjudicados a 401 fundaciones</p>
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
              {/* Encabezado Único y Fluido (Sin títulos redundantes que rompan la lectura) */}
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

              {/* Ficha Técnica (solo si existe) */}
              {acto.fichaTecnica && (
                <div className="p-6 bg-stone-100/70 rounded-2xl border border-stone-200 text-xs sm:text-sm text-stone-700 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 font-bold pb-2 border-b border-stone-200">
                    <FileText className="w-4 h-4 text-stone-500" />
                    <span>Ficha Técnica</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {Object.entries(acto.fichaTecnica).map(([k, v]) => (
                      <div key={k}>
                        <span className="font-mono text-[11px] uppercase font-bold text-stone-500 block">
                          {k.replace(/([A-Z])/g, ' $1').trim()}:
                        </span>
                        <span className="text-stone-800 leading-snug font-mono text-xs">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Salvaguarda Jurídica y de Alcance Técnico (Debajo de la Ficha Técnica de cierre) */}
              {acto.id === "acto-6" && (
                <div className="mt-4 p-5 bg-stone-100/90 rounded-2xl border border-stone-300 text-xs sm:text-sm text-stone-700 space-y-2">
                  <p className="leading-relaxed">
                    <strong>Salvaguarda de Alcance e Imparcialidad Técnica:</strong> Si bien la presente investigación no formula acusaciones directas ni imputa responsabilidad penal, fiscal o disciplinaria a ningún oferente o entidad pública en particular, los datos oficiales de SECOP II evidencian inconsistencias objetivas desde el plano estadístico y empírico respecto de las organizaciones referenciadas. La habilitación de figuras sin ánimo de lucro en convocatorias reservadas a sociedades mercantiles, sumada a la recurrencia atípica de adjudicaciones a único proponente, constituye un patrón fáctico observable que amerita la revisión técnica de las autoridades de control para salvaguardar la transparencia del régimen de contratación pública.
                  </p>
                </div>
              )}

              {/* Separador sutil solo entre actos intermedios (nunca después del acto final) */}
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
          3. SÍNTESIS METODOLÓGICA Y PROTOCOLO DE REPLICABILIDAD
          ========================================================================= */}
      <footer className="mt-8 pt-8 border-t border-stone-300 text-stone-700 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Protocolo de Replicabilidad e Inferencia de Datos</span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-stone-900">
          Investigación Exploratoria sobre Datos Abiertos de SECOP II
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Esta investigación exploratoria procesó la totalidad de registros brutos de compras públicas en SECOP II (2021–2026). Todos los cálculos incorporan deduplicación a nivel de proceso de contratación para corregir el sesgo de agregación por efecto de lotes múltiples (+24,72% de sobreestimación observada en estadísticas no deduplicadas).
        </p>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Las pruebas estadísticas de significancia (Welch t-test con p = 6,11 × 10⁻¹¹, Mann-Whitney U con p = 3,77 × 10⁻³³, prueba Chi-cuadrado con p = 2,79 × 10⁻⁵³, y el Modelo Logit Multivariado con p &lt; 10⁻³⁰⁰) fueron computadas con la semilla determinística <code className="font-mono bg-stone-200 px-1.5 py-0.5 rounded text-stone-900 font-bold">seed = 42</code> para asegurar reproducibilidad total.
        </p>

        <div className="pt-6 border-t border-stone-200 text-xs font-mono text-stone-500 flex flex-wrap justify-between items-center gap-4">
          <span>Laboratorio de Contratación Pública y Territorio • CIP</span>
          <span>Bogotá D.C., Colombia • 2026</span>
        </div>
      </footer>

    </article>
  );
}
