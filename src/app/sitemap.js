import { catalogoData } from '@/data/cursos/catalogo';
import { dataRegistry } from '@/data/moduleRegistry';
import { LAB_CATALOG_DATA } from '@/data/laboratorios/catalogoData';
import { documentosCIP } from '@/data/centro-conocimiento/documentacionData';
import { SITE_URL } from '@/config/site';

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = SITE_URL;

  // Fechas reales de última actualización de hubs institucionales (evita invalidar señales <lastmod> en Google)
  const latestLabDate = LAB_CATALOG_DATA.researches
    .filter((lab) => lab.href && lab.updatedAt)
    .map((lab) => lab.updatedAt)
    .toSorted()
    .at(-1) || '2026-11-29';

  const latestCourseDate = catalogoData.courses
    .filter((c) => c.updatedAt)
    .map((c) => c.updatedAt)
    .toSorted()
    .at(-1) || '2026-11-29';

  const latestDocDate = documentosCIP
    .filter((d) => d.updatedAt)
    .map((d) => d.updatedAt)
    .toSorted()
    .at(-1) || '2026-12-26';

  // 1. Rutas Principales e Institucionales Indexables
  const mainRoutes = [
    { url: baseUrl, lastModified: new Date('2026-11-29'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/academia`, lastModified: new Date(latestCourseDate), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/laboratorio`, lastModified: new Date(latestLabDate), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/centro-conocimiento`, lastModified: new Date(latestDocDate), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/centro-conocimiento/documentacion`, lastModified: new Date(latestDocDate), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/centro-conocimiento/proyectos`, lastModified: new Date('2026-11-29'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/verificar`, lastModified: new Date('2026-11-29'), changeFrequency: 'monthly', priority: 0.6 },
  ];

  // 2. Laboratorios de Datos (100% automáticos desde LAB_CATALOG_DATA)
  const labRoutes = LAB_CATALOG_DATA.researches
    .filter((lab) => Boolean(lab.href))
    .map((lab) => ({
      url: `${baseUrl}${lab.href}`,
      lastModified: new Date(lab.updatedAt || '2026-11-29'),
      changeFrequency: 'monthly',
      priority: 0.9,
    }));

  // 3. Cursos, Herramientas y Simuladores Indexables
  const courseDateBySlug = Object.fromEntries(
    catalogoData.courses.map((c) => [c.slug, c.updatedAt || '2026-11-29'])
  );

  const courseRoutes = [];
  catalogoData.courses.forEach((course) => {
    const courseModDate = new Date(course.updatedAt || '2026-11-29');
    const courseEntry = {
      url: `${baseUrl}/academia/cursos/${course.slug}`,
      lastModified: courseModDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    };

    courseRoutes.push(courseEntry);

    if (course.slug === 'calculadora-costeo') {
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/calculadora-costeo/herramienta`,
        lastModified: courseModDate,
        changeFrequency: 'monthly',
        priority: 0.85,
      });
    } else if (course.slug === 'propuesta-valor') {
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/propuesta-valor/juego`,
        lastModified: courseModDate,
        changeFrequency: 'monthly',
        priority: 0.9,
      });
    }
  });

  // 4. Cápsulas / Módulos individuales de los Cursos (prioridad alta para búsquedas estudiantiles)
  const moduleRoutes = [];
  for (const curso in dataRegistry) {
    const modDate = new Date(courseDateBySlug[curso] || '2026-11-29');
    for (const modulo in dataRegistry[curso]) {
      moduleRoutes.push({
        url: `${baseUrl}/academia/cursos/${curso}/${modulo}`,
        lastModified: modDate,
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return [
    ...mainRoutes,
    ...labRoutes,
    ...courseRoutes,
    ...moduleRoutes,
  ];
}
