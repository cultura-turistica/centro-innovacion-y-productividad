import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import AuditoriaSecopNoSSRWrapper from '../../../components/ui/DataLab/AuditoriaSecop/AuditoriaSecopNoSSRWrapper';

export const metadata = {
  title: 'El Balance Real de las MiPymes en las Compras Públicas | DataLab Cultura T',
  description: 'Investigación analítica sobre 482.348 procesos de contratación estatal en SECOP II (2021-2026). Evaluación empírica de competencia, deserción y concentración en administraciones municipales.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/laboratorios/auditoria-secop'
  },
  openGraph: {
    title: 'El Balance Real de las MiPymes en las Compras Públicas',
    description: 'Investigación analítica sobre 482.348 procesos de contratación estatal en Colombia.',
    type: 'article',
    url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El Balance Real de las MiPymes en las Compras Públicas',
    description: 'Investigación analítica sobre 482.348 procesos de contratación estatal en SECOP II (2021-2026).',
  }
};

export default function AuditoriaSecopPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ResearchProject',
        name: 'El Balance Real de las MiPymes en las Compras Públicas',
        headline: 'El Balance Real de las MiPymes en las Compras Públicas: La Paradoja de la Competencia en SECOP II',
        description: 'Investigación analítica y econométrica sobre 482.348 procesos de contratación estatal en SECOP II (2021–2026). Evaluación empírica de competencia, deserción y concentración en administraciones municipales.',
        url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
        inLanguage: 'es-CO',
        publisher: {
          '@type': 'ResearchOrganization',
          name: 'Centro de Innovación y Productividad Cultura T',
          url: 'https://cip.cultura-t.com'
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://cip.cultura-t.com'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Laboratorio de Datos',
            item: 'https://cip.cultura-t.com/laboratorio'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'El Balance Real de las MiPymes',
            item: 'https://cip.cultura-t.com/laboratorios/auditoria-secop'
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9] font-sans text-stone-900 m-0 p-0 relative selection:bg-rose-100 selection:text-rose-900">
      {/* Schema.org JSON-LD para indexabilidad y SEO técnico (Regla 9) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Textura de fondo editorial: Trama técnica / Cuaderno de peritaje forense */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(120, 113, 108, 0.22) 1.5px, transparent 0)',
          backgroundSize: '28px 28px'
        }}
        aria-hidden="true"
      />

      {/* 
        1. CACHÉ Y CDN (Regla 6):
        Server Component estático por defecto servido desde Edge Network.
        Hidratación diferida vía NoSSRWrapper para evitar CLS.
      */}
      <div className="pt-24 sm:pt-28 relative z-10 w-full pb-24">
        {/* Breadcrumb Semántico Oficial (Regla 6.1) */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
            <Link href="/" className="hover:text-stone-700 transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
            <Link href="/laboratorio" className="hover:text-stone-700 transition-colors">Laboratorio de Datos</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
            <span className="text-amber-800 font-bold">El Balance Real de las MiPymes</span>
          </nav>
        </div>

        <AuditoriaSecopNoSSRWrapper />
      </div>
    </main>
  );
}

