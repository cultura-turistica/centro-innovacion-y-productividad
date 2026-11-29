/**
 * Fuente Única de Verdad (SSOT) para URLs institucionales, Analytics,
 * Cloud Functions y Catálogo Oficial de Videos de Cursos.
 */

export const SITE_URL = 'https://cip.cultura-t.com';

export const GA_ID = 'G-P3HFB9C23G';
export const GA_IDS = [GA_ID];

export const CERT_FUNCTION_URL =
  process.env.NEXT_PUBLIC_CERTIFICATE_FUNCTION_URL ||
  'https://generarcertificado-2qzva7tuba-uc.a.run.app';

export const COURSE_VIDEOS = {
  'propuesta-valor': [
    {
      title: 'Propuesta de Valor - Introducción y Metodología Oficial Strategyzer',
      thumbnail_loc: 'https://img.youtube.com/vi/I4wFG7PGg4g/maxresdefault.jpg',
      description:
        'Aprende jugando con la metodología de Alexander Osterwalder (Strategyzer) para crear experiencias de turismo y cultura con encaje de mercado.',
      content_loc: 'https://www.youtube.com/watch?v=I4wFG7PGg4g',
      player_loc: 'https://www.youtube.com/embed/I4wFG7PGg4g',
      uploadDate: '2026-10-01T08:00:00-05:00',
    },
    {
      title: 'Pilar 1: El Lienzo del Cliente - Trabajos, Dolores y Alegrías',
      thumbnail_loc: 'https://img.youtube.com/vi/RDiJO7afNTc/hqdefault.jpg',
      description:
        'Descubre los trabajos funcionales, sociales y emocionales del visitante antes de diseñar tu solución y evita la trampa de la solución.',
      content_loc: 'https://www.youtube.com/watch?v=RDiJO7afNTc',
      player_loc: 'https://www.youtube.com/embed/RDiJO7afNTc',
      uploadDate: '2026-10-01T08:00:00-05:00',
    },
    {
      title: 'Pilar 2: El Mapa de Valor y los 3 Encajes - Solución, Mercado y Negocio',
      thumbnail_loc: 'https://img.youtube.com/vi/Cdok6lb5O_0/hqdefault.jpg',
      description:
        'Conecta tu oferta con los dolores reales, valida con la multitud orgánica en el mercado y estructura un modelo de negocio rentable.',
      content_loc: 'https://www.youtube.com/watch?v=Cdok6lb5O_0',
      player_loc: 'https://www.youtube.com/embed/Cdok6lb5O_0',
      uploadDate: '2026-10-01T08:00:00-05:00',
    },
    {
      title: 'Pilar 3: Probar sin Quebrar - Experimentos Lean',
      thumbnail_loc: 'https://img.youtube.com/vi/coTyxfvqpgY/hqdefault.jpg',
      description:
        'Protege tu capital de inversión ejecutando experimentos rápidos y económicos de $200 USD antes de construir infraestructura costosa.',
      content_loc: 'https://www.youtube.com/watch?v=coTyxfvqpgY',
      player_loc: 'https://www.youtube.com/embed/coTyxfvqpgY',
      uploadDate: '2026-10-01T08:00:00-05:00',
    },
    {
      title: 'Pilar 4: El Filtro de Feedback y el Pivote Estratégico',
      thumbnail_loc: 'https://img.youtube.com/vi/VyEzitobXAc/hqdefault.jpg',
      description:
        'Aprende cuándo decir SÍ a un dolor real y cuándo decir NO con firmeza a sugerencias fuera de foco que arruinan tu propuesta de valor.',
      content_loc: 'https://www.youtube.com/watch?v=VyEzitobXAc',
      player_loc: 'https://www.youtube.com/embed/VyEzitobXAc',
      uploadDate: '2026-10-01T08:00:00-05:00',
    },
  ],
  'turismo-comunitario': [
    {
      title: 'Ruta de Formación Turismo Comunitario',
      thumbnail_loc: 'https://img.youtube.com/vi/-eqqzauu3Hk/hqdefault.jpg',
      description:
        'Desarrollo de capacidades para la gestión comunitaria de rutas turísticas sostenibles.',
      content_loc: 'https://www.youtube.com/watch?v=-eqqzauu3Hk',
      player_loc: 'https://www.youtube.com/embed/-eqqzauu3Hk',
      uploadDate: '2026-09-01T08:00:00-05:00',
    },
  ],
  'diseno-producto': [
    {
      title: 'Diseño de Producto Turístico Territorial',
      thumbnail_loc: 'https://img.youtube.com/vi/-h7XRblQX0c/hqdefault.jpg',
      description:
        'Metodología de 7 pasos para transformar recursos locales en experiencias de alto valor.',
      content_loc: 'https://www.youtube.com/watch?v=-h7XRblQX0c',
      player_loc: 'https://www.youtube.com/embed/-h7XRblQX0c',
      uploadDate: '2026-09-01T08:00:00-05:00',
    },
  ],
  'calculadora-costeo': [
    {
      title: 'Calculadora de Costeo Turístico',
      thumbnail_loc: 'https://img.youtube.com/vi/LWCyv7y7ylA/hqdefault.jpg',
      description:
        'Herramienta interactiva para estructurar y proyectar costos, gastos y rentabilidad con metodología PNUD.',
      content_loc: 'https://www.youtube.com/watch?v=LWCyv7y7ylA',
      player_loc: 'https://www.youtube.com/embed/LWCyv7y7ylA',
      uploadDate: '2026-09-01T08:00:00-05:00',
    },
  ],
  'marca': [
    {
      title: 'Diseño de Marca e Identidad Visual',
      thumbnail_loc: 'https://img.youtube.com/vi/oVrqPz-IUec/hqdefault.jpg',
      description:
        'Arquitectura visual, psicología del color y arquetipos de marca para el turismo.',
      content_loc: 'https://www.youtube.com/watch?v=oVrqPz-IUec',
      player_loc: 'https://www.youtube.com/embed/oVrqPz-IUec',
      uploadDate: '2026-09-01T08:00:00-05:00',
    },
  ],
  'fotografia': [
    {
      title: 'Fundamentos y Composición Fotográfica',
      thumbnail_loc: 'https://img.youtube.com/vi/g2Mn3Nu4HSo/hqdefault.jpg',
      description:
        'Domina la luz, el encuadre y las reglas visuales para crear fotografías turísticas de impacto.',
      content_loc: 'https://www.youtube.com/watch?v=g2Mn3Nu4HSo',
      player_loc: 'https://www.youtube.com/embed/g2Mn3Nu4HSo',
      uploadDate: '2026-09-01T08:00:00-05:00',
    },
  ],
};

/**
 * Convierte entradas de COURSE_VIDEOS al formato Schema.org VideoObject para JSON-LD.
 */
export function toSchemaVideoObjects(videos = []) {
  return videos.map((v) => ({
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: [v.thumbnail_loc],
    uploadDate: v.uploadDate || '2026-09-01T08:00:00-05:00',
    contentUrl: v.content_loc,
    embedUrl: v.player_loc,
  }));
}

/**
 * Devuelve entradas limpias para sitemap.xml (sin campos extra de JSON-LD).
 */
export function toSitemapVideos(videos = []) {
  return videos.map(({ title, thumbnail_loc, description, content_loc, player_loc }) => ({
    title,
    thumbnail_loc,
    description,
    content_loc,
    player_loc,
  }));
}

