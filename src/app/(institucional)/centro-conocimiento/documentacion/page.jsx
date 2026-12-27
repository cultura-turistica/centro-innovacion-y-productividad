import React from 'react';
import DocumentacionClient from './DocumentacionClient';
import { documentosCIP } from '@/data/centro-conocimiento/documentacionData';

export const metadata = {
  title: 'Documentación Interna del CIP',
  description:
    'Repositorio público de documentación rectora, Manual de Procesos y Procedimientos MAN-OP-001 y circulares internas vigentes del CIP Cultura T.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento/documentacion',
  },
  openGraph: {
    title: 'Documentación Interna del CIP | CIP Cultura T',
    description:
      'Consulta el Manual MAN-OP-001, el registro FOR-GOV-003 y las circulares internas vigentes del CIP Cultura T.',
    url: 'https://cip.cultura-t.com/centro-conocimiento/documentacion',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Documentación Interna del CIP | CIP Cultura T',
    description:
      'Manual de Procesos y circulares internas vigentes de Cultura T S.A.S.',
  },
};

export default function DocumentacionPage() {
  const publicados = documentosCIP.filter((doc) => Boolean(doc.pdfUrl));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Documentación Interna — CIP Cultura T',
    url: 'https://cip.cultura-t.com/centro-conocimiento/documentacion',
    inLanguage: 'es-CO',
    hasPart: publicados.map((doc) => ({
      '@type': 'DigitalDocument',
      identifier: doc.codigo,
      name: doc.titulo,
      description: doc.resumen,
      datePublished: doc.fecha,
      dateModified: doc.updatedAt,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
      url: `https://cip.cultura-t.com${doc.pdfUrl}`,
      encodingFormat: 'application/pdf',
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
      <DocumentacionClient />
    </>
  );
}
