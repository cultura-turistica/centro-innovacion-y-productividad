import CalculadoraCosteo from '@/components/ui/Academia/CalculadoraCosteo/CalculadoraCosteo';

export const metadata = {
  title: 'Calculadora de Costeo de Paquetes Turísticos (Metodología PNUD)',
  description: 'Herramienta gratuita e interactiva para calcular costos fijos, costos variables, punto de equilibrio, comisiones de agencias y precio de venta de paquetes turísticos.',
  alternates: {
    canonical: 'https://cip.cultura-t.com/academia/cursos/calculadora-costeo/herramienta',
  },
  openGraph: {
    title: 'Calculadora de Costeo Turístico (Metodología PNUD) | CIP Cultura T',
    description: 'Calcula costos, comisiones y precios rentables para experiencias y paquetes turísticos.',
    url: 'https://cip.cultura-t.com/academia/cursos/calculadora-costeo/herramienta',
    siteName: 'Centro de Innovación y Productividad Cultura T',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadora de Costeo Turístico (Metodología PNUD)',
    description: 'Herramienta gratuita de costeo y rentabilidad para paquetes turísticos.',
  },
};

export default function CalculadoraCosteoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculadora de Costeo de Paquetes Turísticos',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    isAccessibleForFree: true,
    inLanguage: 'es-CO',
    url: 'https://cip.cultura-t.com/academia/cursos/calculadora-costeo/herramienta',
    description: 'Herramienta interactiva para estructurar costos fijos, variables, margen de utilidad y comisiones de paquetes turísticos con metodología PNUD.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Centro de Innovación y Productividad Cultura T',
      url: 'https://cip.cultura-t.com',
    },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CalculadoraCosteo />
    </div>
  );
}
