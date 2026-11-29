"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const LoadingSkeleton = () => (
  <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Editorial Masthead SSR Fallback */}
    <header className="mb-10 pb-8 border-b border-stone-200 max-w-4xl mx-auto">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-800 block mb-3">
        Investigación Econométrica · SECOP II (2021–2026)
      </span>
      <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight mb-4">
        El Balance Real de las MiPymes en las Compras Públicas
      </h1>
      <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
        Evaluación empírica de 482.348 procesos de contratación estatal en Colombia: análisis de competencia efectiva, deserción de oferentes, contratación directa y concentración municipal en el tejido empresarial MiPyme.
      </p>
    </header>

    {/* Scrollytelling Two-Column Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pulse">
      <div className="lg:col-span-5 space-y-6">
        <div className="h-[480px] bg-white rounded-2xl border border-stone-200 p-6"></div>
      </div>
      <div className="lg:col-span-7 h-[560px] bg-white rounded-2xl border border-stone-200 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-stone-200 border-t-rose-600 rounded-full animate-spin"></div>
      </div>
    </div>
  </div>
);

const AuditoriaSecopInteractiveClient = dynamic(
  () => import('./AuditoriaSecopInteractiveClient'),
  {
    ssr: false,
    loading: () => <LoadingSkeleton />
  }
);

export default function AuditoriaSecopNoSSRWrapper() {
  return <AuditoriaSecopInteractiveClient />;
}

