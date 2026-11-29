import React from 'react';
import VerificadorClient from './VerificadorClient';

export const metadata = {
  title: 'Verificador Oficial de Certificados',
  description: 'Consulta y valida en tiempo real la autenticidad criptográfica de los diplomas y certificados emitidos por la Academia del Centro de Innovación y Productividad Cultura T.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/verificar',
  },
  openGraph: {
    title: 'Verificador Oficial de Certificados | CIP',
    description: 'Validación pública en línea de certificados emitidos por el Centro de Innovación y Productividad Cultura T.',
    url: 'https://cip.cultura-t.com/verificar',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Verificador Oficial de Certificados | CIP',
    description: 'Consulta la validez oficial de diplomas y certificados del CIP Cultura T.',
  },
};

export default function VerificarPage() {
  return <VerificadorClient />;
}
