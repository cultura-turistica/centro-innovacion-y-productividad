"use client";
import React, { useState } from 'react';
import { Users, MapPin } from 'lucide-react';

export default function GraficoConcurrenciaDesplome() {
  const [modalidadSeleccionada, setModalidadSeleccionada] = useState('meritos');

  const datosPorModalidad = {
    meritos: {
      nombre: "Concurso de Méritos",
      abiertoValor: "10,75",
      abiertoLabel: "10,75 oferentes promedio",
      abiertoWidthClass: "w-[95%]",
      mipymeValor: "5,42",
      mipymeLabel: "5,42 oferentes promedio",
      mipymeWidthClass: "w-[48%]",
      cambio: "-49,6% en concurrencia",
      tipoCambio: "caida",
      interpretacion: "En convocatorias abiertas se presentan más de 10 propuestas de ingeniería y consultoría. Al limitarse a MiPymes, la competencia se corta a la mitad.",
      unicoAbierto: "14,6%",
      unicoMiPyme: "21,5%"
    },
    minima: {
      nombre: "Mínima Cuantía",
      abiertoValor: "34,16%",
      abiertoLabel: "34,16% con único oferente",
      abiertoWidthClass: "w-[68%]",
      mipymeValor: "37,48%",
      mipymeLabel: "37,48% con único oferente",
      mipymeWidthClass: "w-[75%]",
      cambio: "+3,32 pp más soledad",
      tipoCambio: "alza_riesgo",
      interpretacion: "Sobre el total de convocatorias de Mínima Cuantía (incluyendo desiertos en el denominador), el cerramiento eleva la tasa de único proponente de 34,16% a 37,48%.",
      unicoAbierto: "34,16%",
      unicoMiPyme: "37,48%"
    },
    abreviada: {
      nombre: "Selección Abreviada Menor Cuantía",
      abiertoValor: "3,19",
      abiertoLabel: "3,19 oferentes promedio",
      abiertoWidthClass: "w-[64%]",
      mipymeValor: "2,84",
      mipymeLabel: "2,84 oferentes promedio",
      mipymeWidthClass: "w-[57%]",
      cambio: "-11,0% en oferentes",
      tipoCambio: "caida",
      interpretacion: "El riesgo de que una obra quede en manos de un único proponente se eleva del 13,8% al 17,0% cuando se cierra la licitación.",
      unicoAbierto: "13,8%",
      unicoMiPyme: "17,0%"
    }
  };

  const actual = datosPorModalidad[modalidadSeleccionada];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial y Selector */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Desplome de la Concurrencia
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              La Cancha Vacía
            </h3>
          </div>

          {/* Selector de Modalidad */}
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-medium">
            <button
              type="button"
              aria-pressed={modalidadSeleccionada === 'meritos'}
              onClick={() => setModalidadSeleccionada('meritos')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modalidadSeleccionada === 'meritos' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Concurso Méritos
            </button>
            <button
              type="button"
              aria-pressed={modalidadSeleccionada === 'minima'}
              onClick={() => setModalidadSeleccionada('minima')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modalidadSeleccionada === 'minima' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Mínima Cuantía
            </button>
            <button
              type="button"
              aria-pressed={modalidadSeleccionada === 'abreviada'}
              onClick={() => setModalidadSeleccionada('abreviada')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modalidadSeleccionada === 'abreviada' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Sel. Abreviada
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {actual.interpretacion}
        </p>
      </div>

      {/* 2. Visualización Gráfica Comparativa */}
      <div className="my-4 p-5 bg-stone-50 rounded-xl border border-stone-200">
        <div className="flex justify-between items-center text-xs text-stone-500 mb-4 font-mono">
          <span>Comparativa: Abierto vs. Limitado a MiPyme</span>
          <span className="font-bold text-rose-700">{actual.cambio}</span>
        </div>

        {/* Barra 1: Proceso Abierto */}
        <div className="mb-5">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="font-medium text-stone-700 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
              Régimen Abierto (Sin limitación territorial)
            </span>
            <span className="font-mono font-bold text-stone-900 text-sm">
              {actual.abiertoLabel}
            </span>
          </div>
          <div className="w-full h-7 bg-stone-200 rounded-lg overflow-hidden p-0.5">
            <div
              className={`h-full bg-slate-700 rounded motion-safe:transition-all motion-safe:duration-700 flex items-center justify-end pr-2 ${actual.abiertoWidthClass}`}
            >
              <span className="text-[10px] text-white font-mono font-bold">
                {actual.abiertoValor}
              </span>
            </div>
          </div>
        </div>

        {/* Barra 2: Limitado a MiPyme */}
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="font-medium text-rose-900 flex items-center gap-1.5 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Limitado a MiPyme (Decreto 1860)
            </span>
            <span className="font-mono font-bold text-rose-800 text-sm">
              {actual.mipymeLabel}
            </span>
          </div>
          <div className="w-full h-7 bg-stone-200 rounded-lg overflow-hidden p-0.5">
            <div
              className={`h-full bg-rose-600 rounded motion-safe:transition-all motion-safe:duration-700 flex items-center justify-end pr-2 ${actual.mipymeWidthClass}`}
            >
              <span className="text-[10px] text-white font-mono font-bold">
                {actual.mipymeValor}
              </span>
            </div>
          </div>
        </div>

        {/* Tarjeta de Hallazgo Territorial Ley 617 (Interpretación rigurosa de Odds Ratio) */}
        <div className="mt-5 p-3.5 bg-amber-50 rounded-lg border border-amber-200 flex items-start gap-3">
          <div className="p-1 rounded bg-amber-100 text-amber-800 shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <strong className="text-amber-900 block font-serif text-sm">
              El Multiplicador en Municipios de 4ª, 5ª y 6ª Categoría
            </strong>
            <p className="text-stone-700 mt-1 leading-snug">
              En municipios de 4ª, 5ª y 6ª categoría, la razón de momios (Odds Ratio) de terminar con un único proponente <strong>se más que duplica (OR = 2,33)</strong> frente a las grandes capitales.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Indicadores de Evidencia */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Muestra Observada</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">310.126</div>
          <span className="text-[11px] text-stone-500">Convocatorias con oferentes</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Tasa Único Oferente</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">37,48%</div>
          <span className="text-[11px] text-rose-900">Mínima Cuantía MiPyme (total)</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Significancia</span>
          <div className="text-xl font-bold font-serif text-slate-800 mt-0.5">p &lt; 10⁻¹⁰</div>
          <span className="text-[11px] text-stone-500">t-Welch: t = -6,54</span>
        </div>
      </div>
    </div>
  );
}
