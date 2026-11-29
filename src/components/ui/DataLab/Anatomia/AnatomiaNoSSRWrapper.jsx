"use client";
import React from 'react';
import dynamic from 'next/dynamic';

// 3. HIDRATACIÓN PROGRESIVA (Code Splitting & No SSR)
// Este wrapper de cliente es el encargado de cargar la UI pesada de forma dinámica.
// Next.js requiere que 'ssr: false' se ejecute desde un entorno "use client".
const AnatomiaInteractiveClient = dynamic(
  () => import('./AnatomiaInteractiveClient'),
  { 
    ssr: false, 
    loading: () => (
      <div className="w-full min-h-[70vh] max-w-4xl mx-auto px-6 py-16 flex flex-col items-center justify-center bg-slate-50 text-slate-600 gap-4 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
          Estudio Demográfico y Comportamental · FONTUR & MinCIT
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Anatomía y Perfil del Turista en Colombia
        </h1>
        <p className="max-w-2xl text-base text-slate-600 leading-relaxed">
          Radiografía interactiva del viajero nacional e internacional en Colombia: motivaciones de viaje, presupuesto promedio, canales de reserva digital, estadía y preferencias de consumo turístico territorial.
        </p>
        <div className="w-10 h-10 mt-4 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" aria-hidden="true"></div>
      </div>
    )
  }
);

export default function AnatomiaNoSSRWrapper() {
  return <AnatomiaInteractiveClient />;
}
