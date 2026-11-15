"use client";
import React, { useState } from 'react';
import { Target, MapPin, Building, ShieldAlert, Award } from 'lucide-react';

export default function ScatterPlotIMIL() {
  const [casoSeleccionado, setCasoSeleccionado] = useState('manantial');

  const casosEmblematicos = {
    manantial: {
      nit: "810.004.***-*",
      labelBoton: "Caso A (107 contr.)",
      nombre: "Asociación M******* d* V***",
      tipo: "Entidad Sin Ánimo de Lucro (ESAL)",
      contratos: 107,
      monto: "$1.450 Millones",
      imil: 1.00,
      imilLabel: "100.0% Cautivo (IMIL = 1.00)",
      unicoOferente: "86.0%",
      sinAhorro: "90.7%",
      entidad: "Alcaldía Municipal A",
      municipio: "Valle del Cauca",
      modalidadDominante: "100% Mínima Cuantía",
      cx: 410,
      cy: 50,
      badgeY: 26
    },
    emnova: {
      nit: "901.122.***-*",
      labelBoton: "Caso B (112 contr.)",
      nombre: "Sociedad E****** SAS",
      tipo: "Sociedad Mercantil (SAS)",
      contratos: 112,
      monto: "$4.251 Millones",
      imil: 0.99,
      imilLabel: "99.1% Cautivo (IMIL = 0.99)",
      unicoOferente: "78.6%",
      sinAhorro: "84.8%",
      entidad: "Alcaldía Municipal B",
      municipio: "Arauca",
      modalidadDominante: "87.5% Limitado a MiPyme",
      cx: 480,
      cy: 80,
      badgeY: 56
    },
    amicol: {
      nit: "900.945.***-*",
      labelBoton: "Caso C (112 contr.)",
      nombre: "Multiservicios A***** SAS",
      tipo: "Sociedad Mercantil (SAS)",
      contratos: 112,
      monto: "$4.194 Millones",
      imil: 0.82,
      imilLabel: "82.1% Cautivo (IMIL = 0.82)",
      unicoOferente: "73.2%",
      sinAhorro: "77.7%",
      entidad: "Alcaldía Municipal C",
      municipio: "Antioquia",
      modalidadDominante: "92.0% Mínima Cuantía",
      cx: 545,
      cy: 115,
      badgeY: 91
    },
    fudeicop: {
      nit: "901.047.***-*",
      labelBoton: "Caso D (140 contr.)",
      nombre: "Fundación F********",
      tipo: "Entidad Sin Ánimo de Lucro (ESAL)",
      contratos: 140,
      monto: "$5.120 Millones",
      imil: 0.97,
      imilLabel: "97.1% Cautivo (IMIL = 0.97)",
      unicoOferente: "76.4%",
      sinAhorro: "82.1%",
      entidad: "Alcaldía Municipal D",
      municipio: "Antioquia",
      modalidadDominante: "97.9% Mínima Cuantía",
      cx: 610,
      cy: 60,
      badgeY: 36
    }
  };

  const caso = casosEmblematicos[casoSeleccionado];

  return (
    <div className="w-full flex flex-col justify-between p-6 sm:p-8 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              Índice de Monopolio Institucional Local (IMIL)
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              El Negocio Cautivo y la Concentración Municipal
            </h3>
          </div>

          {/* Selector de los 4 Casos con Alto Contraste Visible (Sin fondos blancos vacíos) */}
          <div className="flex flex-wrap gap-2">
            {Object.keys(casosEmblematicos).map((k) => {
              const isSelected = casoSeleccionado === k;
              return (
                <button
                  key={k}
                  onClick={() => setCasoSeleccionado(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                      : 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
                  }`}
                >
                  {casosEmblematicos[k].labelBoton}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          El Índice IMIL mide la proporción de contratos que un proveedor gana en un solo despacho municipal. Cuando el IMIL supera el 80% y el volumen es alto, el contratista no compite en el mercado nacional: opera como un proveedor cautivo.
        </p>
      </div>

      {/* 2. Dispersión 2D (Scatter Plot) Editorial en SVG Espacioso */}
      <div className="my-4 p-4 sm:p-6 bg-stone-50 rounded-xl border border-stone-200 relative">
        <div className="flex justify-between items-center text-xs text-stone-500 mb-3 font-mono">
          <span>Dispersión: Volumen de Contratos vs Índice IMIL</span>
          <span className="text-rose-700 font-bold">Umbral de Cautividad: IMIL ≥ 0.80</span>
        </div>

        <div className="w-full aspect-[2.6/1] max-h-[240px]">
          <svg viewBox="0 0 680 230" className="w-full h-full overflow-visible">
            {/* Fondo Cuadrante Crítico */}
            <rect x="250" y="20" width="415" height="110" fill="#fee2e2" opacity="0.45" rx="6" />
            
            {/* Marca de la Zona colocada en la esquina inferior derecha para no solapar los puntos */}
            <text x="655" y="122" textAnchor="end" fill="#be123c" fontSize="9" fontWeight="bold" fontFamily="monospace">
              ZONA DE MONOPOLIO LOCAL (IMIL ≥ 0.80)
            </text>

            {/* Ejes */}
            <line x1="50" y1="200" x2="665" y2="200" stroke="#a8a29e" strokeWidth="1.5" />
            <line x1="50" y1="20" x2="50" y2="200" stroke="#a8a29e" strokeWidth="1.5" />

            {/* Línea divisoria IMIL = 0.80 */}
            <line x1="50" y1="130" x2="665" y2="130" stroke="#e11d48" strokeWidth="1" strokeDasharray="4 4" />
            <text x="55" y="125" fill="#e11d48" fontSize="9" fontWeight="bold">IMIL = 0.80</text>

            {/* Nube de puntos de mercado competitivo (bajo IMIL y pocos contratos) */}
            {Array.from({ length: 45 }).map((_, i) => {
              const cx = 60 + (i * 3.8) + (Math.sin(i * 2) * 12);
              const cy = 145 + (Math.cos(i * 1.8) * 40);
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={Math.min(195, Math.max(135, cy))}
                  r="2.5"
                  fill="#94a3b8"
                  opacity="0.4"
                />
              );
            })}

            {/* Nube de contratistas atípicos dispersos en la zona crítica */}
            {Array.from({ length: 18 }).map((_, i) => {
              const cx = 270 + (i * 19) + (Math.sin(i * 10) * 12);
              const cy = 40 + (Math.cos(i * 1.5) * 30);
              return (
                <circle
                  key={`red-${i}`}
                  cx={cx}
                  cy={Math.min(115, Math.max(30, cy))}
                  r="3.5"
                  fill="#f43f5e"
                  opacity="0.3"
                />
              );
            })}

            {/* Los 4 Casos Emblemáticos con Ubicaciones y Etiquetas Descongestionadas */}
            {Object.keys(casosEmblematicos).map((k) => {
              const c = casosEmblematicos[k];
              const isSelected = casoSeleccionado === k;
              return (
                <g 
                  key={k} 
                  className="cursor-pointer group"
                  onClick={() => setCasoSeleccionado(k)}
                >
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={isSelected ? "8" : "5.5"}
                    fill={isSelected ? "#be123c" : "#e11d48"}
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="transition-transform group-hover:scale-125"
                  />
                  
                  {/* Etiqueta limpia encima del punto con altura dedicada */}
                  <rect
                    x={c.cx - 38}
                    y={c.badgeY}
                    width="76"
                    height="18"
                    rx="4"
                    fill={isSelected ? "#be123c" : "#ffffff"}
                    stroke={isSelected ? "#be123c" : "#e11d48"}
                    strokeWidth="1.2"
                  />
                  <text
                    x={c.cx}
                    y={c.badgeY + 13}
                    textAnchor="middle"
                    fill={isSelected ? "#ffffff" : "#be123c"}
                    fontSize="9.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {c.contratos} contr.
                  </text>
                </g>
              );
            })}

            {/* Eje X */}
            <text x="50" y="215" fill="#78716c" fontSize="10" textAnchor="middle">0</text>
            <text x="250" y="215" fill="#78716c" fontSize="10" textAnchor="middle">40</text>
            <text x="450" y="215" fill="#78716c" fontSize="10" textAnchor="middle">100</text>
            <text x="650" y="215" fill="#78716c" fontSize="10" textAnchor="end">140+ Contratos →</text>

            {/* Eje Y */}
            <text x="45" y="195" fill="#78716c" fontSize="9" textAnchor="end">0.0</text>
            <text x="45" y="150" fill="#78716c" fontSize="9" textAnchor="end">0.5</text>
            <text x="45" y="130" fill="#be123c" fontSize="9" fontWeight="bold" textAnchor="end">0.8</text>
            <text x="45" y="35" fill="#78716c" fontSize="9" textAnchor="end">1.0 IMIL</text>
          </svg>
        </div>

        {/* Ficha Pericial del Caso Seleccionado */}
        <div className="mt-3 p-4 bg-white rounded-xl border border-stone-200 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
            <div>
              <span className="text-sm font-bold text-stone-900 font-serif mr-2">{caso.nombre}</span>
              <span className="text-xs text-stone-500 font-mono">NIT: {caso.nit} • {caso.tipo}</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono font-bold text-xs">
              {caso.imilLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-xs">
            <div>
              <span className="text-stone-500 block">Despacho Comprador:</span>
              <strong className="text-stone-900">{caso.entidad}</strong>
              <div className="text-[11px] text-stone-500">{caso.municipio}</div>
            </div>
            <div>
              <span className="text-stone-500 block">Volumen y Monto:</span>
              <strong className="text-stone-900">{caso.contratos} Contratos</strong>
              <div className="text-[11px] text-emerald-800 font-mono font-bold">{caso.monto}</div>
            </div>
            <div>
              <span className="text-stone-500 block">Tasa Único Oferente:</span>
              <strong className="text-rose-700 font-mono text-sm">{caso.unicoOferente}</strong>
              <div className="text-[11px] text-stone-500">Sin competencia</div>
            </div>
            <div>
              <span className="text-stone-500 block">Modalidad Clave:</span>
              <strong className="text-stone-900">{caso.modalidadDominante}</strong>
              <div className="text-[11px] text-stone-500">{caso.sinAhorro} al 100% de tope</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Indicadores del Acto */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Grupo en Alarma</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">2.994</div>
          <span className="text-[11px] text-stone-500">Proveedores en nivel atípico</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Umbral IMIL</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">≥ 0.80</div>
          <span className="text-[11px] text-rose-900">Concentración en 1 alcaldía</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Concentración Extrema</span>
          <div className="text-xl font-bold font-serif text-slate-800 mt-0.5">IMIL = 1.00</div>
          <span className="text-[11px] text-stone-500">107 contratos con 1 despacho</span>
        </div>
      </div>
    </div>
  );
}
