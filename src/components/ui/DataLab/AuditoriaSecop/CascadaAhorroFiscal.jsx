"use client";
import React, { useState } from 'react';
import { DollarSign, AlertCircle, Percent, ArrowUpRight, Scale } from 'lucide-react';

export default function CascadaAhorroFiscal() {
  const [segmento, setSegmento] = useState('meritos_mipyme');

  const datosSegmento = {
    meritos_mipyme: {
      titulo: "Concurso de Méritos MiPyme",
      pctAlTope: "85.09%",
      ahorroMediano: "0.00%",
      subtitulo: "8,5 de cada 10 contratos cobraron el 100% exacto del presupuesto oficial sin rebajar un centavo.",
      contratos: "7.842",
      barras: [
        { rango: "70-80%", pct: 2.1, count: 165, hClass: "h-[4%]" },
        { rango: "80-90%", pct: 4.3, count: 337, hClass: "h-[4.3%]" },
        { rango: "90-95%", pct: 3.5, count: 274, hClass: "h-[4%]" },
        { rango: "95-99%", pct: 5.0, count: 392, hClass: "h-[5%]" },
        { rango: "100% (Ceiling)", pct: 85.1, count: 6674, highlight: true, hClass: "h-[85.1%]" }
      ]
    },
    nacional: {
      titulo: "Total Nacional Consolidado",
      pctAlTope: "50.07%",
      ahorroMediano: "0.73%",
      subtitulo: "139.183 contratos en todo el país se firmaron al centavo del presupuesto máximo.",
      contratos: "277.986",
      barras: [
        { rango: "70-80%", pct: 11.2, count: 31134, hClass: "h-[11.2%]" },
        { rango: "80-90%", pct: 16.4, count: 45589, hClass: "h-[16.4%]" },
        { rango: "90-95%", pct: 10.3, count: 28632, hClass: "h-[10.3%]" },
        { rango: "95-99%", pct: 12.0, count: 33358, hClass: "h-[12%]" },
        { rango: "100% (Ceiling)", pct: 50.1, count: 139183, highlight: true, hClass: "h-[50.1%]" }
      ]
    },
    abreviada_mipyme: {
      titulo: "Selección Abreviada MiPyme",
      pctAlTope: "57.80%",
      ahorroMediano: "0.02%",
      subtitulo: "El cerramiento territorial en obra civil elevó las adjudicaciones al tope de 51.8% a 57.8%.",
      contratos: "14.210",
      barras: [
        { rango: "70-80%", pct: 7.8, count: 1108, hClass: "h-[7.8%]" },
        { rango: "80-90%", pct: 14.1, count: 2003, hClass: "h-[14.1%]" },
        { rango: "90-95%", pct: 9.3, count: 1321, hClass: "h-[9.3%]" },
        { rango: "95-99%", pct: 11.0, count: 1563, hClass: "h-[11%]" },
        { rango: "100% (Ceiling)", pct: 57.8, count: 8215, highlight: true, hClass: "h-[57.8%]" }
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

          {/* Selector de Segmento */}
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-medium">
            <button
              onClick={() => setSegmento('meritos_mipyme')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'meritos_mipyme' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Méritos MiPyme
            </button>
            <button
              onClick={() => setSegmento('nacional')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'nacional' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Nacional Consolidado
            </button>
            <button
              onClick={() => setSegmento('abreviada_mipyme')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                segmento === 'abreviada_mipyme' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Abreviada MiPyme
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {actual.subtitulo}
        </p>
      </div>

      {/* 2. Visualización: Histograma del Presupuesto Oficial Adjudicado */}
      <div className="my-4 p-5 bg-stone-50 rounded-xl border border-stone-200">
        <div className="flex justify-between items-center text-xs text-stone-500 mb-4 font-mono">
          <span>Distribución del % del Presupuesto Cobrado</span>
          <span className="font-bold text-rose-700">Adjudicado al 100%: {actual.pctAlTope}</span>
        </div>

        {/* Histograma vertical estilizado con SVG / CSS */}
        <div className="h-44 w-full flex items-end justify-between gap-3 sm:gap-4 pt-6 pb-2 px-2 border-b border-stone-300">
          {actual.barras.map((b, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
              <span className={`text-[10px] font-mono mb-1 font-bold transition-all ${
                b.highlight ? 'text-rose-700 font-extrabold text-xs' : 'text-stone-500 group-hover:text-stone-900'
              }`}>
                {b.pct}%
              </span>
              <div className="w-full bg-stone-200 rounded-t-lg overflow-hidden flex items-end h-full">
                <div
                  className={`w-full rounded-t-lg transition-all duration-700 ${
                    b.highlight 
                      ? 'bg-rose-600 group-hover:bg-rose-700' 
                      : 'bg-emerald-600 group-hover:bg-emerald-700'
                  }`}
                  style={{ height: `${Math.max(b.pct, 4)}%` }}
                />
              </div>
              <span className={`text-[10px] font-mono mt-2 text-center whitespace-nowrap ${
                b.highlight ? 'font-bold text-rose-800' : 'text-stone-600'
              }`}>
                {b.rango}
              </span>
            </div>
          ))}
        </div>

        {/* Tarjeta de Hallazgo Forense */}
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
              actual.ahorroMediano === '0.00%' ? 'text-rose-700' : 'text-stone-800'
            }`}>
              {actual.ahorroMediano}
            </span>
            <div className="text-[10px] text-stone-500 font-mono">Mediana muestral</div>
          </div>
        </div>
      </div>

      {/* 3. Indicadores de Cierre */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Muro Nacional</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">139.183</div>
          <span className="text-[11px] text-stone-500">Contratos al 100% de tope</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Sin Rebaja en MiPyme</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">85.09%</div>
          <span className="text-[11px] text-rose-900">En Concurso de Méritos</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Descuento Típico</span>
          <div className="text-xl font-bold font-serif text-stone-800 mt-0.5">$0 Pesos</div>
          <span className="text-[11px] text-stone-500">Adjudicación al centavo</span>
        </div>
      </div>
    </div>
  );
}
