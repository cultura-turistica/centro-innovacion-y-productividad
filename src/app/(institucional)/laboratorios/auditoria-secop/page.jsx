import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import AuditoriaSecopNoSSRWrapper from '@/components/ui/DataLab/AuditoriaSecop/AuditoriaSecopNoSSRWrapper';

export const metadata = {
  title: 'El Balance Real de las MiPymes en las Compras Públicas (SECOP II)',
  description: 'Investigación econométrica sobre 482.348 procesos de contratación estatal en SECOP II (2021-2026). Evaluación empírica de competencia, mínima cuantía, deserción y concentración municipal en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
  },
  openGraph: {
    title: 'El Balance Real de las MiPymes en las Compras Públicas | DataLab CIP',
    description: 'Investigación econométrica sobre 482.348 procesos de contratación estatal en SECOP II (2021-2026) y descarga de datos abiertos.',
    type: 'article',
    url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El Balance Real de las MiPymes en las Compras Públicas (SECOP II)',
    description: 'Investigación sobre 482.348 procesos de contratación pública en Colombia.',
  },
};

export default function AuditoriaSecopPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ScholarlyArticle',
        headline: 'El Balance Real de las MiPymes en las Compras Públicas: La Paradoja de la Competencia en SECOP II',
        description: 'Investigación analítica y econométrica sobre 482.348 procesos de contratación estatal en SECOP II (2021–2026). Evaluación empírica de competencia, deserción y concentración en administraciones municipales de Colombia.',
        url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
        datePublished: '2026-11-28',
        dateModified: '2026-11-28',
        inLanguage: 'es-CO',
        author: {
          '@type': 'ResearchOrganization',
          name: 'Centro de Innovación y Productividad Cultura T',
          url: 'https://cip.cultura-t.com',
        },
        publisher: {
          '@type': 'ResearchOrganization',
          name: 'Centro de Innovación y Productividad Cultura T',
          url: 'https://cip.cultura-t.com',
        },
      },
      {
        '@type': 'Dataset',
        name: 'Auditoría Estadística de Participación MiPyme en SECOP II Colombia (2021–2026)',
        description: 'Tablas agregadas auditadas sobre 482.348 procesos de compra pública territorial en Colombia (SECOP II - Colombia Compra Eficiente): participación MiPyme, modalidades de selección, mínima cuantía, índice HHI y distribución departamental.',
        url: 'https://cip.cultura-t.com/laboratorios/auditoria-secop',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        inLanguage: 'es-CO',
        isAccessibleForFree: true,
        creator: {
          '@type': 'ResearchOrganization',
          name: 'Centro de Innovación y Productividad Cultura T',
          url: 'https://cip.cultura-t.com',
        },
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            contentUrl: 'https://cip.cultura-t.com/assets/docs/datos-auditoria-mipymes-secop-ii.xlsx',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://cip.cultura-t.com' },
          { '@type': 'ListItem', position: 2, name: 'Laboratorio de Datos', item: 'https://cip.cultura-t.com/laboratorio' },
          { '@type': 'ListItem', position: 3, name: 'El Balance Real de las MiPymes', item: 'https://cip.cultura-t.com/laboratorios/auditoria-secop' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9] font-sans text-stone-900 m-0 p-0 relative selection:bg-rose-100 selection:text-rose-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_1px_1px,rgba(120,113,108,0.22)_1.5px,transparent_0)] [background-size:28px_28px]"
        aria-hidden="true"
      />

      <div className="pt-24 sm:pt-28 relative z-10 w-full pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
            <Link href="/" className="hover:text-stone-700 transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-300" aria-hidden="true" />
            <Link href="/laboratorio" className="hover:text-stone-700 transition-colors">Laboratorio de Datos</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-300" aria-hidden="true" />
            <span className="text-amber-800 font-bold">El Balance Real de las MiPymes</span>
          </nav>
        </div>

        <AuditoriaSecopNoSSRWrapper />

        {/* Síntesis Metodológica y Citación Académica SSR para Indexación Científica */}
        <section aria-label="Ficha metodológica de la investigación" className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 pt-10 border-t border-stone-200 text-stone-600 text-sm leading-relaxed space-y-4">
          <h2 className="text-lg font-bold text-stone-900">Ficha Técnica y Alcance Metodológico (SECOP II 2021–2026)</h2>
          <p>
            Este laboratorio de datos del <strong>Centro de Innovación y Productividad Cultura T (CIP)</strong> examina empíricamente <strong>482.348 procesos de contratación pública territorial</strong> registrados en la plataforma oficial <strong>SECOP II de Colombia Compra Eficiente</strong> entre 2021 y 2026. El estudio evalúa el acceso real de las micro, pequeñas y medianas empresas (MiPymes) frente a grandes contratistas y entidades sin ánimo de lucro (ESAL) en alcaldías y gobernaciones de Colombia.
          </p>
          <p>
            A través de seis actos analíticos se contrastan las modalidades de <strong>contratación directa, mínima cuantía, selección abreviada y licitación pública</strong>, midiendo tasas de único oferente, índices de concentración Herfindahl-Hirschman (HHI), curvas de distribución presupuestal y cuellos de botella institucionales que afectan la productividad regional y el tejido empresarial turístico y multisectorial. Incluye descarga libre de tablas consolidadas en Excel (<code>.xlsx</code>) y acceso al repositorio abierto de microdatos para investigadores, periodistas de datos y veedurías ciudadanas.
          </p>
        </section>
      </div>
    </main>
  );
}
