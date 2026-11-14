"use client";
import React, { useState } from 'react';
import { Scale, CheckCircle2, ArrowRight, Building2, Store, FileText, AlertCircle } from 'lucide-react';

export default function BalanzaIncentivos() {
  const [decretoActivo, setDecretoActivo] = useState(false);

  // Inclinación física de la balanza
  const beamAngle = decretoActivo ? -9 : 15; 
  const leftPanY = decretoActivo ? -20 : 30;
  const rightPanY = decretoActivo ? 24 : -28;

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 shadow-sm text-stone-900">
      {/* 1. Header Editorial */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-800 font-bold flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-700" />
              Acto 01 • Simulación del Mecanismo
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              La Promesa de la Balanza
            </h3>
          </div>

          {/* Botón de Interacción: Activar Decreto 1860 */}
          <button
            onClick={() => setDecretoActivo(!decretoActivo)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 border shadow-sm active:scale-95 ${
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
            ? "Con el Decreto 1860 de 2021 se ordenó cerrar las licitaciones exclusivamente para MiPymes locales. Sin embargo, detrás de la balanza artificial, el Estado confesó la ausencia de evidencia de impacto real."
            : "Durante décadas, las MiPymes de provincia compitieron en desventaja frente a consorcios de las grandes ciudades. Pulsa el botón para simular la nivelación que prometió la ley."}
        </p>
      </div>

      {/* 2. Vector de la Balanza SVG Editorial */}
      <div className="relative w-full h-[270px] sm:h-[300px] flex items-center justify-center my-3 overflow-hidden select-none bg-stone-50 rounded-xl border border-stone-200">
        <svg viewBox="0 0 500 300" className="w-full h-full max-w-[480px]">
          {/* Base y Pilar Central */}
          <path d="M 230 280 L 270 280 L 255 110 L 245 110 Z" fill="#78716c" />
          <path d="M 190 285 L 310 285 L 295 275 L 205 275 Z" fill="#44403c" />
          <circle cx="250" cy="110" r="10" fill="#d97706" stroke="#b45309" strokeWidth="2" />

          {/* Brazo Oscilante */}
          <g
            style={{
              transformOrigin: "250px 110px",
              transform: `rotate(${beamAngle}deg)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            <rect x="70" y="107" width="360" height="6" rx="3" fill="#57534e" />
            <circle cx="90" cy="110" r="4" fill="#d97706" />
            <circle cx="410" cy="110" r="4" fill="#d97706" />

            {/* Cadenas Platillo Izquierdo */}
            <line x1="90" y1="110" x2="65" y2="170" stroke="#a8a29e" strokeWidth="1.5" />
            <line x1="90" y1="110" x2="115" y2="170" stroke="#a8a29e" strokeWidth="1.5" />

            {/* Cadenas Platillo Derecho */}
            <line x1="410" y1="110" x2="385" y2="170" stroke="#a8a29e" strokeWidth="1.5" />
            <line x1="410" y1="110" x2="435" y2="170" stroke="#a8a29e" strokeWidth="1.5" />
          </g>

          {/* Platillo Izquierdo: Grandes Contratistas */}
          <g
            style={{
              transform: `translate(0px, ${leftPanY}px)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            <path d="M 50 170 C 50 190, 130 190, 130 170 Z" fill="#e7e5e4" stroke="#78716c" strokeWidth="2" />
            <rect x="70" y="145" width="22" height="25" rx="3" fill="#1e293b" />
            <rect x="94" y="135" width="18" height="35" rx="3" fill="#0f172a" />
            <text x="90" y="208" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">
              Grandes Empresas
            </text>
            <text x="90" y="222" textAnchor="middle" fill="#78716c" fontSize="9">
              Capital y Músculo Financiero
            </text>
          </g>

          {/* Platillo Derecho: MiPymes Locales */}
          <g
            style={{
              transform: `translate(0px, ${rightPanY}px)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            <path d="M 370 170 C 370 190, 450 190, 450 170 Z" fill="#e7e5e4" stroke="#78716c" strokeWidth="2" />
            <rect x="390" y="152" width="16" height="18" rx="2" fill="#d97706" />
            {decretoActivo && (
              <g className="animate-bounce">
                <rect x="410" y="142" width="20" height="28" rx="2" fill="#b45309" />
                <text x="420" y="160" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">D.1860</text>
              </g>
            )}
            <text x="410" y="208" textAnchor="middle" fill="#d97706" fontSize="11" fontWeight="bold">
              MiPymes Locales
            </text>
            <text x="410" y="222" textAnchor="middle" fill="#78716c" fontSize="9">
              {decretoActivo ? "Reserva Territorial Exclusiva" : "Vulnerabilidad Territorial"}
            </text>
          </g>
        </svg>

        {/* Sello Oficial / Confesión MINCIT */}
        {decretoActivo && (
          <div className="absolute inset-x-4 bottom-3 bg-white/95 backdrop-blur border border-rose-300 rounded-xl p-3 shadow-md animate-fadeIn flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-rose-100 text-rose-700 shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-rose-900 block uppercase font-mono tracking-wider">
                Respuesta Oficial MINCIT (Oficio ODEE 1-2026-034937)
              </span>
              <p className="text-stone-700 mt-0.5 leading-snug">
                El Estado certificó que <strong>no posee ni un solo estudio</strong> de impacto empírico en productividad, formalización laboral o ventas sobre la medida de reserva obligatoria.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3. Indicadores de la Promesa */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Universo Analizado</span>
          <div className="text-xl font-bold font-serif text-stone-900 mt-0.5">482.348</div>
          <span className="text-[11px] text-stone-500">Convocatorias en SECOP II</span>
        </div>

        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
          <span className="text-[11px] font-mono uppercase text-stone-500">Marco de Excepción</span>
          <div className="text-xl font-bold font-serif text-amber-800 mt-0.5">D. 1860/2021</div>
          <span className="text-[11px] text-stone-500">Reserva local obligatoria</span>
        </div>

        <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
          <span className="text-[11px] font-mono uppercase text-rose-700 font-bold">Estudios de Impacto</span>
          <div className="text-xl font-bold font-serif text-rose-800 mt-0.5">0 Estudios</div>
          <span className="text-[11px] text-rose-900 font-medium">Confesión oficial MINCIT</span>
        </div>
      </div>
    </div>
  );
}
