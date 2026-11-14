"use client";
import React, { useState } from 'react';
import { Scale, AlertTriangle, ArrowRight, CheckCircle2, Building2, Store } from 'lucide-react';

export default function BalanzaIncentivos() {
  const [decretoActivo, setDecretoActivo] = useState(false);

  // Inclinación de la balanza
  // Estado inicial: Grandes empresas pesan mucho (ángulo positivo hacia la izquierda)
  // Estado con decreto: Intento forzado de compensar
  const beamAngle = decretoActivo ? -8 : 14; 
  const leftPanY = decretoActivo ? -18 : 28;
  const rightPanY = decretoActivo ? 22 : -26;

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#161b22] rounded-2xl border border-white/5 text-[#c9d1d9]">
      {/* Encabezado del Componente */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#fca311] font-semibold flex items-center gap-1.5">
            <Scale className="w-4 h-4" /> Simulación Vectorial • Acto 1
          </span>
          <h3 className="text-lg font-bold text-white mt-1">La Balanza de Incentivos</h3>
        </div>

        {/* Botón de Interacción: Activar Decreto 1860 */}
        <button
          onClick={() => setDecretoActivo(!decretoActivo)}
          className={`px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg active:scale-95 ${
            decretoActivo
              ? "bg-[#fca311] text-[#0d1117] font-bold shadow-[#fca311]/20 ring-2 ring-[#fca311]"
              : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
          }`}
        >
          {decretoActivo ? <CheckCircle2 className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          {decretoActivo ? "Decreto 1860 Activo (Reserva MiPyme)" : "Activar Decreto 1860 de 2021"}
        </button>
      </div>

      {/* Lienzo Vectorial de la Balanza SVG */}
      <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center my-4 overflow-hidden select-none">
        <svg viewBox="0 0 500 320" className="w-full h-full max-w-[480px]">
          {/* Base y Pilar Central */}
          <path d="M 230 300 L 270 300 L 255 120 L 245 120 Z" fill="#30363d" />
          <path d="M 200 305 L 300 305 L 290 295 L 210 295 Z" fill="#21262d" />
          <circle cx="250" cy="120" r="10" fill="#fca311" />
          
          {/* Fulcro Central Superior */}
          <polygon points="242,120 258,120 250,132" fill="#d97706" />

          {/* Brazo Oscilante (Beam) */}
          <g
            style={{
              transformOrigin: "250px 120px",
              transform: `rotate(${beamAngle}deg)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            {/* Barra Horizontal */}
            <rect x="80" y="117" width="340" height="6" rx="3" fill="#8b949e" />
            <circle cx="90" cy="120" r="4" fill="#fca311" />
            <circle cx="410" cy="120" r="4" fill="#fca311" />

            {/* Cuerdas Platillo Izquierdo (Grandes Empresas) */}
            <line x1="90" y1="120" x2="60" y2="190" stroke="#8b949e" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="90" y1="120" x2="120" y2="190" stroke="#8b949e" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Platillo Izquierdo */}
            <path d="M 50 190 Q 90 205 130 190 Z" fill="#30363d" />

            {/* Cuerdas Platillo Derecho (MiPymes) */}
            <line x1="410" y1="120" x2="380" y2="190" stroke="#8b949e" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="410" y1="120" x2="440" y2="190" stroke="#8b949e" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Platillo Derecho */}
            <path d="M 370 190 Q 410 205 450 190 Z" fill="#30363d" />
          </g>

          {/* Bloques de Carga Visual sobre los Platillos */}
          {/* Bloque Izquierdo: Grandes Proveedores */}
          <g
            style={{
              transform: `translateY(${leftPanY}px)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            <rect x="68" y="148" width="44" height="40" rx="4" fill="#ef4444" opacity="0.85" />
            <rect x="74" y="132" width="32" height="18" rx="3" fill="#dc2626" />
            <text x="90" y="172" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
              GIGANTES
            </text>
          </g>

          {/* Bloque Derecho: MiPymes Locales */}
          <g
            style={{
              transform: `translateY(${rightPanY}px)`,
              transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            }}
          >
            <rect x="392" y="162" width="36" height="26" rx="4" fill="#3b82f6" opacity="0.9" />
            {decretoActivo && (
              <g className="animate-bounce">
                <rect x="382" y="140" width="56" height="20" rx="4" fill="#10b981" />
                <text x="410" y="154" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                  RESERVA
                </text>
              </g>
            )}
            <text x="410" y="179" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
              MiPyme
            </text>
          </g>
        </svg>

        {/* Tarjetas Flotantes Explicativas bajo los platillos */}
        <div className="absolute bottom-2 left-4 flex items-center gap-2 bg-[#0d1117]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 text-xs text-[#8b949e]">
          <Building2 className="w-3.5 h-3.5 text-red-400" />
          <span>Grandes Capitales</span>
        </div>
        <div className="absolute bottom-2 right-4 flex items-center gap-2 bg-[#0d1117]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 text-xs text-[#8b949e]">
          <Store className="w-3.5 h-3.5 text-emerald-400" />
          <span>Pequeñas Locales</span>
        </div>
      </div>

      {/* Panel Inferior de Conclusión de la Dinámica */}
      <div className={`p-4 rounded-xl border transition-all duration-300 ${
        decretoActivo 
          ? "bg-amber-500/10 border-amber-500/30 text-amber-200" 
          : "bg-white/5 border-white/5 text-[#8b949e]"
      }`}>
        <div className="flex items-start gap-3">
          <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${decretoActivo ? "text-amber-400" : "text-[#8b949e]"}`} />
          <div className="text-xs sm:text-sm leading-relaxed">
            {decretoActivo ? (
              <p>
                <strong className="text-white">La Paradoja de la Reserva:</strong> Aunque el Decreto 1860 forzó el cerramiento del mercado a favor de microempresas locales, el MINCIT admitió formalmente que <span className="underline decoration-amber-400">no existe un solo estudio que demuestre que sirvió</span>. En el Acto 2 verás lo que ocurrió en la cancha.
              </p>
            ) : (
              <p>
                <strong>Estado Inicial de Desigualdad:</strong> Las MiPymes de municipios categoría 4, 5 y 6 no tenían capacidad técnica o financiera para competir contra corporaciones consolidadas. Pulsa el botón superior para ver el mecanismo de reserva legal.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

