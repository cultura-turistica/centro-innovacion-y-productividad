"use client";
import React, { useState } from 'react';
import { Layers, AlertTriangle, ShieldX, PieChart, ArrowDownRight, FileText } from 'lucide-react';

export default function DesgloseModalESAL() {
  const [vista, setVista] = useState('esal');

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado y Toggle de Vista */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Desglose Regulatorio • Acto 6
            </span>
            <h3 className="text-lg font-bold text-white mt-1">El Caballo de Troya</h3>
          </div>

          <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setVista('esal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                vista === 'esal'
                  ? "bg-rose-500 text-white font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              ESAL en MiPyme ($90.000 M)
            </button>
            <button
              onClick={() => setVista('embudo')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                vista === 'embudo'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Embudo Mínima Cuantía (97.5%)
            </button>
          </div>
        </div>

        <p className="text-xs text-[#8b949e] mt-3">
          {vista === 'esal'
            ? "1.037 contratos adjudicados bajo reserva MiPyme a 401 Fundaciones, Asociaciones y Corporaciones no comerciales."
            : "El 97,45% de los contratos del grupo crítico se concentran en Mínima Cuantía con 83.15% de único proponente."}
        </p>
      </div>

      {/* Contenido Dinámico de la Vista */}
      <div className="my-4">
        {vista === 'esal' ? (
          /* Vista A: Patología ESAL en Procesos MiPyme */
          <div className="space-y-3.5">
            <div className="p-3.5 bg-rose-500/10 rounded-xl border border-rose-500/20 text-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-rose-300 font-bold block">Total Comprometido en ESAL</span>
                <span className="text-lg font-bold text-white font-mono mt-0.5">$90.034.120.289 COP</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase text-rose-300 font-bold block">Contratistas ESAL</span>
                <span className="text-lg font-bold text-white font-mono mt-0.5">401 Entidades</span>
              </div>
            </div>

            {/* Modalidades de las ESAL */}
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-white font-medium">Mínima Cuantía (752 contratos)</span>
                  <span className="font-mono text-rose-300 font-bold">$27.688 Millones (72.5%)</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '72.5%' }} />
                </div>
                <span className="text-[10px] text-[#8b949e]">Tasa de único oferente en este grupo: 51.20%</span>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-white font-medium">Selección Abreviada (273 contratos)</span>
                  <span className="font-mono text-amber-300 font-bold">$59.763 Millones (26.3%)</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '26.3%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-white font-medium">Concurso de Méritos (12 contratos)</span>
                  <span className="font-mono text-emerald-300 font-bold">$2.583 Millones (1.2%)</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '1.2%' }} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Vista B: Embudo de Mínima Cuantía */
          <div className="space-y-3.5">
            <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-500/20 text-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">Grupo Crítico Concentrado</span>
                <span className="text-lg font-bold text-white font-mono mt-0.5">20.399 de 20.932 Contratos</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">Participación Modal</span>
                <span className="text-lg font-bold text-white font-mono mt-0.5">97.45%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-black/30 rounded-xl border border-white/5">
                <span className="text-[#8b949e] text-[10px] uppercase font-mono">Monto en Mínima Cuantía</span>
                <div className="text-base font-bold text-white font-mono mt-1">$827.388 Millones</div>
                <p className="text-[10px] text-amber-400 mt-1">88.2% de los recursos del grupo</p>
              </div>
              <div className="p-3 bg-black/30 rounded-xl border border-white/5">
                <span className="text-[#8b949e] text-[10px] uppercase font-mono">Único Proponente</span>
                <div className="text-base font-bold text-rose-400 font-mono mt-1">83.15%</div>
                <p className="text-[10px] text-rose-300 mt-1">16.961 contratos sin competencia</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Alerta Jurídica de Cierre */}
      <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 text-xs text-red-200">
        <div className="flex items-start gap-2">
          <ShieldX className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">Inconsistencia Regulatoria:</strong> La Ley 590/2000 y el Decreto 1860/2021 reservan el fomento exclusivamente para empresas comerciales con ánimo de lucro. La asignación de $90.000 M a ESAL vulnera el régimen de contratación.
          </p>
        </div>
      </div>
    </div>
  );
}

