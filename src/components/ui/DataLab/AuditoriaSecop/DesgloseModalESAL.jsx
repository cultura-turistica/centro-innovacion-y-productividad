"use client";
import React, { useState } from 'react';
import { Layers, AlertTriangle, ShieldAlert, ArrowDownRight, FileText, Ban } from 'lucide-react';

export default function DesgloseModalESAL() {
  const [vista, setVista] = useState('esal');

  return (
    <div className="w-full flex flex-col justify-between p-6 sm:p-8 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial y Toggle con Alto Contraste */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Auditoría Modal y Desviación de Reservas
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              El Embudo de Mínima Cuantía y la Desviación a ESAL
            </h3>
          </div>

          {/* Selector de Pestañas con Contraste Total y Texto Visible en Cualquier Navegador */}
          <div className="inline-flex p-1 rounded-xl bg-stone-200 border border-stone-300 text-xs font-medium">
            <button
              onClick={() => setVista('esal')}
              className={`px-4 py-2 rounded-lg transition-all ${
                vista === 'esal'
                  ? 'bg-stone-900 text-white font-bold shadow-sm'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-300/60 font-semibold'
              }`}
            >
              ESAL en MiPyme ($90.000M)
            </button>
            <button
              onClick={() => setVista('embudo')}
              className={`px-4 py-2 rounded-lg transition-all ${
                vista === 'embudo'
                  ? 'bg-stone-900 text-white font-bold shadow-sm'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-300/60 font-semibold'
              }`}
            >
              Embudo Mínima Cuantía (97.5%)
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {vista === 'esal'
            ? "El artículo 12 de la Ley 1150 de 2007 y el Decreto 1860 de 2021 condicionan las convocatorias limitadas a MiPyme exclusivamente a empresas comerciales con ánimo de lucro. Sin embargo, 401 Fundaciones y Asociaciones fueron habilitadas bajo esta reserva mercantil."
            : "La mayor vía de adjudicación de los contratistas atípicos no fueron las licitaciones públicas abiertas: el 97,45% de sus contratos se tramitaron por Mínima Cuantía con una tasa de único oferente del 83,15%."}
        </p>
      </div>

      {/* 2. Visualización Gráfica: Embudo o Desglose ESAL (Sin duplicar la nota metodológica) */}
      <div className="my-4 p-5 sm:p-6 bg-stone-50 rounded-xl border border-stone-200">
        {vista === 'esal' ? (
          /* Vista 1: Patología Regulatoria ESAL */
          <div className="space-y-4">
            <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-rose-100 text-rose-700 shrink-0 mt-0.5">
                <Ban className="w-5 h-5" />
              </div>
              <div className="text-xs space-y-1">
                <strong className="text-rose-900 font-serif text-sm block">
                  Incompatibilidad Jurídica: ESAL en Reservas Mercantiles MiPyme
                </strong>
                <p className="text-stone-700 leading-relaxed">
                  Las personas jurídicas sin ánimo de lucro carecen de naturaleza comercial y no reparten utilidades. Pese a esta restricción legal expresa, se registraron 1.037 contratos adjudicados bajo la etiqueta formal <code className="font-mono bg-rose-200/60 px-1 py-0.5 rounded text-rose-900 font-bold">EsMiPyme == 1</code>.
                </p>
              </div>
            </div>

            {/* Tarjetas Cuantitativas Claras */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
                <span className="text-[11px] font-mono uppercase text-stone-500">Contratos Incompatibles</span>
                <div className="text-2xl font-bold font-serif text-rose-800 mt-1">1.037</div>
                <span className="text-[11px] text-stone-500">Adjudicaciones bajo reserva</span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
                <span className="text-[11px] font-mono uppercase text-stone-500">Monto Comprometido</span>
                <div className="text-2xl font-bold font-serif text-rose-800 mt-1">$90.034M</div>
                <span className="text-[11px] text-stone-500">Total en pesos colombianos</span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
                <span className="text-[11px] font-mono uppercase text-stone-500">Entidades Involucradas</span>
                <div className="text-2xl font-bold font-serif text-stone-900 mt-1">401</div>
                <span className="text-[11px] text-stone-500">Fundaciones y Asociaciones</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border border-stone-200 text-xs flex justify-between items-center font-mono">
              <span className="text-stone-600">Tasa de adjudicación con único proponente en este grupo:</span>
              <strong className="text-rose-700 text-sm font-bold">42,24%</strong>
            </div>
          </div>
        ) : (
          /* Vista 2: El Gran Embudo de Mínima Cuantía */
          <div className="space-y-4">
            <div className="text-xs text-stone-500 font-mono mb-2">
              Distribución modal de los 20.932 contratos del grupo atípico:
            </div>

            {/* Embudo Visual Proporcional */}
            <div className="space-y-3">
              <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-bold text-rose-900 font-serif text-sm">
                    1. Mínima Cuantía (El Procedimiento Predominante)
                  </span>
                  <span className="font-mono font-bold text-rose-800 text-sm">
                    20.399 contratos (97,45%)
                  </span>
                </div>
                <div className="w-full h-3.5 bg-rose-200 rounded-full overflow-hidden p-0.5">
                  <div className="h-full bg-rose-600 rounded-full" style={{ width: '97.45%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-rose-800 font-mono mt-2">
                  <span>Monto Total: $827.388 Millones</span>
                  <span>Tasa Único Oferente: 83,15%</span>
                </div>
              </div>

              <div className="p-3 bg-white border border-stone-200 rounded-xl">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-700">2. Selección Abreviada Menor Cuantía</span>
                  <span className="font-mono text-stone-600">307 contratos (1,47%)</span>
                </div>
                <div className="w-full h-2.5 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-500 rounded-full" style={{ width: '1.47%' }} />
                </div>
              </div>

              <div className="p-3 bg-white border border-stone-200 rounded-xl">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-700">3. Concurso de Méritos y Otras Modalidades</span>
                  <span className="font-mono text-stone-600">226 contratos (1,08%)</span>
                </div>
                <div className="w-full h-2.5 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-400 rounded-full" style={{ width: '1.08%' }} />
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed pt-1">
              Al tramitarse predominantemente por debajo de los topes de menor cuantía, los contratos eluden requisitos técnicos más exigentes y esquemas ordinarios de puja pública.
            </p>
          </div>
        )}
      </div>

      {/* 3. Indicadores de Síntesis */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Mínima Cuantía</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">97.45%</div>
          <span className="text-[11px] text-stone-500">20.399 de 20.932 contratos</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Único Oferente</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">83.15%</div>
          <span className="text-[11px] text-rose-900">En el segmento atípico</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Desviación a ESAL</span>
          <div className="text-xl font-bold font-serif text-slate-800 mt-0.5">$90.034M</div>
          <span className="text-[11px] text-stone-500">En reservas comerciales</span>
        </div>
      </div>
    </div>
  );
}
