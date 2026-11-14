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
  AlertTriangle,
  ArrowDown,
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

const ACTOS_ICONS = {
  1: Scale,
  2: Users,
  3: DollarSign,
  4: BarChart3,
  5: Target,
  6: Layers,
};

export default function StoryController() {
  const { header, actos } = AUDITORIA_SECOP_DATA;

  return (
    <article className="w-full max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-stone-900">
      
      {/* =========================================================================
          1. MASTHEAD EDITORIAL (Estilo The New York Times / Longform Investigative)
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

        {/* Byline y Metadatos de la Investigación */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-t border-b border-stone-200 text-xs text-stone-600 font-mono">
          <div>
            <span>Por: </span>
            <strong className="text-stone-900">Unidad de Auditoría Forense y Ciencia de Datos • CIP</strong>
          </div>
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
            <p className="text-xs text-stone-500 mt-1">Procesos analizados en SECOP II</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-700 font-bold block">Sin Ahorro</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-700 mt-1">139.183</div>
            <p className="text-xs text-stone-500 mt-1">Contratos al 100% de presupuesto</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-800 font-bold block">Riesgo Municipal</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-800 mt-1">+133.4%</div>
            <p className="text-xs text-stone-500 mt-1">En municipios de 4ª, 5ª y 6ª categoría</p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-wider text-rose-800 font-bold block">Fuga en ESAL</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mt-1">$90.034M</div>
            <p className="text-xs text-stone-500 mt-1">Adjudicados a 401 fundaciones</p>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2. NARRATIVA CONTINUA (LONGFORM): CADA ACTO CON SU HISTORIA Y SU GRÁFICA
          ========================================================================= */}
      <div className="space-y-20 sm:space-y-28">
        {actos.map((acto) => {
          const VisualComponent = ACTOS_COMPONENTS[acto.id];
          const Icon = ACTOS_ICONS[acto.numero] || Scale;

          return (
            <section 
              key={acto.id} 
              id={acto.id}
              className="scroll-mt-12 space-y-8"
            >
              {/* Encabezado del Acto */}
              <div className="space-y-3 pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
                  <Icon className="w-4 h-4 text-amber-700" />
                  <span>Acto 0{acto.numero} • {acto.tag}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-stone-900 leading-tight">
                  {acto.titulo}
                </h2>

                <p className="text-base sm:text-xl font-serif italic text-stone-700 leading-relaxed pl-4 border-l-2 border-stone-400">
                  {acto.bajada}
                </p>
              </div>

              {/* Narrativa Ciudadana en Prosa */}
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

              {/* Ficha Técnica y Respaldo Pericial del Acto */}
              {acto.fichaTecnica && (
                <div className="p-6 bg-stone-100/70 rounded-2xl border border-stone-200 text-xs sm:text-sm text-stone-700 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 font-bold pb-2 border-b border-stone-200">
                    <FileText className="w-4 h-4 text-stone-500" />
                    <span>Ficha Técnica y Respaldo Pericial • Acto 0{acto.numero}</span>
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

              {/* Separador sutil entre actos */}
              <div className="pt-12 flex items-center justify-center">
                <div className="w-24 h-px bg-stone-300" />
              </div>
            </section>
          );
        })}
      </div>

      {/* =========================================================================
          3. SÍNTESIS METODOLÓGICA Y ANEXO FORENSE AL FINAL DEL ARTÍCULO
          ========================================================================= */}
      <footer className="mt-20 pt-12 border-t-2 border-stone-300 text-stone-700 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Certificación de Reproducibilidad y Control Pericial</span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-stone-900">
          Garantía de Auditoría Forense y Protocolo de Inferencia
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Esta investigación forense procesó la totalidad de registros brutos de SECOP II (2021–2026), contenidos en el dataset oficial del Estado colombiano. Todos los cálculos fueron sometidos a deduplicación estricta a nivel de proceso licitatorio para eliminar el sesgo de agregación detectado en los informes oficiales de Colombia Compra Eficiente (+24.72% de sobreestimación por efecto de lotes múltiples).
        </p>

        <p className="text-sm sm:text-base leading-relaxed text-stone-600">
          Las pruebas estadísticas de significancia (Welch t-test con p = 6.11 × 10⁻¹¹, Mann-Whitney U con p = 3.77 × 10⁻³³, prueba Chi-cuadrado con p = 2.79 × 10⁻⁵³, y el Modelo Logit Multivariado con p &lt; 10⁻³⁰⁰) fueron calculadas con la semilla determinística <code className="font-mono bg-stone-200 px-1.5 py-0.5 rounded text-stone-900 font-bold">seed = 42</code>.
        </p>

        <div className="pt-6 border-t border-stone-200 text-xs font-mono text-stone-500 flex flex-wrap justify-between items-center gap-4">
          <span>Laboratorio de Auditoría Forense de Contratación Pública • CIP Cultura T</span>
          <span>Bogotá D.C., Colombia • 2026</span>
        </div>
      </footer>

    </article>
  );
}
