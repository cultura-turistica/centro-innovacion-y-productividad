import React from 'react';
import CourseCatalog from '@/components/academia/CourseCatalog';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { catalogoData } from '@/data/cursos/catalogo';

export const metadata = {
  title: 'Academia de Innovación Turística',
  description: 'Cursos formativos, metodologías prácticas y simuladores interactivos para el desarrollo de competencias turísticas y productivas en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/academia',
  },
  openGraph: {
    title: 'Academia de Innovación Turística | CIP',
    description: 'Cursos formativos y metodologías prácticas para el turismo sostenible y la productividad regional.',
    url: 'https://cip.cultura-t.com/academia',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Academia de Innovación Turística | CIP',
    description: 'Cursos formativos y simuladores interactivos para el turismo regional.',
  },
};

export default function AcademiaPage() {
  const { header, courses } = catalogoData;

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
          
          {/* Header & Breadcrumb */}
          <div className="mb-16">
            <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
              {header.breadcrumb.map((item, index) => (
                <React.Fragment key={index}>
                  {item.url ? (
                    <Link href={item.url} className="hover:text-fuchsia-600 transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-fuchsia-600">{item.label}</span>
                  )}
                  {index < header.breadcrumb.length - 1 && <ChevronRight className="w-3 h-3" />}
                </React.Fragment>
              ))}
            </nav>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              <span className={header.titlePart1Color}>{header.titlePart1}</span> <span className={header.titlePart2Color}>{header.titlePart2}</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
              {header.description}
            </p>
          </div>

          {/* Client Component: Catálogo y Buscador */}
          <CourseCatalog courses={courses} />
          
        </main>
    </>
  );
}
