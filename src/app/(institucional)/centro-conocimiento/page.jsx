import React from 'react';
import CentroConocimientoClient from './CentroConocimientoClient';
import { publicacionesCIP } from '@/data/centro-conocimiento/publicacionesData';

export const metadata = {
  title: 'Centro de Conocimiento y Sello Editorial (Libros con ISBN)',
  description: 'Repositorio abierto de libros científicos con ISBN, capítulos de investigación y metodologías aplicadas sobre turismo sostenible, realidad extendida y competitividad regional en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento',
  },
  openGraph: {
    title: 'Centro de Conocimiento y Sello Editorial | CIP Cultura T',
    description: 'Catálogo abierto de publicaciones científicas y libros editoriales con ISBN para la innovación turística.',
    url: 'https://cip.cultura-t.com/centro-conocimiento',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centro de Conocimiento y Sello Editorial | CIP Cultura T',
    description: 'Publicaciones científicas y libros de investigación territorial con ISBN en acceso abierto.',
  },
};

export default function CentroConocimientoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Centro de Conocimiento y Sello Editorial CIP Cultura T',
    url: 'https://cip.cultura-t.com/centro-conocimiento',
    inLanguage: 'es-CO',
    hasPart: publicacionesCIP.map((pub) => ({
      '@type': 'Book',
      name: pub.titulo,
      isbn: pub.isbn,
      datePublished: pub.ano,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
      url: `https://cip.cultura-t.com${pub.pdfUrl}`,
      author: pub.autores.split(',').map((a) => ({
        '@type': 'Person',
        name: a.replace(/\(.*?\)/g, '').trim(),
      })),
      publisher: {
        '@type': 'Organization',
        name: 'Centro de Innovación y Productividad Cultura T',
        url: 'https://cip.cultura-t.com',
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CentroConocimientoClient />
    </>
  );
}
