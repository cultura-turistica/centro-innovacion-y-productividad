import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import SaeNoSSRWrapper from '@/components/ui/DataLab/SaeColombia/SaeNoSSRWrapper';

export const metadata = {
  title: 'Pobreza Multidimensional Municipal en Colombia: Inferencia Bayesiana SAE',
  description: 'Estimación en Áreas Pequeñas (SAE) de pobreza multidimensional municipal en Colombia cruzando microdatos DANE con luminosidad satelital nocturna VIIRS mediante inferencia bayesiana.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/laboratorios/sae-colombia',
  },
  openGraph: {
    title: 'Inferencia Bayesiana de Pobreza Municipal en Colombia (SAE) | DataLab CIP',
    description: 'Cruce econométrico entre luminosidad satelital nocturna (VIIRS) y encuestas DANE para mapear brechas territoriales en Colombia.',
    url: 'https://cip.cultura-t.com/laboratorios/sae-colombia',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inferencia Bayesiana de Pobreza Municipal en Colombia (SAE)',
    description: 'Estimación en Áreas Pequeñas con datos satelitales VIIRS y microdatos DANE.',
  },
};

export default function SaeColombiaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        name: 'Estimación en Áreas Pequeñas (SAE) de Pobreza Multidimensional Municipal en Colombia',
        description: 'Modelo jerárquico bayesiano de estimación en áreas pequeñas (Small Area Estimation) que combina encuestas de hogares del DANE con radiancia satelital nocturna VIIRS para inferir vulnerabilidad socioeconómica municipal en Colombia.',
        url: 'https://cip.cultura-t.com/laboratorios/sae-colombia',
        inLanguage: 'es-CO',
        isAccessibleForFree: true,
        creator: {
          '@type': 'ResearchOrganization',
          name: 'Centro de Innovación y Productividad Cultura T',
          url: 'https://cip.cultura-t.com',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://cip.cultura-t.com' },
          { '@type': 'ListItem', position: 2, name: 'Laboratorio de Datos', item: 'https://cip.cultura-t.com/laboratorio' },
          { '@type': 'ListItem', position: 3, name: 'Inferencia SAE Colombia', item: 'https://cip.cultura-t.com/laboratorios/sae-colombia' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0d1117] font-sans text-[#c9d1d9] m-0 p-0 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 relative z-10 w-full">
        <SaeNoSSRWrapper />

        <section aria-label="Nota metodológica de estimación en áreas pequeñas" className="max-w-4xl mx-auto px-6 mt-10 pt-10 border-t border-white/10 text-[#8b949e] text-sm leading-relaxed space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8b949e]">
            <Link href="/laboratorio" className="hover:text-[#fca311] transition-colors">Laboratorio de Datos</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#fca311]">Econometría Espacial y Pobreza</span>
          </div>
          <h2 className="text-lg font-bold text-white">Metodología de Estimación en Áreas Pequeñas (SAE) con Radiancia Nocturna</h2>
          <p>
            En Colombia, las encuestas tradicionales de calidad de vida carecen de tamaño muestral suficiente para estimar indicadores anuales precisos en municipios rurales dispersos y destinos turísticos emergentes. Este laboratorio implementa modelos de <strong>Estimación en Áreas Pequeñas (Small Area Estimation - Fay-Herriot y modelos jerárquicos bayesianos)</strong> integrando microdatos oficiales del <strong>DANE</strong> con series satelitales de luminosidad nocturna <strong>VIIRS (NASA/NOAA)</strong>.
          </p>
          <p>
            El resultado permite identificar brechas territoriales no observadas de infraestructura y pobreza multidimensional municipal, orientando la priorización de inversión pública, infraestructura turística sostenible y programas de desarrollo productivo regional con intervalos de credibilidad auditables.
          </p>
        </section>
      </div>
    </main>
  );
}
