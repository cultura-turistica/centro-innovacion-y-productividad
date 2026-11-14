"use client";
import React, { useState } from 'react';
import { Layers, AlertTriangle, ShieldAlert, ArrowDownRight, FileText, Ban } from 'lucide-react';

export default function DesgloseModalESAL() {
  const [vista, setVista] = useState('esal');

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial y Toggle */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Acto 06 • Vía de Escape Regulatoria
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              El Caballo de Troya (Mínima Cuantía y ESAL)
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-medium">
            <button
              onClick={() => setVista('esal')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                vista === 'esal'
                  ? 'bg-rose-700 text-white shadow-sm font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              ESAL en MiPyme ($90.000M)
            </button>
            <button
              onClick={() => setVista('embudo')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                vista === 'embudo'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Embudo Mínima Cuantía (97.5%)
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {vista === 'esal'
            ? "El régimen de limitación a MiPymes exige empresas comerciales con ánimo de lucro. La auditoría descubrió que 401 Fundaciones, Asociaciones y Corporaciones fueron habilitadas indebidamente bajo esta reserva."
            : "La mayor vía de escape no fueron las licitaciones públicas: el 97,45% de los contratos adjudicados al grupo de alto riesgo se atomizaron a través de Mínima Cuantía."}
        </p>
      </div>

      {/* 2. Visualización Gráfica: Embudo o Desglose ESAL */}
      <div className="my-4 p-5 bg-stone-50 rounded-xl border border-stone-200">
        {vista === 'esal' ? (
          /* Vista 1: Patología Regulatoria ESAL */
          <div className="space-y-4">
            <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-rose-100 text-rose-700 shrink-0 mt-0.5">
                <Ban className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <strong className="text-rose-900 font-serif text-sm block">
                  Violación de la Ley 590/2000 y Decreto 1860/2021
                </strong>
                <p className="text-rose-950 mt-1 leading-snug">
                  Las Entidades Sin Ánimo de Lucro (ESAL) no tienen naturaleza mercantil ni socios que repartan utilidades. Sin embargo, en SECOP II se les habilitó bajo la etiqueta formal <code className="font-mono bg-rose-200/60 px-1 py-0.5 rounded text-rose-900 font-bold">EsMiPyme == 1</code>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white rounded-xl border border-stone-200">
                <span className="text-[11px] font-mono uppercase text-stone-500">Contratos Irregulares</span>
                <div className="text-xl font-bold font-serif text-rose-800 mt-1">1.037</div>
                <span className="text-[11px] text-stone-500">Adjudicaciones con reserva</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-stone-200">
                <span className="text-[11px] font-mono uppercase text-stone-500">Monto Comprometido</span>
                <div className="text-xl font-bold font-serif text-rose-800 mt-1">$90.034M</div>
                <span className="text-[11px] text-stone-500">Total en pesos colombianos</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-stone-200">
                <span className="text-[11px] font-mono uppercase text-stone-500">ESAL Involucradas</span>
                <div className="text-xl font-bold font-serif text-stone-900 mt-1">401</div>
                <span className="text-[11px] text-stone-500">Fundaciones y Corporaciones</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border border-stone-200 text-xs flex justify-between items-center font-mono">
              <span className="text-stone-600">Tasa de Adjudicación con Único Oferente en este grupo:</span>
              <strong className="text-rose-700 text-sm font-bold">42.24%</strong>
            </div>
          </div>
        ) : (
          /* Vista 2: El Gran Embudo de Mínima Cuantía */
          <div className="space-y-4">
            <div className="text-xs text-stone-500 font-mono mb-2">
              Distribución modal de los 20.932 contratos del grupo crítico:
            </div>

            {/* Embudo Visual */}
            <div className="space-y-2">
              <div className="p-3 bg-rose-100/70 border border-rose-300 rounded-lg">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-rose-900 font-serif text-sm">
                    1. Mínima Cuantía (El Colador)
                  </span>
                  <span className="font-mono font-bold text-rose-800">
                    20.399 contratos (97.45%)
                  </span>
                </div>
                <div className="w-full h-3 bg-rose-200 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-600 rounded-full" style={{ width: '97.45%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-rose-800 font-mono mt-1.5">
                  <span>Monto: $827.388 Millones</span>
                  <span>Tasa Único Oferente: 83.15%</span>
                </div>
              </div>

              <div className="p-2.5 bg-stone-100 border border-stone-200 rounded-lg opacity-80">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-700">2. Selección Abreviada Menor Cuantía</span>
                  <span className="font-mono text-stone-600">307 contratos (1.47%)</span>
                </div>
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-500 rounded-full" style={{ width: '1.47%' }} />
                </div>
              </div>

              <div className="p-2.5 bg-stone-100 border border-stone-200 rounded-lg opacity-60">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-700">3. Concurso de Méritos y Otras</span>
                  <span className="font-mono text-stone-600">226 contratos (1.08%)</span>
                </div>
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-400 rounded-full" style={{ width: '1.08%' }} />
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-snug">
              Al operar por debajo del umbral de menor cuantía, los contratistas evitan las auditorías complejas y los requisitos de experiencia técnica rigurosa.
            </p>
          </div>
        )}
      </div>

      {/* 3. Indicadores de Síntesis */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Mínima Cuantía Crítica</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">97.45%</div>
          <span className="text-[11px] text-stone-500">20.399 de 20.932 contratos</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Único Oferente en Mínima</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">83.15%</div>
          <span className="text-[11px] text-rose-900">En el segmento crítico</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Fuga Presupuestal ESAL</span>
          <div className="text-xl font-bold font-serif text-slate-800 mt-0.5">$90.034M</div>
          <span className="text-[11px] text-stone-500">Bajo reserva mercantil</span>
        </div>
      </div>
    </div>
  );
}
