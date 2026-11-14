"use client";
import React, { useState } from 'react';
import { DollarSign, AlertCircle, Percent, TrendingUp } from 'lucide-react';

export default function CascadaAhorroFiscal() {
  const [segmento, setSegmento] = useState('meritos_mipyme');

  const datosSegmento = {
    meritos_mipyme: {
      titulo: "Concurso de Méritos MiPyme",
      pctAlTope: "85.09%",
      ahorroMediano: "0.00%",
      subtitulo: "8,5 de cada 10 procesos cobraron el 100% del presupuesto oficial.",
      distribucion: [
        { rango: "< 85% (Ahorro Alto)", pct: 4, color: "bg-emerald-500" },
        { rango: "85% - 95% (Ahorro Medio)", pct: 5, color: "bg-teal-500" },
        { rango: "95% - 99.8% (Ahorro Mínimo)", pct: 6, color: "bg-amber-500" },
        { rango: "100% (Sin Descuento Fiscal)", pct: 85, color: "bg-rose-500" }
      ]
    },
    nacional: {
      titulo: "Total Nacional Consolidado",
      pctAlTope: "50.07%",
      ahorroMediano: "0.73%",
      subtitulo: "139.183 contratos se adjudicaron al 100% del presupuesto base.",
      distribucion: [
        { rango: "< 85% (Ahorro Alto)", pct: 18, color: "bg-emerald-500" },
        { rango: "85% - 95% (Ahorro Medio)", pct: 14, color: "bg-teal-500" },
        { rango: "95% - 99.8% (Ahorro Mínimo)", pct: 18, color: "bg-amber-500" },
        { rango: "100% (Sin Descuento Fiscal)", pct: 50, color: "bg-rose-500" }
      ]
    },
    abreviada_mipyme: {
      titulo: "Selección Abreviada MiPyme",
      pctAlTope: "57.80%",
      ahorroMediano: "0.02%",
      subtitulo: "Las adjudicaciones al tope saltan del 51.81% en abiertos a 57.80% en MiPyme.",
      distribucion: [
        { rango: "< 85% (Ahorro Alto)", pct: 12, color: "bg-emerald-500" },
        { rango: "85% - 95% (Ahorro Medio)", pct: 13, color: "bg-teal-500" },
        { rango: "95% - 99.8% (Ahorro Mínimo)", pct: 17, color: "bg-amber-500" },
        { rango: "100% (Sin Descuento Fiscal)", pct: 58, color: "bg-rose-500" }
      ]
    }
  };

  const actual = datosSegmento[segmento];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado y Filtro */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
              <DollarSign className="w-4 h-4" /> Eficiencia Presupuestal • Acto 3
            </span>
            <h3 className="text-lg font-bold text-white mt-1">El Precio de la Soledad</h3>
          </div>

          {/* Selector de Segmento */}
          <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setSegmento('meritos_mipyme')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                segmento === 'meritos_mipyme'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Concurso MiPyme
            </button>
            <button
              onClick={() => setSegmento('abreviada_mipyme')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                segmento === 'abreviada_mipyme'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Sel. Abreviada MiPyme
            </button>
            <button
              onClick={() => setSegmento('nacional')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                segmento === 'nacional'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Nacional Total
            </button>
          </div>
        </div>

        {/* Resumen Superior */}
        <p className="text-xs text-[#8b949e] mt-3">
          {actual.subtitulo}
        </p>
      </div>

      {/* Histograma Visual de Barras Distribución */}
      <div className="my-5">
        <div className="text-xs font-mono text-[#8b949e] mb-2 flex justify-between">
          <span>Relación Valor Adjudicado vs Presupuesto Base (RAP):</span>
          <span className="text-rose-400 font-bold">Barra Roja = Cero Ahorro</span>
        </div>

        <div className="space-y-3">
          {actual.distribucion.map((d, idx) => (
            <div key={idx} className="group">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#c9d1d9]">{d.rango}</span>
                <span className={`font-mono font-bold ${d.pct > 40 ? "text-rose-400 text-sm" : "text-[#8b949e]"}`}>
                  {d.pct}%
                </span>
              </div>
              <div className="w-full h-5 bg-black/40 rounded-lg overflow-hidden p-0.5 border border-white/5">
                <div
                  className={`h-full ${d.color} rounded transition-all duration-700 flex items-center justify-end px-2 text-[10px] font-bold text-black`}
                  style={{ width: `${Math.max(d.pct, 4)}%` }}
                >
                  {d.pct >= 15 ? `${d.pct}%` : ""}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Footer: Descuento Fiscal Mediano */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
        <div className="p-3 bg-black/30 rounded-xl border border-white/5">
          <span className="text-[11px] text-[#8b949e] uppercase font-mono">Adjudicación al 100%</span>
          <div className="text-xl font-bold font-mono text-rose-400 mt-0.5">{actual.pctAlTope}</div>
          <p className="text-[10px] text-[#8b949e] mt-0.5">Sin rebaja respecto al techo</p>
        </div>
        <div className="p-3 bg-black/30 rounded-xl border border-white/5">
          <span className="text-[11px] text-[#8b949e] uppercase font-mono">Descuento Mediano</span>
          <div className="text-xl font-bold font-mono text-amber-400 mt-0.5">{actual.ahorroMediano}</div>
          <p className="text-[10px] text-[#8b949e] mt-0.5">Ahorro para el erario público</p>
        </div>
      </div>
    </div>
  );
}

