"use client";
import React, { useState } from 'react';
import { Target, MapPin, Building, ShieldAlert, Award } from 'lucide-react';

export default function ScatterPlotIMIL() {
  const [casoSeleccionado, setCasoSeleccionado] = useState('manantial');

  const casosEmblematicos = {
    manantial: {
      nit: "8100048120",
      nombre: "Asociación Manantial de Vida",
      tipo: "Entidad Sin Ánimo de Lucro (ESAL)",
      contratos: 107,
      monto: "$1.450.749.928 COP",
      imil: 1.00,
      imilLabel: "100.0% Cautivo",
      unicoOferente: "86.0%",
      sinAhorro: "90.7%",
      entidad: "Alcaldía de Caicedonia",
      municipio: "Caicedonia, Valle del Cauca",
      modalidadDominante: "100% Mínima Cuantía",
      color: "border-rose-500 bg-rose-500/10 text-rose-300"
    },
    emnova: {
      nit: "9011222230",
      nombre: "EM-NOVA SAS",
      tipo: "Sociedad Comercial (SAS)",
      contratos: 112,
      monto: "$4.251.652.613 COP",
      imil: 0.99,
      imilLabel: "99.1% Cautivo",
      unicoOferente: "78.6%",
      sinAhorro: "84.8%",
      entidad: "Alcaldía de Cravo Norte",
      municipio: "Cravo Norte, Arauca",
      modalidadDominante: "87.5% Limitado a MiPyme",
      color: "border-amber-500 bg-amber-500/10 text-amber-300"
    },
    fudeicop: {
      nit: "9010471880",
      nombre: "Fundación FUDEICOP",
      tipo: "Entidad Sin Ánimo de Lucro (ESAL)",
      contratos: 140,
      monto: "$5.120.399.265 COP",
      imil: 0.97,
      imilLabel: "97.1% Cautivo",
      unicoOferente: "76.4%",
      sinAhorro: "82.1%",
      entidad: "Municipio de Puerto Triunfo",
      municipio: "Puerto Triunfo, Antioquia",
      modalidadDominante: "91.4% Mínima Cuantía",
      color: "border-purple-500 bg-purple-500/10 text-purple-300"
    },
    amicol: {
      nit: "9009459720",
      nombre: "Multiservicios AMICOL SAS",
      tipo: "Sociedad Comercial (SAS)",
      contratos: 112,
      monto: "$2.914.337.134 COP",
      imil: 0.82,
      imilLabel: "82.1% Cautivo",
      unicoOferente: "73.2%",
      sinAhorro: "82.1%",
      entidad: "Municipio de El Bagre",
      municipio: "El Bagre, Antioquia",
      modalidadDominante: "100% Mínima Cuantía",
      color: "border-blue-500 bg-blue-500/10 text-blue-300"
    }
  };

  const caso = casosEmblematicos[casoSeleccionado];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
              <Target className="w-4 h-4" /> Monopolio Institucional • Acto 5
            </span>
            <h3 className="text-lg font-bold text-white mt-1">El Cliente Único (Índice IMIL)</h3>
          </div>

          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold self-start sm:self-auto">
            IMIL ≥ 0.80 (Zona Crítica)
          </span>
        </div>

        <p className="text-xs text-[#8b949e] mt-3">
          Selecciona un caso emblemático para inspeccionar su ficha de captura institucional:
        </p>

        {/* Selector de Casos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          {Object.entries(casosEmblematicos).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setCasoSeleccionado(key)}
              className={`p-2 rounded-xl text-xs text-left transition-all border ${
                casoSeleccionado === key
                  ? "bg-white/15 border-[#fca311] shadow text-white font-bold"
                  : "bg-black/30 border-white/5 text-[#8b949e] hover:bg-white/5"
              }`}
            >
              <div className="truncate font-mono text-[11px] text-[#fca311]">{item.imilLabel}</div>
              <div className="truncate text-white font-medium mt-0.5">{item.nombre.split(" ")[0]}...</div>
            </button>
          ))}
        </div>
      </div>

      {/* Ficha Forense del Caso Seleccionado */}
      <div className={`my-4 p-4 rounded-xl border ${caso.color}`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-black/40 text-white font-semibold">
              NIT: {caso.nit}
            </span>
            <h4 className="text-base font-bold text-white mt-1.5">{caso.nombre}</h4>
            <p className="text-xs opacity-80">{caso.tipo}</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black font-mono text-white">{caso.imilLabel}</span>
            <p className="text-[10px] uppercase font-mono tracking-wider opacity-75">Índice IMIL</p>
          </div>
        </div>

        {/* Métricas del Caso */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
          <div>
            <span className="text-[#8b949e] text-[11px]">Contratos:</span>
            <div className="font-bold text-white font-mono mt-0.5">{caso.contratos}</div>
          </div>
          <div>
            <span className="text-[#8b949e] text-[11px]">Facturación:</span>
            <div className="font-bold text-white font-mono mt-0.5">{caso.monto.split(" ")[0]}</div>
          </div>
          <div>
            <span className="text-[#8b949e] text-[11px]">Único Oferente:</span>
            <div className="font-bold text-rose-300 font-mono mt-0.5">{caso.unicoOferente}</div>
          </div>
          <div>
            <span className="text-[#8b949e] text-[11px]">Al Tope (100%):</span>
            <div className="font-bold text-amber-300 font-mono mt-0.5">{caso.sinAhorro}</div>
          </div>
        </div>
      </div>

      {/* Entidad Concentradora */}
      <div className="p-3 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <Building className="w-4 h-4 text-[#fca311]" />
          <div>
            <span className="text-[#8b949e] text-[11px]">Despacho Concentrador:</span>
            <p className="text-white font-bold">{caso.entidad}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#8b949e]">
          <MapPin className="w-3.5 h-3.5" />
          <span>{caso.municipio}</span>
        </div>
      </div>
    </div>
  );
}

