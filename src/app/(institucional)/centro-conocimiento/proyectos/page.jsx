import React from 'react';
import ProyectosHubClient from './ProyectosHubClient';
import { registroIdi } from '@/data/centro-conocimiento/registroIdi';

export const metadata = {
  title: 'Proyectos de Investigación Aplicada y Turismo Territorial (I+D+i)',
  description: 'Portafolio de 24 proyectos de investigación aplicada, desarrollo tecnológico, inventario turístico y planificación territorial ejecutados en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento/proyectos',
  },
  openGraph: {
    title: 'Proyectos de Investigación Aplicada (I+D+i) | CIP Cultura T',
    description: 'Portafolio de 24 proyectos de investigación aplicada y desarrollo territorial en Colombia.',
    url: 'https://cip.cultura-t.com/centro-conocimiento/proyectos',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Proyectos de Investigación Aplicada (I+D+i) | CIP Cultura T',
    description: 'Portafolio de proyectos I+D+i para el turismo y desarrollo territorial.',
  },
};

export default function ProyectosPage() {
  const proyectos = Object.values(registroIdi).filter((item) => item.tipoIDI === 'i');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Banco de Proyectos de Investigación Aplicada (I+D+i) — CIP Cultura T',
    url: 'https://cip.cultura-t.com/centro-conocimiento/proyectos',
    inLanguage: 'es-CO',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: proyectos.length,
      itemListElement: proyectos.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'ResearchProject',
          name: p.titulo,
          description: p.resumenEjecutivo || p.subtitulo || p.titulo,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProyectosHubClient />
    </>
  );
}
