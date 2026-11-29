import React from 'react';
import VerificadorClient from '../verificar/VerificadorClient';

export const metadata = {
  title: 'Verificador Oficial de Certificados',
  description: 'Consulta y valida en tiempo real la autenticidad de los certificados emitidos por el Centro de Innovación y Productividad Cultura T.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/verificar',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function VerificadorAliasPage() {
  return <VerificadorClient />;
}
