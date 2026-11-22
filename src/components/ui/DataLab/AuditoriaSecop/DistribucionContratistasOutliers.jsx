"use client";
import React, { useState } from 'react';

export default function DistribucionContratistasOutliers() {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Puntos clave de contratistas atípicos emblemáticos en el extremo derecho de la cola larga
  const outliersPins = [
    {
      id: 'manantial',
      nombre: "Asociación M******* d* V***",
      nit: "810.004.***-*",
      contratos: 107,
      municipio: "Valle del Cauca",
      cx: 475,
      cy: 200,
      labelY: 135,
      valor: "$1.450 M"
    },
    {
      id: 'emnova',
      nombre: "Sociedad E****** SAS",
      nit: "901.122.***-*",
      contratos: 112,
      municipio: "Arauca",
      cx: 535,
      cy: 198,
      labelY: 85,
      valor: "$4.251 M"
    },
    {
      id: 'fudeicop',
      nombre: "Fundación F********",
      nit: "901.047.***-*",
      contratos: 140,
      municipio: "Antioquia",
      cx: 615,
      cy: 195,
      labelY: 135,
      valor: "$5.120 M"
    }
  ];

  return (
    <div className="w-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-600"></span>
              Análisis de Densidad Poblacional (Asimetría Positiva)
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              Distribución de Densidad (Cola Larga) y Fuga Atípica
            </h3>
          </div>

          <span className="text-xs font-mono text-stone-500 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
            N = 49.434 contratistas únicos
          </span>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          En un mercado competitivo, la distribución de contratos por proveedor es altamente asimétrica y acotada en la base: el 74,4% gana entre 1 y 3 contratos. Sin embargo, el umbral robusto <strong>Z_MAD &gt; 3,5 (K ≥ 8 contratos)</strong> aísla a <strong>2.994 contratistas atípicos</strong> que acumulan 20.932 adjudicaciones, con un extremo severo en la cola derecha que supera los 40, 100 y hasta 140 contratos.
        </p>
      </div>

      {/* 2. Visualización Gráfica: Distribución de Densidad de Cola Larga */}
      <div className="my-4 relative bg-stone-50 rounded-xl p-4 sm:p-5 border border-stone-200 overflow-hidden">
        
        {/* Leyenda Superior Integrada */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 mb-3 px-1">
          <div className="flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-sm bg-emerald-500/30 border border-emerald-600"></span>
              Distribución Regular (1 a 7 contratos)
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-sm bg-rose-500/40 border border-rose-600"></span>
              Zona Atípica (Z_MAD &gt; 3,5 | K ≥ 8)
            </span>
          </div>
          <span className="font-mono text-[11px] text-stone-500">
            Extremo de la cola: 40 a 140+ contratos
          </span>
        </div>

        {/* Gráfico SVG de Distribución de Densidad (Cola Larga) */}
        <div className="relative w-full aspect-[2.5/1] max-h-[270px]">
          <svg viewBox="0 0 700 240" className="w-full h-full overflow-visible">
            <defs>
              {/* Gradiente para la masa central */}
              <linearGradient id="gradNormal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
              </linearGradient>

              {/* Gradiente para la cola de anomalía */}
              <linearGradient id="gradOutlier" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e11d48" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0.10" />
              </linearGradient>

              <filter id="pinShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Cuadrícula de fondo sutil */}
            <line x1="40" y1="210" x2="680" y2="210" stroke="#d6d3d1" strokeWidth="1.5" />
            <line x1="40" y1="160" x2="680" y2="160" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="40" y1="110" x2="680" y2="110" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="40" y1="60" x2="680" y2="60" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />

            {/* 1. MASA REGULAR (1 a 7 contratos) */}
            <path
              d="M 50 210 
                 C 70 200, 85 45, 110 35 
                 C 135 25, 150 70, 180 130 
                 C 210 175, 260 195, 330 205
                 L 330 210 Z"
              fill="url(#gradNormal)"
            />
            <path
              d="M 50 210 
                 C 70 200, 85 45, 110 35 
                 C 135 25, 150 70, 180 130 
                 C 210 175, 260 195, 330 205"
              fill="none"
              stroke="#059669"
              strokeWidth="2.5"
            />

            {/* 2. COLA LARGA ATÍPICA (Z_MAD > 3,5 | K >= 8 hasta 140+ contratos) */}
            <path
              d="M 330 205 
                 C 400 200, 480 196, 550 195 
                 C 585 195, 615 200, 635 210
                 L 635 210 L 330 210 Z"
              fill="url(#gradOutlier)"
            />
            <path
              d="M 330 205 
                 C 400 200, 480 196, 550 195 
                 C 585 195, 615 200, 635 210"
              fill="none"
              stroke="#e11d48"
              strokeWidth="2.5"
            />

            {/* Línea divisoria de Umbral Robusto: Z_MAD > 3,5 (K >= 8) */}
            <line
              x1="330" y1="30" x2="330" y2="210"
              stroke="#e11d48"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <text x="335" y="45" fill="#be123c" fontSize="10" fontWeight="bold" fontFamily="monospace">
              Umbral Z_MAD &gt; 3,5
            </text>
            <text x="335" y="58" fill="#78716c" fontSize="9">
              (K ≥ 8 contratos acumulados)
            </text>

            {/* Marcador Moda / Mediana Natural */}
            <line x1="110" y1="8" x2="110" y2="210" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="110" cy="35" r="4" fill="#059669" />
            <text x="115" y="14" fill="#065f46" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              Moda: 1–2 Contratos
            </text>
            <text x="115" y="26" fill="#78716c" fontSize="9">
              (61,1% de proveedores)
            </text>

            {/* Puntos de casos extremos en la cola derecha */}
            {outliersPins.map((pin) => (
              <g
                key={pin.id}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredPoint(pin)}
                onMouseLeave={() => setHoveredPoint(null)}
              >
                <circle
                  cx={pin.cx}
                  cy={pin.cy}
                  r="5"
                  fill="#e11d48"
                  stroke="#ffffff"
                  strokeWidth="2"
                  filter="url(#pinShadow)"
                  className="transition-transform group-hover:scale-125"
                />

                <line
                  x1={pin.cx}
                  y1={pin.cy}
                  x2={pin.cx}
                  y2={pin.labelY + 16}
                  stroke="#e11d48"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />

                <rect
                  x={pin.cx - 38}
                  y={pin.labelY}
                  width="76"
                  height="20"
                  rx="5"
                  fill="#ffffff"
                  stroke="#e11d48"
                  strokeWidth="1.2"
                  filter="url(#pinShadow)"
                />
                <text
                  x={pin.cx}
                  y={pin.labelY + 14}
                  textAnchor="middle"
                  fill="#be123c"
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {pin.contratos} contr.
                </text>
              </g>
            ))}

            {/* Eje X (Escala no lineal ilustrativa de la cola larga) */}
            <text x="50" y="226" fill="#78716c" fontSize="10" textAnchor="middle">1</text>
            <text x="110" y="226" fill="#065f46" fontSize="10" fontWeight="bold" textAnchor="middle">2 (Med.)</text>
            <text x="200" y="226" fill="#78716c" fontSize="10" textAnchor="middle">3</text>
            <text x="330" y="226" fill="#be123c" fontSize="10" fontWeight="bold" textAnchor="middle">8 (Z&gt;3,5)</text>
            <text x="410" y="226" fill="#78716c" fontSize="10" textAnchor="middle">40</text>
            <text x="475" y="226" fill="#78716c" fontSize="10" textAnchor="middle">107</text>
            <text x="535" y="226" fill="#78716c" fontSize="10" textAnchor="middle">112</text>
            <text x="595" y="226" fill="#78716c" fontSize="10" textAnchor="middle">140+</text>
            <text x="685" y="226" fill="#78716c" fontSize="10" fontWeight="bold" textAnchor="end">Contratos →</text>
          </svg>
        </div>

        {/* Tooltip informativo al pasar el cursor sobre un pin */}
        {hoveredPoint && (
          <div className="mt-3 p-3 bg-white border border-rose-200 rounded-xl shadow-md flex items-center justify-between text-xs animate-fadeIn">
            <div>
              <span className="font-bold text-rose-800 text-sm font-serif">{hoveredPoint.nombre}</span>
              <span className="text-stone-500 ml-2 font-mono">NIT: {hoveredPoint.nit}</span>
              <div className="text-[11px] text-stone-600 mt-0.5">
                Jurisdicción Territorial: <strong className="text-stone-800">{hoveredPoint.municipio}</strong>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold font-mono">
                {hoveredPoint.contratos} Contratos
              </span>
              <div className="text-[11px] text-stone-600 font-mono mt-0.5 font-bold text-emerald-800">
                Valor Total: {hoveredPoint.valor}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Métricas Comparativas del Desequilibrio */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500 tracking-wider">Base Natural</span>
          <div className="text-xl font-bold font-serif text-emerald-800 mt-0.5">74,4%</div>
          <p className="text-[11px] text-stone-600 mt-1">
            36.780 contratistas ganan entre 1 y 3 contratos en 5 años.
          </p>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500 tracking-wider">Zona de Alarma</span>
          <div className="text-xl font-bold font-serif text-amber-800 mt-0.5">Z_MAD &gt; 3,5</div>
          <p className="text-[11px] text-stone-600 mt-1">
            Corte matemático en K ≥ 8 contratos (Mediana = 2,0; MAD = 1,0).
          </p>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 tracking-wider font-bold">Captura en la Cola</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">$938.361 M</div>
          <p className="text-[11px] text-rose-950 mt-1 font-medium">
            2.994 atípicos concentran 20.932 adjudicaciones.
          </p>
        </div>
      </div>
    </div>
  );
}
