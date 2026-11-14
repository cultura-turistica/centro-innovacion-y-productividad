"use client";
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  FileCode2, 
  Sparkles, 
  Database, 
  Scale, 
  Users, 
  DollarSign, 
  BarChart3, 
  Target, 
  Layers, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { AUDITORIA_SECOP_DATA } from '../../../../data/laboratorios/auditoriaSecopData';
import BalanzaIncentivos from './BalanzaIncentivos';
import GraficoConcurrenciaDesplome from './GraficoConcurrenciaDesplome';
import CascadaAhorroFiscal from './CascadaAhorroFiscal';
import DistribucionContratistasOutliers from './DistribucionContratistasOutliers';
import ScatterPlotIMIL from './ScatterPlotIMIL';
import DesgloseModalESAL from './DesgloseModalESAL';

const ACTOS_ICONS = [Scale, Users, DollarSign, BarChart3, Target, Layers];

export default function StoryController() {
  const [actoIndex, setActoIndex] = useState(0);
  const [tabModo, setTabModo] = useState('narrativa'); // 'narrativa' | 'tecnica'

  const actos = AUDITORIA_SECOP_DATA.actos;
  const actoActual = actos[actoIndex];
  const IconoActo = ACTOS_ICONS[actoIndex] || Sparkles;

  const handleNext = () => {
    if (actoIndex < actos.length - 1) {
      setActoIndex(actoIndex + 1);
    }
  };

  const handlePrev = () => {
    if (actoIndex > 0) {
      setActoIndex(actoIndex - 1);
    }
  };

  // Renderizar componente visual derecho según el acto activo
  const renderVisualComponent = () => {
    switch (actoActual.id) {
      case 'acto-1':
        return <BalanzaIncentivos />;
      case 'acto-2':
        return <GraficoConcurrenciaDesplome />;
      case 'acto-3':
        return <CascadaAhorroFiscal />;
      case 'acto-4':
        return <DistribucionContratistasOutliers />;
      case 'acto-5':
        return <ScatterPlotIMIL />;
      case 'acto-6':
        return <DesgloseModalESAL />;
      default:
        return <BalanzaIncentivos />;
    }
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* 1. Header Global del Laboratorio */}
      <div className="mb-8 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fca311]/10 border border-[#fca311]/20 text-[#fca311] text-xs font-mono font-semibold mb-2">
              <Database className="w-3.5 h-3.5" />
              {AUDITORIA_SECOP_DATA.header.badge}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {AUDITORIA_SECOP_DATA.header.title}
            </h1>
            <p className="text-sm sm:text-base text-[#8b949e] max-w-4xl mt-2 leading-relaxed">
              {AUDITORIA_SECOP_DATA.header.subtitle}
            </p>
          </div>

          {/* Badges de Metadatos Rápidos */}
          <div className="flex flex-wrap sm:flex-col lg:flex-row items-end gap-2 text-xs font-mono text-[#8b949e]">
            <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/5">
              Universo: <strong className="text-white">{AUDITORIA_SECOP_DATA.header.meta.universo}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/5">
              Contratos: <strong className="text-white">{AUDITORIA_SECOP_DATA.header.meta.contratos}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/5 text-amber-400">
              {AUDITORIA_SECOP_DATA.header.meta.reproducibilidad}
            </span>
          </div>
        </div>

        {/* Barra de Navegación por Actos (Stepper) */}
        <div className="mt-6 flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-none">
          {actos.map((a, i) => {
            const IconoBtn = ACTOS_ICONS[i] || Sparkles;
            const esActivo = i === actoIndex;
            return (
              <button
                key={a.id}
                onClick={() => setActoIndex(i)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                  esActivo
                    ? "bg-[#fca311] text-[#0d1117] border-[#fca311] font-bold shadow-lg shadow-[#fca311]/20"
                    : "bg-[#161b22] text-[#8b949e] border-white/5 hover:bg-white/10 hover:text-white"
                }`}
              >
                <IconoBtn className="w-3.5 h-3.5 shrink-0" />
                <span>Acto {a.numero}: {a.tag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Arquitectura de Panel Dividido (Split Screen) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* PANEL IZQUIERDO: Narrativa Ciudadana & Ficha Técnica (5 cols en desktop) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <div className="p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9] shadow-xl">
            {/* Header del Acto */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#fca311]/10 text-[#fca311] font-mono font-bold text-xs flex items-center justify-center border border-[#fca311]/20">
                  {actoActual.numero}
                </span>
                <span className="text-xs uppercase font-mono tracking-wider text-[#8b949e]">
                  {actoActual.tag}
                </span>
              </div>

              {/* Selector de Modo: Narrativa vs Ficha Técnica */}
              <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded-xl border border-white/5 text-xs">
                <button
                  onClick={() => setTabModo('narrativa')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all ${
                    tabModo === 'narrativa'
                      ? "bg-white/15 text-white font-bold"
                      : "text-[#8b949e] hover:text-white"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Historia</span>
                </button>
                <button
                  onClick={() => setTabModo('tecnica')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all ${
                    tabModo === 'tecnica'
                      ? "bg-white/15 text-white font-bold"
                      : "text-[#8b949e] hover:text-white"
                  }`}
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Técnica</span>
                </button>
              </div>
            </div>

            {/* Título y Bajada */}
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-4 tracking-tight leading-snug">
              {actoActual.titulo}
            </h2>
            <p className="text-xs sm:text-sm text-[#8b949e] mt-2 italic leading-relaxed">
              "{actoActual.bajada}"
            </p>

            {/* Cuerpo del Tab Activo */}
            <div className="mt-6">
              {tabModo === 'narrativa' ? (
                /* TAB 1: Narrativa Ciudadana */
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
                  {actoActual.narrativa.map((bloque, idx) => {
                    if (bloque.tipo === "destacado") {
                      return (
                        <div key={idx} className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border-l-4 border-[#fca311] text-[#c9d1d9] font-medium my-3">
                          {bloque.texto}
                        </div>
                      );
                    }
                    if (bloque.tipo === "bullet") {
                      return (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-black/25 border border-white/5">
                          <span className="w-2 h-2 rounded-full bg-[#fca311] mt-1.5 shrink-0" />
                          <div>
                            <strong className="text-white block mb-0.5">{bloque.titulo}</strong>
                            <span className="text-[#8b949e]">{bloque.texto}</span>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <p key={idx} className="text-[#8b949e]">
                        {bloque.texto}
                      </p>
                    );
                  })}
                </div>
              ) : (
                /* TAB 2: Ficha Técnica & Jurídica Rigurosa */
                <div className="space-y-3.5 text-xs animate-fadeIn">
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono uppercase text-[#fca311] font-bold block mb-1">
                      Marco Jurídico & Normativo
                    </span>
                    <p className="text-[#c9d1d9] font-mono leading-relaxed">
                      {actoActual.fichaTecnica.marcoNormativo || actoActual.fichaTecnica.violacionLegal || actoActual.fichaTecnica.confesionInstitucional}
                    </p>
                  </div>

                  {actoActual.fichaTecnica.pruebaParametrica && (
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 font-mono text-[11px] space-y-1">
                      <span className="text-[10px] uppercase text-emerald-400 font-bold block">
                        Pruebas de Hipótesis no Condicionales
                      </span>
                      <p className="text-white">{actoActual.fichaTecnica.pruebaParametrica}</p>
                      <p className="text-white">{actoActual.fichaTecnica.pruebaNoParametrica}</p>
                    </div>
                  )}

                  {actoActual.fichaTecnica.modeloEconometrico && (
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 font-mono text-[11px]">
                      <span className="text-[10px] uppercase text-purple-400 font-bold block mb-1">
                        Modelo Multivariado (Logit Binomial)
                      </span>
                      <p className="text-white leading-relaxed">{actoActual.fichaTecnica.modeloEconometrico}</p>
                    </div>
                  )}

                  {actoActual.fichaTecnica.formulaIMIL && (
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 font-mono text-[11px]">
                      <span className="text-[10px] uppercase text-rose-400 font-bold block mb-1">
                        Formulación Algorítmica Forense
                      </span>
                      <p className="text-white leading-relaxed">{actoActual.fichaTecnica.formulaIMIL}</p>
                      <p className="text-[#8b949e] mt-1">{actoActual.fichaTecnica.cuadranteCritico}</p>
                    </div>
                  )}

                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-200">
                    <span className="text-[10px] font-mono uppercase font-bold block mb-0.5">
                      Veredicto Metodológico
                    </span>
                    <p className="text-[11px] leading-relaxed">
                      {actoActual.fichaTecnica.diagnosticoForense || actoActual.fichaTecnica.hallazgoFiscal || actoActual.fichaTecnica.evidenciaPericial || "Respaldado por el protocolo de auditoría estadística reproducible (seed = 42)."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* KPIs Rápidos del Acto */}
            <div className="grid grid-cols-3 gap-2.5 mt-6 pt-6 border-t border-white/10">
              {actoActual.kpis.map((kpi, kIdx) => (
                <div key={kIdx} className="p-2.5 bg-black/30 rounded-xl border border-white/5 text-center">
                  <div className="text-base sm:text-lg font-black font-mono text-white tracking-tight">
                    {kpi.valor}
                  </div>
                  <div className="text-[10px] font-semibold text-[#8b949e] uppercase mt-0.5 truncate">
                    {kpi.etiqueta}
                  </div>
                </div>
              ))}
            </div>

            {/* Controles de Navegación entre Actos */}
            <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-white/10">
              <button
                onClick={handlePrev}
                disabled={actoIndex === 0}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-white disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Acto Anterior</span>
              </button>

              <span className="text-xs font-mono text-[#8b949e]">
                Acto <strong className="text-white">{actoActual.numero}</strong> de {actos.length}
              </span>

              <button
                onClick={handleNext}
                disabled={actoIndex === actos.length - 1}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#fca311] hover:bg-[#e0920f] text-[#0d1117] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-md active:scale-95"
              >
                <span>Siguiente Acto</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO: Visualización Interactiva Vectorial / ECharts (7 cols en desktop) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="min-h-[520px] lg:min-h-[580px] w-full flex flex-col">
            {renderVisualComponent()}
          </div>
        </div>
      </div>
    </div>
  );
}

