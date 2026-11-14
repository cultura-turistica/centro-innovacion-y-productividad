"use client";
import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Info, 
  Layers, 
  Sparkles,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export default function DistribucionContratistasOutliers() {
  const [activeHighlight, setActiveHighlight] = useState('todos'); // 'todos' | 'normal' | 'outliers'
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Puntos clave de contratistas atípicos emblemáticos en la cola derecha
  const outliersPins = [
    { id: 'fudeicop', nombre: "Fundación FUDEICOP", nit: "9010471880", contratos: 140, municipio: "Puerto Triunfo", cx: 620, cy: 195, valor: "$5.120M" },
    { id: 'emnova', nombre: "EM-NOVA SAS", nit: "9011222230", contratos: 112, municipio: "Cravo Norte", cx: 540, cy: 198, valor: "$3.480M" },
    { id: 'amicol', nombre: "Multiservicios AMICOL", nit: "9009459720", contratos: 112, municipio: "El Bagre", cx: 520, cy: 198, valor: "$4.190M" },
    { id: 'manantial', nombre: "Asociación Manantial de Vida", nit: "8100048120", contratos: 107, municipio: "Caicedonia", cx: 495, cy: 200, valor: "$2.910M" }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-rose-700 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
              Acto 04 • Análisis de Densidad Poblacional
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              La Campana de Gauss Rota y la Cola Anómala
            </h3>
          </div>

          {/* Filtros de la curva */}
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-medium">
            <button
              onClick={() => setActiveHighlight('todos')}
              className={`px-3 py-1 rounded-lg transition-all ${
                activeHighlight === 'todos' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Curva Completa
            </button>
            <button
              onClick={() => setActiveHighlight('normal')}
              className={`px-3 py-1 rounded-lg transition-all ${
                activeHighlight === 'normal' ? 'bg-emerald-700 text-white shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Cuerpo Normal (74.4%)
            </button>
            <button
              onClick={() => setActiveHighlight('outliers')}
              className={`px-3 py-1 rounded-lg transition-all ${
                activeHighlight === 'outliers' ? 'bg-rose-700 text-white shadow-sm font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Cola Crítica (2.994)
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          En un mercado competitivo, la distribución de contratos sigue una curva acotada: la inmensa mayoría gana 1 a 3 contratos y pierde otros. Pero en SECOP II, la campana se fractura: <strong>2.994 contratistas atípicos severos</strong> se fugan a la cola derecha acumulando contratos en serie.
        </p>
      </div>

      {/* 2. Visualización Gráfica: Curva de Gauss y Densidad Continua SVG */}
      <div className="my-4 relative bg-stone-50 rounded-xl p-4 border border-stone-200 overflow-hidden">
        
        {/* Leyenda Superior Integrada */}
        <div className="flex flex-wrap items-center justify-between text-xs text-stone-600 mb-2 px-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-sm bg-emerald-500/30 border border-emerald-600"></span>
              Distribución Regular (1 a 15 contratos)
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-sm bg-rose-500/40 border border-rose-600"></span>
              Zona Anómala Extrema (Z_MAD &gt; 3.5)
            </span>
          </div>
          <span className="font-mono text-[11px] text-stone-500">
            N = 49.434 contratistas
          </span>
        </div>

        {/* Gráfico SVG de la Campana */}
        <div className="relative w-full aspect-[2.4/1] max-h-[260px]">
          <svg viewBox="0 0 700 240" className="w-full h-full overflow-visible">
            <defs>
              {/* Gradiente para la masa central */}
              <linearGradient id="gradNormal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
              </linearGradient>

              {/* Gradiente para la cola de anomalía severa */}
              <linearGradient id="gradOutlier" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e11d48" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0.10" />
              </linearGradient>

              {/* Sombra suave para pines */}
              <filter id="pinShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
              </filter>
            </defs>

            {/* Cuadrícula de fondo sutil */}
            <line x1="40" y1="210" x2="680" y2="210" stroke="#d6d3d1" strokeWidth="1.5" />
            <line x1="40" y1="160" x2="680" y2="160" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="40" y1="110" x2="680" y2="110" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="40" y1="60" x2="680" y2="60" stroke="#e7e5e4" strokeWidth="1" strokeDasharray="3 3" />

            {/* 1. MASA CENTRAL NORMAL (0 a 40 contratos) */}
            <path
              d="M 50 210 
                 C 70 200, 85 45, 110 35 
                 C 135 25, 150 70, 180 130 
                 C 210 175, 260 195, 330 205
                 L 330 210 Z"
              fill="url(#gradNormal)"
              className={`transition-opacity duration-500 ${
                activeHighlight === 'outliers' ? 'opacity-20' : 'opacity-100'
              }`}
            />
            <path
              d="M 50 210 
                 C 70 200, 85 45, 110 35 
                 C 135 25, 150 70, 180 130 
                 C 210 175, 260 195, 330 205"
              fill="none"
              stroke="#059669"
              strokeWidth="2.5"
              className={`transition-opacity duration-500 ${
                activeHighlight === 'outliers' ? 'opacity-25' : 'opacity-100'
              }`}
            />

            {/* 2. COLA ANÓMALA EXTENDIDA (FAT TAIL) (Z_MAD > 3.5, 40 a 140+ contratos) */}
            <path
              d="M 330 205 
                 C 400 200, 480 196, 560 195 
                 C 600 195, 640 198, 675 208
                 L 675 210 L 330 210 Z"
              fill="url(#gradOutlier)"
              className={`transition-opacity duration-500 ${
                activeHighlight === 'normal' ? 'opacity-15' : 'opacity-100'
              }`}
            />
            <path
              d="M 330 205 
                 C 400 200, 480 196, 560 195 
                 C 600 195, 640 198, 675 208"
              fill="none"
              stroke="#e11d48"
              strokeWidth="3"
              strokeDasharray={activeHighlight === 'outliers' ? 'none' : 'none'}
              className={`transition-opacity duration-500 ${
                activeHighlight === 'normal' ? 'opacity-20' : 'opacity-100'
              }`}
            />

            {/* Línea divisoria de Umbral Forense: Z_MAD > 3.5 */}
            <line 
              x1="330" y1="30" x2="330" y2="210" 
              stroke="#e11d48" 
              strokeWidth="2" 
              strokeDasharray="4 4" 
            />
            <text x="335" y="45" fill="#be123c" fontSize="10" fontWeight="bold" fontFamily="monospace">
              Umbral Forense: Z_MAD &gt; 3.5
            </text>
            <text x="335" y="58" fill="#78716c" fontSize="9">
              (&gt; 40 contratos acumulados)
            </text>

            {/* Marcador Mediana Natural */}
            <line x1="110" y1="35" x2="110" y2="210" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="110" cy="35" r="4" fill="#059669" />
            <text x="115" y="48" fill="#065f46" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              Moda: 1-2 Contratos
            </text>
            <text x="115" y="60" fill="#78716c" fontSize="9">
              (61.1% de proveedores)
            </text>

            {/* Puntos de contratistas atípicos emblemáticos */}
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
                  className="transition-transform group-hover:scale-150"
                />
                <circle
                  cx={pin.cx}
                  cy={pin.cy}
                  r="10"
                  fill="#e11d48"
                  opacity="0.25"
                  className="animate-ping"
                />
                {/* Etiqueta vertical */}
                <line x1={pin.cx} y1={pin.cy} x2={pin.cx} y2={pin.cy - 30} stroke="#e11d48" strokeWidth="1" />
                <rect 
                  x={pin.cx - 35} 
                  y={pin.cy - 48} 
                  width="70" 
                  height="18" 
                  rx="4" 
                  fill="#ffffff" 
                  stroke="#e11d48" 
                  strokeWidth="1" 
                />
                <text 
                  x={pin.cx} 
                  y={pin.cy - 36} 
                  textAnchor="middle" 
                  fill="#be123c" 
                  fontSize="9" 
                  fontWeight="bold"
                >
                  {pin.contratos} contr.
                </text>
              </g>
            ))}

            {/* Eje X y marcas */}
            <text x="50" y="225" fill="#78716c" fontSize="10" textAnchor="middle">1</text>
            <text x="110" y="225" fill="#065f46" fontSize="10" fontWeight="bold" textAnchor="middle">2 (Med.)</text>
            <text x="180" y="225" fill="#78716c" fontSize="10" textAnchor="middle">10</text>
            <text x="250" y="225" fill="#78716c" fontSize="10" textAnchor="middle">25</text>
            <text x="330" y="225" fill="#be123c" fontSize="10" fontWeight="bold" textAnchor="middle">40</text>
            <text x="495" y="225" fill="#78716c" fontSize="10" textAnchor="middle">107</text>
            <text x="540" y="225" fill="#78716c" fontSize="10" textAnchor="middle">112</text>
            <text x="620" y="225" fill="#78716c" fontSize="10" textAnchor="middle">140+</text>
            <text x="660" y="225" fill="#78716c" fontSize="10" fontWeight="bold" textAnchor="end">Contratos →</text>
          </svg>
        </div>

        {/* Tooltip flotante interactivo cuando se hace hover sobre un pin */}
        {hoveredPoint && (
          <div className="mt-2 p-2.5 bg-white border border-rose-200 rounded-lg shadow-md flex items-center justify-between text-xs animate-fadeIn">
            <div>
              <span className="font-bold text-rose-800">{hoveredPoint.nombre}</span>
              <span className="text-stone-500 ml-2 font-mono">NIT: {hoveredPoint.nit}</span>
              <div className="text-[11px] text-stone-600 mt-0.5">
                Alcaldía: <strong className="text-stone-800">{hoveredPoint.municipio}</strong>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold font-mono">
                {hoveredPoint.contratos} Contratos
              </span>
              <div className="text-[10px] text-stone-500 font-mono mt-0.5">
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
          <div className="text-xl font-bold font-serif text-emerald-800 mt-0.5">74.4%</div>
          <p className="text-[11px] text-stone-600 mt-1">
            36.780 contratistas ganan entre 1 y 3 contratos en 5 años.
          </p>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500 tracking-wider">Zona de Alarma</span>
          <div className="text-xl font-bold font-serif text-amber-800 mt-0.5">Z_MAD &gt; 3.5</div>
          <p className="text-[11px] text-stone-600 mt-1">
            Filtro de Desviación Absoluta respecto a la Mediana.
          </p>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 tracking-wider font-bold">Captura en la Cola</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">$938.361M</div>
          <p className="text-[11px] text-rose-950 mt-1 font-medium">
            2.994 atípicos concentran 20.932 adjudicaciones.
          </p>
        </div>
      </div>
    </div>
  );
}
