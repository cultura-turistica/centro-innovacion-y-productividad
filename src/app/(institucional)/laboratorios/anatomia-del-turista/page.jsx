import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import AnatomiaNoSSRWrapper from '@/components/ui/DataLab/Anatomia/AnatomiaNoSSRWrapper';

export const metadata = {
  title: 'Anatomía y Perfil del Turista en Colombia: Tendencias de Viaje',
  description: 'Radiografía interactiva del perfil del visitante y turista en Colombia basada en datos oficiales de FONTUR y MinCIT: gasto turístico, motivaciones, canales digitales y comportamiento.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/laboratorios/anatomia-del-turista',
  },
  openGraph: {
    title: 'Anatomía y Perfil del Turista en Colombia | DataLab CIP',
    description: 'Análisis demográfico, presupuesto y hábitos de consumo del viajero en Colombia (FONTUR y MinCIT).',
    url: 'https://cip.cultura-t.com/laboratorios/anatomia-del-turista',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anatomía y Perfil del Turista en Colombia | DataLab CIP',
    description: 'Radiografía interactiva del viajero colombiano y extranjero.',
  },
};

export default function AnatomiaTuristaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        name: 'Perfil y Anatomía del Turista en Colombia — Tendencias de Demanda Turística',
        description: 'Sistematización interactiva sobre demografía, motivos de viaje, gasto promedio, transporte y canales de información del turista en Colombia con base en fuentes sectoriales de FONTUR y MinCIT.',
        url: 'https://cip.cultura-t.com/laboratorios/anatomia-del-turista',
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
          { '@type': 'ListItem', position: 3, name: 'Anatomía del Turista', item: 'https://cip.cultura-t.com/laboratorios/anatomia-del-turista' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 relative z-10">
        <AnatomiaNoSSRWrapper />

        <section aria-label="Síntesis metodológica del perfil del turista" className="max-w-5xl mx-auto px-6 mt-12 pt-10 border-t border-slate-200 text-slate-600 text-sm leading-relaxed space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            <Link href="/laboratorio" className="hover:text-indigo-600 transition-colors">Laboratorio de Datos</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-indigo-600">Demanda Turística Nacional</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">Guía de Lectura para Estudiantes y Gestores de Destinos Turísticos</h2>
          <p>
            Comprender el <strong>perfil del turista en Colombia</strong> es el punto de partida indispensable para el diseño de productos turísticos, planes de mercadeo territorial y proyectos de inversión. Esta visualización explorable sintetiza los hallazgos del estudio sectorial de demanda de <strong>FONTUR y el Ministerio de Comercio, Industria y Turismo (MinCIT)</strong> sobre hábitos, motivaciones culturales y de naturaleza, planificación digital y estructura del gasto turístico.
          </p>
          <p>
            La herramienta permite contrastar segmentos generacionales, medios de transporte, composición del grupo de viaje y factores determinantes de satisfacción, sirviendo como insumo práctico para estudiantes de administración turística y hotelera, guías profesionales, operadores receptivos y secretarías de turismo municipales.
          </p>
        </section>
      </div>
    </main>
  );
}
