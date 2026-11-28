"use client";
import React, { useState } from 'react';
import { DollarSign, Info, Users, UserX } from 'lucide-react';

const formatPctEs = (num) => `${num.toFixed(1).replace('.', ',')}%`;

export default function CascadaAhorroFiscal() {
  const [segmento, setSegmento] = useState('minima_mipyme');

  // Solo modalidades donde el precio sí es criterio de selección y consolidado nacional
  const datosSegmento = {
    minima_mipyme: {
      titulo: "Mínima Cuantía MiPyme",
      pctAlTope: "50,96%",
      ahorroMediano: "0,13%",
      subtitulo: "En Mínima Cuantía —donde por ley el menor precio es el único criterio de selección—, la limitación territorial elevó las adjudicaciones al tope de 47,31% (abiertas) a 50,96% y desplomó el descuento mediano de 0,73% a 0,13%.",
      contratos: "29.197",
      notaControl: "Comparativa de control: Mínima Cuantía Abierta (N = 197.212): 47,31% al tope y 0,73% de descuento mediano vs. MiPyme (N = 29.197): 50,96% al tope y 0,13% de descuento mediano.",
      mostrarPluralidad: true,
      barras: [
        { rango: "< 80%", pct: 15.3, heightClass: "h-[15.3%]", count: 4471 },
        { rango: "80–90%", pct: 11.6, heightClass: "h-[11.6%]", count: 3384 },
        { rango: "90–95%", pct: 6.0, heightClass: "h-[6%]", count: 1749 },
        { rango: "95–99%", pct: 16.2, heightClass: "h-[16.2%]", count: 4715 },
        { rango: "100% (Tope oficial)", pct: 51.0, heightClass: "h-[51%]", count: 14878, highlight: true }
      ]
    },
    abreviada_mipyme: {
      titulo: "Selección Abreviada MiPyme",
      pctAlTope: "57,80%",
      ahorroMediano: "0,02%",
      subtitulo: "En Selección Abreviada —donde el precio también compite—, el cerramiento territorial elevó las adjudicaciones al tope oficial de 51,8% a 57,80% y redujo el descuento mediano a 0,02%.",
      contratos: "14.210",
      notaControl: "Comparativa de control: Selección Abreviada Abierta (51,8% al tope) vs. Selección Abreviada MiPyme (57,80% al tope).",
      mostrarPluralidad: false,
      barras: [
        { rango: "< 80%", pct: 7.8, heightClass: "h-[7.8%]", count: 1108 },
        { rango: "80–90%", pct: 14.1, heightClass: "h-[14.1%]", count: 2003 },
        { rango: "90–95%", pct: 9.3, heightClass: "h-[9.3%]", count: 1321 },
        { rango: "95–99%", pct: 11.0, heightClass: "h-[11%]", count: 1563 },
        { rango: "100% (Tope oficial)", pct: 57.8, heightClass: "h-[57.8%]", count: 8215, highlight: true }
      ]
    },
    nacional: {
      titulo: "Total Nacional Consolidado",
      pctAlTope: "50,07%",
      ahorroMediano: "0,73%",
      subtitulo: "139.183 contratos en todo el país (50,07% de 277.940 con presupuesto válido) se firmaron al 100% del tope oficial.",
      contratos: "277.940",
      notaControl: "Nota metodológica: se excluye del análisis de descuento el Concurso de Méritos, ya que por ley el valor de la oferta no otorga puntaje en dicha modalidad.",
      mostrarPluralidad: false,
      barras: [
        { rango: "< 80%", pct: 11.2, heightClass: "h-[11.2%]", count: 31134 },
        { rango: "80–90%", pct: 16.4, heightClass: "h-[16.4%]", count: 45589 },
        { rango: "90–95%", pct: 10.3, heightClass: "h-[10.3%]", count: 28632 },
        { rango: "95–99%", pct: 12.0, heightClass: "h-[12%]", count: 33358 },
        { rango: "100% (Tope oficial)", pct: 50.1, heightClass: "h-[50.1%]", count: 139183, highlight: true }
      ]
    }
  };

  const actual = datosSegmento[segmento];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial y Selector */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-700" />
              Descuento y Eficiencia Fiscal
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              El Muro del 100% de Presupuesto
            </h3>
          </div>

          {/* Selector de Segmento (Modalidades con competencia por precio) */}
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-medium gap-1">
            <button
              type="button"
              aria-pressed={segmento === 'minima_mipyme'}
              onClick={() => setSegmento('minima_mipyme')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'minima_mipyme' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Mínima Cuantía MiPyme
            </button>
            <button
              type="button"
              aria-pressed={segmento === 'abreviada_mipyme'}
              onClick={() => setSegmento('abreviada_mipyme')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'abreviada_mipyme' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Sel. Abreviada MiPyme
            </button>
            <button
              type="button"
              aria-pressed={segmento === 'nacional'}
              onClick={() => setSegmento('nacional')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'nacional' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Nacional Consolidado
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {actual.subtitulo}
        </p>
      </div>

      {/* 2. Visualización: Histograma del Presupuesto Oficial Adjudicado */}
      <div className="my-4 p-5 bg-stone-50 rounded-xl border border-stone-200">
        <div className="flex flex-wrap justify-between items-center gap-2 text-xs text-stone-500 mb-4 font-mono">
          <span>Distribución del % del Presupuesto Cobrado (N = {actual.contratos})</span>
          <span className="font-bold text-rose-700">Adjudicado al tope oficial: {actual.pctAlTope}</span>
        </div>

        {/* Histograma vertical */}
        <div className="h-44 w-full flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 px-1 sm:px-2 border-b border-stone-300">
          {actual.barras.map((b, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
              <span className={`text-[10px] font-mono mb-1 font-bold transition-all ${
                b.highlight ? 'text-rose-700 font-extrabold text-xs' : 'text-stone-500 group-hover:text-stone-900'
              }`}>
                {formatPctEs(b.pct)}
              </span>
              <div className="w-full bg-stone-200 rounded-t-lg overflow-hidden flex items-end h-full">
                <div
                  className={`w-full rounded-t-lg motion-safe:transition-all motion-safe:duration-700 ${b.heightClass} ${
                    b.highlight
                      ? 'bg-rose-600 group-hover:bg-rose-700'
                      : 'bg-emerald-600 group-hover:bg-emerald-700'
                  }`}
                />
              </div>
              <span className={`text-[10px] font-mono mt-2 text-center leading-tight ${
                b.highlight ? 'font-bold text-rose-800' : 'text-stone-600'
              }`}>
                {b.rango}
              </span>
            </div>
          ))}
        </div>

        {/* Comparativa directa: Pluralidad vs. Único Oferente en Mínima Cuantía MiPyme */}
        {actual.mostrarPluralidad && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase font-bold text-emerald-800">
                <Users className="w-3.5 h-3.5" />
                <span>Con Pluralidad (≥ 2 oferentes)</span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-lg font-serif font-bold text-emerald-900">37,51% al tope</span>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Ahorro mediano: 4,46%
                </span>
              </div>
              <p className="text-[11px] text-stone-600 mt-1">
                6.285 de 16.755 procesos: cuando hay competencia real, el precio baja.
              </p>
            </div>

            <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase font-bold text-rose-800">
                <UserX className="w-3.5 h-3.5" />
                <span>Con Único Oferente (1 proponente)</span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-lg font-serif font-bold text-rose-900">70,90% al tope</span>
                <span className="text-xs font-mono font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-full">
                  Ahorro mediano: 0,00%
                </span>
              </div>
              <p className="text-[11px] text-rose-900/80 mt-1">
                8.188 de 11.548 procesos: sin competidores, el ahorro para el erario se extingue.
              </p>
            </div>
          </div>
        )}

        {/* Nota metodológica / comparativa */}
        {actual.notaControl && (
          <div className="mt-3 p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{actual.notaControl}</span>
          </div>
        )}

        {/* Tarjeta de Hallazgo Fiscal */}
        <div className="mt-4 p-3 bg-white rounded-lg border border-stone-200 flex items-center justify-between text-xs">
          <div>
            <span className="font-bold text-stone-900 font-serif text-sm block">
              Ahorro Mediano para el Estado:
            </span>
            <span className="text-stone-600">
              Descuento obtenido sobre el presupuesto base de la licitación
            </span>
          </div>
          <div className="text-right">
            <span className={`text-xl font-mono font-extrabold ${
              actual.ahorroMediano === '0,02%' || actual.ahorroMediano === '0,13%' ? 'text-rose-700' : 'text-stone-800'
            }`}>
              {actual.ahorroMediano}
            </span>
            <div className="text-[10px] text-stone-500 font-mono">Mediana muestral</div>
          </div>
        </div>
      </div>

      {/* 3. Indicadores de Cierre (Puente directo hacia Grupo Crítico en Actos 4–6) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Mínima Cuantía (Único)</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">70,90%</div>
          <span className="text-[11px] text-rose-900">Al tope · 0,00% de ahorro mediano</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Grupo Crítico al 100%</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">$458.910 M</div>
          <span className="text-[11px] text-stone-500">13.014 contratos (65,88% en MC)</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Muro Nacional</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">139.183</div>
          <span className="text-[11px] text-stone-500">50,07% al 100% del tope oficial</span>
        </div>
      </div>
    </div>
  );
}
