import React from 'react';
import CentroConocimientoClient from './CentroConocimientoClient';

export const metadata = {
  title: 'Centro de Conocimiento y Sello Editorial',
  description: 'Libros de investigación, metodologías aplicadas y publicaciones científicas con ISBN sobre turismo sostenible y competitividad regional en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento',
  },
  openGraph: {
    title: 'Centro de Conocimiento y Sello Editorial | CIP',
    description: 'Catálogo de publicaciones científicas y libros editoriales con ISBN para la innovación turística.',
    url: 'https://cip.cultura-t.com/centro-conocimiento',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centro de Conocimiento y Sello Editorial | CIP',
    description: 'Publicaciones y libros de investigación territorial con ISBN.',
  },
};

export default function CentroConocimientoPage() {
  return <CentroConocimientoClient />;
}
