"use client";
import React, { useState } from 'react';
import { Users, UserX, MapPin, TrendingDown, HelpCircle } from 'lucide-react';

export default function GraficoConcurrenciaDesplome() {
  const [modalidadSeleccionada, setModalidadSeleccionada] = useState('meritos');

  const datosPorModalidad = {
    meritos: {
      nombre: "Concurso de Méritos",
      metricaPrincipal: "Promedio de Oferentes por Proceso",
      abiertoValor: 10.75,
      abiertoLabel: "10.75 Oferentes",
      mipymeValor: 5.42,
      mipymeLabel: "5.42 Oferentes",
      desplomePct: "-49.6%",
      interpretacion: "La competencia real se corta a la mitad cuando se limita a MiPymes locales.",
      unicoOferenteAbierto: "14.59%",
      unicoOferenteMiPyme: "21.47%"
    },
    minima: {
      nombre: "Mínima Cuantía",
      metricaPrincipal: "Tasa de Adjudicación con Único Oferente",
      abiertoValor: 34.16,
      abiertoLabel: "34.16% Único Oferente",
      mipymeValor: 37.48,
      mipymeLabel: "37.48% Único Oferente",
      desplomePct: "+3.32 pp",
      interpretacion: "En casi 4 de cada 10 procesos de Mínima Cuantía solo llega una empresa a la mesa.",
      promedioOferentesAbierto: "3.24",
      promedioOferentesMiPyme: "3.37"
    },
    abreviada: {
      nombre: "Selección Abreviada Menor Cuantía",
      metricaPrincipal: "Promedio de Oferentes y Único Proponente",
      abiertoValor: 3.19,
      abiertoLabel: "3.19 Oferentes",
      mipymeValor: 2.84,
      mipymeLabel: "2.84 Oferentes",
      desplomePct: "-11.0%",
      interpretacion: "La tasa de único proponente salta del 13.78% en abiertos al 17.01% en MiPymes.",
      unicoOferenteAbierto: "13.78%",
      unicoOferenteMiPyme: "17.01%"
    }
  };

  const actual = datosPorModalidad[modalidadSeleccionada];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado y Selector de Modalidad */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
              <Users className="w-4 h-4" /> Desplome de Concurrencia • Acto 2
            </span>
            <h3 className="text-lg font-bold text-white mt-1">La Cancha Vacía</h3>
          </div>

          {/* Selector de Modalidad */}
          <div className="flex items-center gap-1 bg-[#0d1117] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setModalidadSeleccionada('meritos')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                modalidadSeleccionada === 'meritos'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Concurso de Méritos
            </button>
            <button
              onClick={() => setModalidadSeleccionada('minima')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                modalidadSeleccionada === 'minima'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Mínima Cuantía
            </button>
            <button
              onClick={() => setModalidadSeleccionada('abreviada')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                modalidadSeleccionada === 'abreviada'
                  ? "bg-[#fca311] text-[#0d1117] font-bold shadow"
                  : "text-[#8b949e] hover:text-white"
              }`}
            >
              Sel. Abreviada
            </button>
          </div>
        </div>

        {/* Título de la Métrica */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[#8b949e]">Comparativa de Concurrencia:</p>
          <span className="text-xs font-mono text-rose-400 font-bold flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" /> Caída Significativa ({actual.desplomePct})
          </span>
        </div>
      </div>

      {/* Gráfico Visual Comparativo de Barras */}
      <div className="my-6 space-y-5">
        {/* Barra 1: Proceso Abierto */}
        <div>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Proceso Abierto (Competencia Plena)
            </span>
            <span className="font-mono text-white font-bold">{actual.abiertoLabel}</span>
          </div>
          <div className="w-full h-8 bg-black/40 rounded-xl overflow-hidden p-1 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-lg transition-all duration-700 flex items-center justify-end px-3 text-xs font-bold text-black"
              style={{
                width: modalidadSeleccionada === 'meritos' ? '95%' : (modalidadSeleccionada === 'minima' ? '70%' : '80%')
              }}
            >
              Base Abierta
            </div>
          </div>
        </div>

        {/* Barra 2: Proceso Limitado a MiPyme */}
        <div>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-amber-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span> Limitado a MiPyme (Reserva Legal)
            </span>
            <span className="font-mono text-white font-bold">{actual.mipymeLabel}</span>
          </div>
          <div className="w-full h-8 bg-black/40 rounded-xl overflow-hidden p-1 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-rose-400 rounded-lg transition-all duration-700 flex items-center justify-end px-3 text-xs font-bold text-[#0d1117]"
              style={{
                width: modalidadSeleccionada === 'meritos' ? '48%' : (modalidadSeleccionada === 'minima' ? '78%' : '71%')
              }}
            >
              Cancha Cerrada
            </div>
          </div>
        </div>
      </div>

      {/* Tarjeta de Hallazgo Territorial: Municipios 4, 5 y 6 */}
      <div className="p-3.5 bg-rose-500/10 rounded-xl border border-rose-500/20 text-xs">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">
              El Efecto Crítico en Territorios Vulnerables (Ley 617)
            </span>
            <p className="text-[#c9d1d9] mt-0.5 leading-relaxed">
              En municipios de 4ª, 5ª y 6ª categoría, el riesgo de que una convocatoria termine en <strong className="text-rose-300">un solo proponente se incrementa en +133,4%</strong> (<code className="bg-black/30 px-1 py-0.5 rounded text-rose-300">OR = 2.3344</code>, <code className="text-xs">p &lt; 10⁻³⁰⁰</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

