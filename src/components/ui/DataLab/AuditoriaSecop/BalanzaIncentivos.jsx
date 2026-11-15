"use client";
import React, { useState } from 'react';
import { Scale, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BalanzaIncentivos() {
  const [decretoActivo, setDecretoActivo] = useState(false);

  // Inclinación sutil y armónica
  // Estado inicial: grandes empresas pesan más (ligera inclinación hacia la izquierda: +6 grados)
  // Con decreto: se busca nivelar la balanza (inclinación compensada: -3 grados)
  const beamAngle = decretoActivo ? -3 : 6; 
  const leftPanY = decretoActivo ? -8 : 12;
  const rightPanY = decretoActivo ? 8 : -12;

  return (
    <div className="w-full flex flex-col justify-between p-6 sm:p-8 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-800 font-bold flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-700" />
              Simulación Vectorial del Mecanismo
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              La Balanza de Incentivos
            </h3>
          </div>

          {/* Botón de Interacción */}
          <button
            onClick={() => setDecretoActivo(!decretoActivo)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 border shadow-sm active:scale-95 ${
              decretoActivo
                ? "bg-amber-600 text-white border-amber-700 font-bold shadow-amber-600/20"
                : "bg-stone-100 text-stone-800 hover:bg-stone-200 border-stone-300"
            }`}
          >
            {decretoActivo ? <CheckCircle2 className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            {decretoActivo ? "Decreto 1860 Activado" : "Activar Decreto 1860 (Reserva MiPyme)"}
          </button>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
          {decretoActivo
            ? "Con la expedición del Decreto 1860 de 2021 se ordenó limitar las convocatorias de contratación estatal inferiores a USD 125.000 exclusivamente para MiPymes locales, buscando contrapesar la ventaja histórica de los grandes consorcios nacionales."
            : "Durante décadas, las microempresas de provincia compitieron en desventaja frente a los grandes consorcios de las capitales. Pulsa el botón para simular el intento regulatorio de equilibrar los platillos."}
        </p>
      </div>

      {/* 2. Vector Editorial de la Balanza SVG de Alta Fidelidad */}
      <div className="relative w-full h-[300px] sm:h-[340px] flex items-center justify-center my-4 overflow-hidden select-none bg-stone-50 rounded-xl border border-stone-200">
        <svg viewBox="0 0 600 320" className="w-full h-full max-w-[560px]">
          <defs>
            <linearGradient id="metalBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#78716c" />
              <stop offset="50%" stopColor="#57534e" />
              <stop offset="100%" stopColor="#44403c" />
            </linearGradient>

            <linearGradient id="brassGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <filter id="subtleDrop" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* Pedestal y Base de Madera/Piedra */}
          <path d="M 275 285 L 325 285 L 305 105 L 295 105 Z" fill="#57534e" />
          <path d="M 235 295 L 365 295 L 350 285 L 250 285 Z" fill="#292524" filter="url(#subtleDrop)" />
          
          {/* Pivote Central y Aguja */}
          <circle cx="300" cy="105" r="11" fill="url(#brassGold)" stroke="#78350f" strokeWidth="1.5" />
          <line x1="300" y1="105" x2="300" y2="70" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
          <circle cx="300" cy="70" r="3" fill="#b45309" />

          {/* Brazo Oscilante (Beam) */}
          <g
            style={{
              transformOrigin: "300px 105px",
              transform: `rotate(${beamAngle}deg)`,
              transition: "transform 800ms cubic-bezier(0.34, 1.25, 0.64, 1)"
            }}
          >
            <rect x="90" y="101" width="420" height="8" rx="4" fill="url(#metalBeam)" filter="url(#subtleDrop)" />
            <circle cx="120" cy="105" r="5" fill="url(#brassGold)" />
            <circle cx="480" cy="105" r="5" fill="url(#brassGold)" />

            {/* Cadenas Platillo Izquierdo */}
            <line x1="120" y1="105" x2="85" y2="175" stroke="#78716c" strokeWidth="1.5" />
            <line x1="120" y1="105" x2="155" y2="175" stroke="#78716c" strokeWidth="1.5" />

            {/* Cadenas Platillo Derecho */}
            <line x1="480" y1="105" x2="445" y2="175" stroke="#78716c" strokeWidth="1.5" />
            <line x1="480" y1="105" x2="515" y2="175" stroke="#78716c" strokeWidth="1.5" />
          </g>

          {/* Platillo Izquierdo: Grandes Empresas */}
          <g
            style={{
              transform: `translate(0px, ${leftPanY}px)`,
              transition: "transform 800ms cubic-bezier(0.34, 1.25, 0.64, 1)"
            }}
          >
            {/* Plato curvo */}
            <path d="M 70 175 C 70 200, 170 200, 170 175 Z" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="1.5" filter="url(#subtleDrop)" />
            
            {/* Carga visual de grandes consorcios */}
            <rect x="95" y="140" width="24" height="34" rx="2" fill="#1e293b" />
            <rect x="122" y="125" width="22" height="49" rx="2" fill="#0f172a" />
            
            <text x="120" y="215" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
              Grandes Empresas
            </text>
            <text x="120" y="230" textAnchor="middle" fill="#78716c" fontSize="10">
              Capital y Capacidad Financiera
            </text>
          </g>

          {/* Platillo Derecho: MiPymes Locales */}
          <g
            style={{
              transform: `translate(0px, ${rightPanY}px)`,
              transition: "transform 800ms cubic-bezier(0.34, 1.25, 0.64, 1)"
            }}
          >
            {/* Plato curvo */}
            <path d="M 430 175 C 430 200, 530 200, 530 175 Z" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="1.5" filter="url(#subtleDrop)" />
            
            {/* Carga visual de microempresas territoriales */}
            <rect x="465" y="152" width="20" height="22" rx="2" fill="#d97706" />
            
            {decretoActivo && (
              <g className="transition-opacity duration-500">
                <rect x="490" y="140" width="22" height="34" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1" />
                <text x="501" y="161" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">D.1860</text>
              </g>
            )}

            <text x="480" y="215" textAnchor="middle" fill="#d97706" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
              MiPymes Locales
            </text>
            <text x="480" y="230" textAnchor="middle" fill="#78716c" fontSize="10">
              {decretoActivo ? "Reserva Territorial Aplicada" : "Economía Microempresarial"}
            </text>
          </g>
        </svg>
      </div>

      {/* 3. Indicadores de la Regulación */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Universo Analizado</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">482.348</div>
          <span className="text-[11px] text-stone-500">Procesos en SECOP II</span>
        </div>

        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Instrumento Legal</span>
          <div className="text-xl font-bold font-serif text-amber-800 mt-0.5">D. 1860/2021</div>
          <span className="text-[11px] text-stone-500">Reserva local obligatoria</span>
        </div>

        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Límite Cuantitativo</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">&lt; USD 125k</div>
          <span className="text-[11px] text-stone-500">Menor cuantía territorial</span>
        </div>
      </div>
    </div>
  );
}
