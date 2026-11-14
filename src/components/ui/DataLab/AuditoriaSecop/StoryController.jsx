"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  Scale, 
  Users, 
  DollarSign, 
  BarChart3, 
  Target, 
  Layers, 
  Sparkles, 
  Database, 
  ChevronDown, 
  FileText, 
  ShieldCheck, 
  BookOpen,
  ArrowDown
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
  const [activeActoIndex, setActiveActoIndex] = useState(0);
  const [openFicha, setOpenFicha] = useState({});
  const actRefs = useRef([]);

  const actos = AUDITORIA_SECOP_DATA.actos;
  const actoActivo = actos[activeActoIndex];

  // IntersectionObserver para Scrollytelling fluido conforme el usuario scrollea
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Gatilla cuando el acto entra en el tercio central de la pantalla
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.dataset.index);
          if (!isNaN(index)) {
            setActiveActoIndex(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    actRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [actos]);

  // Desplazamiento suave si el usuario pulsa un hito del navegador superior
  const scrollToAct = (index) => {
    const target = actRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const toggleFicha = (id) => {
    setOpenFicha(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Renderizar componente visual derecho según el acto activo
  const renderVisual = () => {
    switch (actoActivo.id) {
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
    <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. MASTHEAD EDITORIAL (Estilo New York Times / Periodismo de Datos) */}
      <header className="mb-12 pt-4 pb-10 border-b border-stone-200">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-300 text-stone-700 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <Database className="w-3.5 h-3.5 text-stone-600" />
            {AUDITORIA_SECOP_DATA.header.badge}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-[1.1] mb-5">
            {AUDITORIA_SECOP_DATA.header.title}
          </h1>

          <p className="text-lg sm:text-xl text-stone-600 font-serif leading-relaxed mb-6">
            {AUDITORIA_SECOP_DATA.header.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-stone-500 font-mono pt-4 border-t border-stone-200">
            <span><strong>Universo:</strong> {AUDITORIA_SECOP_DATA.header.meta.universo}</span>
            <span><strong>Adjudicaciones:</strong> {AUDITORIA_SECOP_DATA.header.meta.contratos}</span>
            <span><strong>Proveedores:</strong> {AUDITORIA_SECOP_DATA.header.meta.contratistas}</span>
            <span><strong>Período:</strong> {AUDITORIA_SECOP_DATA.header.meta.periodo}</span>
            <span className="text-emerald-700 font-bold"><strong>Reproducibilidad:</strong> {AUDITORIA_SECOP_DATA.header.meta.reproducibilidad}</span>
          </div>
        </div>

        {/* 4 KPIs de Impacto Inmediato */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-stone-200">
          <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase text-stone-500 tracking-wider">Universo Bruto</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">482.348</div>
            <p className="text-xs text-stone-500 mt-1">Convocatorias procesadas en SECOP II</p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase text-rose-700 tracking-wider font-bold">Sin Competencia</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-700 mt-1">139.183</div>
            <p className="text-xs text-stone-500 mt-1">Contratos firmados al 100% del presupuesto</p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase text-amber-800 tracking-wider font-bold">Vulnerabilidad Municipal</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-800 mt-1">+133.4%</div>
            <p className="text-xs text-stone-500 mt-1">Mayor riesgo en municipios 4ª, 5ª y 6ª cat.</p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
            <span className="text-[11px] font-mono uppercase text-rose-800 tracking-wider font-bold">Fuga en ESAL</span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-rose-800 mt-1">$90.034M</div>
            <p className="text-xs text-stone-500 mt-1">En 1.037 contratos MiPyme a fundaciones</p>
          </div>
        </div>
      </header>

      {/* 2. BARRA FLOTANTE DE NAVEGACIÓN ENTRE MOMENTOS (Sutil, accesible al scrollear) */}
      <nav className="sticky top-16 z-30 bg-[#FAFAF9]/95 backdrop-blur-md py-3 mb-8 border-b border-stone-200 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max px-1">
          <span className="text-xs font-mono font-bold text-stone-400 mr-2 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            ACTOS:
          </span>
          {actos.map((acto, idx) => {
            const Icon = ACTOS_ICONS[idx] || Sparkles;
            const isActive = activeActoIndex === idx;
            return (
              <button
                key={acto.id}
                onClick={() => scrollToAct(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 flex items-center gap-1.5 border ${
                  isActive
                    ? 'bg-stone-900 text-white border-stone-900 shadow-sm font-semibold'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                <span>0{acto.numero}. {acto.tag}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 3. SCROLLYTELLING CONTAINER: NARRATIVA IZQUIERDA + LIENZO STICKY DERECHO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">
        
        {/* COLUMNA IZQUIERDA: FLUJO NARRATIVO CONTINUO (El lector scrollea naturalmente hacia abajo) */}
        <div className="lg:col-span-5 space-y-24 pb-32">
          {actos.map((acto, idx) => {
            const Icon = ACTOS_ICONS[idx] || Sparkles;
            const isCurrent = activeActoIndex === idx;
            const isFichaOpen = openFicha[acto.id] || false;

            return (
              <section
                key={acto.id}
                id={acto.id}
                data-index={idx}
                ref={(el) => (actRefs.current[idx] = el)}
                className={`p-6 sm:p-8 rounded-2xl bg-white border transition-all duration-500 shadow-sm ${
                  isCurrent 
                    ? 'border-stone-400 ring-1 ring-stone-300 shadow-md' 
                    : 'border-stone-200 opacity-80 hover:opacity-100'
                }`}
              >
                {/* Tag de Acto */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                    <Icon className="w-4 h-4 text-amber-700" />
                    Acto 0{acto.numero} • {acto.tag}
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    Momento {idx + 1} de {actos.length}
                  </span>
                </div>

                {/* Título y Bajada */}
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight mb-4">
                  {acto.titulo}
                </h2>

                <p className="text-base sm:text-lg font-serif italic text-stone-700 leading-relaxed mb-6 pl-4 border-l-2 border-stone-300">
                  {acto.bajada}
                </p>

                {/* Párrafos Narrativos en Lenguaje Humano */}
                <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
                  {acto.narrativa.map((bloque, bIdx) => {
                    if (bloque.tipo === 'destacado') {
                      return (
                        <div key={bIdx} className="p-4 bg-amber-50 rounded-xl border border-amber-200 font-medium text-stone-800">
                          {bloque.texto}
                        </div>
                      );
                    }
                    if (bloque.tipo === 'bullet') {
                      return (
                        <div key={bIdx} className="pl-3 border-l-2 border-stone-300">
                          <strong className="text-stone-900 block font-serif">{bloque.titulo}</strong>
                          <p className="mt-0.5">{bloque.texto}</p>
                        </div>
                      );
                    }
                    return (
                      <p key={bIdx} className="text-stone-700">
                        {bloque.texto}
                      </p>
                    );
                  })}
                </div>

                {/* Ficha Técnica Plegable para Auditores y Jueces */}
                <div className="mt-8 pt-4 border-t border-stone-200">
                  <button
                    onClick={() => toggleFicha(acto.id)}
                    className="w-full flex items-center justify-between py-2 text-xs font-mono uppercase tracking-wider text-stone-600 hover:text-stone-900 font-bold transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-stone-500" />
                      {isFichaOpen ? "Ocultar Ficha Técnica y Pericial" : "Ver Respaldo Estadístico y Normativo"}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isFichaOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isFichaOpen && (
                    <div className="mt-3 p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3 text-xs text-stone-700 animate-fadeIn">
                      {acto.fichaTecnica && Object.entries(acto.fichaTecnica).map(([key, val]) => (
                        <div key={key}>
                          <span className="font-mono uppercase font-bold text-stone-500 text-[10px] block">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="text-stone-800 leading-snug">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* COLUMNA DERECHA: LIENZO GRÁFICO STICKY (Permanece fijo y se actualiza al scrollear) */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 w-full h-[580px] lg:h-[680px] z-10">
          <div className="w-full h-full relative transition-all duration-500">
            {renderVisual()}
          </div>
        </div>

      </div>

      {/* 4. PIE EDITORIAL Y NOTA METODOLÓGICA FINAL */}
      <footer className="mt-24 pt-10 pb-16 border-t border-stone-200 text-stone-600 text-xs sm:text-sm">
        <div className="max-w-4xl space-y-4">
          <h4 className="text-base font-serif font-bold text-stone-900">
            Nota Metodológica de Auditoría Forense y Reproducibilidad
          </h4>
          <p className="leading-relaxed">
            Esta investigación fue ejecutada sobre la totalidad de registros brutos de SECOP II (2021–2026). Todos los procesos fueron normalizados bajo deduplicación estricta a nivel de proceso licitatorio para evitar el sesgo de agregación detectado en los reportes agregados de Colombia Compra Eficiente (+24.72% de sobreestimación por lotes).
          </p>
          <p className="leading-relaxed">
            Las pruebas estadísticas de significancia (t-Welch, Mann-Whitney U, Pearson Chi-cuadrado y Regresión Logit Binomial) fueron calculadas con la semilla determinística <code className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-stone-800 font-bold">seed = 42</code>. Los informes periciales completos se encuentran archivados y exportados para control forense.
          </p>
          <div className="pt-4 text-xs font-mono text-stone-400">
            Laboratorio Forense de Contratación Pública • CIP Cultura T • 2026
          </div>
        </div>
      </footer>
    </div>
  );
}
