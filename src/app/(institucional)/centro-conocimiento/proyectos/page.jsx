import React from 'react';
import ProyectosHubClient from './ProyectosHubClient';

export const metadata = {
  title: 'Proyectos de Investigación Aplicada (I+D+i)',
  description: 'Portafolio de proyectos de investigación, desarrollo tecnológico e innovación turística y productiva implementados en Colombia.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento/proyectos',
  },
  openGraph: {
    title: 'Proyectos de Investigación Aplicada (I+D+i) | CIP',
    description: 'Portafolio de proyectos de investigación aplicada y desarrollo territorial.',
    url: 'https://cip.cultura-t.com/centro-conocimiento/proyectos',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Proyectos de Investigación Aplicada (I+D+i) | CIP',
    description: 'Portafolio de proyectos I+D+i para el desarrollo territorial.',
  },
};

export default function ProyectosPage() {
  return <ProyectosHubClient />;
}
