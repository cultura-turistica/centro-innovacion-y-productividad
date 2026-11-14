"use client";
import React, { useState } from 'react';
import { BarChart3, ZoomIn, ZoomOut, AlertOctagon, TrendingUp, Filter } from 'lucide-react';

export default function DistribucionContratistasOutliers() {
  const [zoomOutliers, setZoomOutliers] = useState(false);

  // Rangos de la curva de contratación
  const rangosGenerales = [
    { rango: "1 a 2 Contratos", contratistas: 30205, pct: 61.1, desc: "Comportamiento natural (ganan y pierden)" },
    { rango: "3 a 5 Contratos", contratistas: 8520, pct: 17.2, desc: "Participación esporádica habitual" },
    { rango: "6 a 15 Contratos", contratistas: 5670, pct: 11.5, desc: "Actores medianos frecuentes" },
    { rango: "16 a 40 Contratos", contratistas: 2042, pct: 4.1, desc: "Alta presencia departamental" },
    { rango: "> 40 Contratos (Cola Anómala)", contratistas: 2994, pct: 6.1, desc: "Outliers Severos (Z_MAD > 3.5)", highlight: true }
  ];

  const datosOutliersDetalle = [
    { grupo: "Top 1-100 Contratistas", contratosPromedio: "145", imilPromedio: "88%", unicoPromedio: "78%" },
    { grupo: "Top 101-500 Contratistas", contratosPromedio: "68", imilPromedio: "82%", unicoPromedio: "71%" },
    { grupo: "Resto del Grupo Crítico", contratosPromedio: "22", imilPromedio: "81%", unicoPromedio: "64%" }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado y Palanca de Zoom */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4" /> Detección de Anomalías • Acto 4
            </span>
            <h3 className="text-lg font-bold text-white mt-1">La Distribución Rota</h3>
          </div>

          <button
            onClick={() => setZoomOutliers(!zoomOutliers)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-2 border ${
              zoomOutliers
                ? "bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-500/20 font-bold"
                : "bg-white/10 text-white hover:bg-white/20 border-white/10"
            }`}
          >
            {zoomOutliers ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            {zoomOutliers ? "Ver Curva Completa" : "Zoom a los 2.994 Atípicos"}
          </button>
        </div>

        <p className="text-xs text-[#8b949e] mt-3">
          {zoomOutliers
            ? "Detalle de los 2.994 contratistas que superan el umbral Z_MAD > 3.5 acumulando más de $938.000 millones."
            : "Distribución poblacional sobre 49.434 contratistas únicos en SECOP II. Nota cómo el 74.4% se concentra en la base."}
        </p>
      </div>

      {/* Visualización Gráfica Adaptativa */}
      <div className="my-5">
        {!zoomOutliers ? (
          /* Vista 1: Curva General con Cola Roja */
          <div className="space-y-3">
            {rangosGenerales.map((r, i) => (
              <div key={i} className="group">
                <div className="flex justify-between text-xs mb-1">
                  <span className={`font-medium ${r.highlight ? "text-rose-400 font-bold flex items-center gap-1" : "text-[#c9d1d9]"}`}>
                    {r.highlight && <AlertOctagon className="w-3.5 h-3.5" />}
                    {r.rango}
                  </span>
                  <span className="font-mono text-xs text-[#8b949e]">
                    {r.contratistas.toLocaleString()} contratistas ({r.pct}%)
                  </span>
                </div>
                <div className="w-full h-4 bg-black/40 rounded-lg overflow-hidden p-0.5 border border-white/5">
                  <div
                    className={`h-full rounded transition-all duration-700 ${
                      r.highlight ? "bg-rose-500 animate-pulse" : "bg-[#fca311]"
                    }`}
                    style={{ width: `${Math.max(r.pct, 3)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Vista 2: Zoom al Grupo Crítico */
          <div className="space-y-4 animate-fadeIn">
            <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20 text-xs text-rose-300 flex items-center justify-between">
              <span className="font-bold flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4" /> 2.994 Contratistas en Riesgo Crítico
              </span>
              <span className="font-mono text-white font-bold">$938.361 Millones</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {datosOutliersDetalle.map((d, idx) => (
                <div key={idx} className="p-3 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-[#8b949e]">{d.grupo}</span>
                  <div className="text-base font-bold text-white mt-1">{d.contratosPromedio} Contratos</div>
                  <div className="mt-2 text-[10px] space-y-0.5 text-[#c9d1d9]">
                    <div className="flex justify-between">
                      <span>Cautividad IMIL:</span>
                      <span className="font-mono text-amber-400 font-bold">{d.imilPromedio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Único Oferente:</span>
                      <span className="font-mono text-rose-400 font-bold">{d.unicoPromedio}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Explicación Metodológica Inferior */}
      <div className="p-3 bg-black/30 rounded-xl border border-white/5 text-[11px] text-[#8b949e]">
        <strong className="text-white">Algoritmo MAD (Iglewicz & Hoaglin):</strong> La mediana poblacional de contratos es de <code className="text-[#fca311]">2.0</code> (MAD = 1.0). Cualquier proveedor con más de 7 contratos supera estadísticamente el umbral <code className="text-[#fca311]">Z_MAD &gt; 3.5</code>.
      </div>
    </div>
  );
}

