import React from 'react';
import AuditoriaSecopNoSSRWrapper from '../../../components/ui/DataLab/AuditoriaSecop/AuditoriaSecopNoSSRWrapper';

export const metadata = {
  title: 'Auditoría Forense SECOP II: El Balance Real de las MiPymes | DataLab Cultura T',
  description: 'Data Storytelling interactivo sobre 482.348 procesos de contratación estatal en Colombia (2021-2026). Análisis de competencia, deserción y captura en municipios de 4ª, 5ª y 6ª categoría.',
  openGraph: {
    title: 'Auditoría Forense SECOP II: El Balance Real de las MiPymes en las Compras Públicas',
    description: 'Investigación analítica y econométrica sobre la pérdida de competencia y la captura presupuestal en la contratación estatal.',
    type: 'article',
    url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop'
  }
};

export default function AuditoriaSecopPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF9] font-sans text-stone-900 m-0 p-0 selection:bg-rose-100 selection:text-rose-900">
      {/* 
        1. CACHÉ Y CDN (Regla 6):
        Server Component estático por defecto servido desde Edge Network.
        Hidratación diferida vía NoSSRWrapper para evitar CLS.
      */}
      <div className="pt-16 sm:pt-20 relative z-10 w-full pb-24">
        <AuditoriaSecopNoSSRWrapper />
      </div>
    </main>
  );
}

