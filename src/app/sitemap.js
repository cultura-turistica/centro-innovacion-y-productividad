import { catalogoData } from '@/data/cursos/catalogo';
import { dataRegistry } from '@/data/moduleRegistry';
import { SITE_URL, COURSE_VIDEOS, toSitemapVideos } from '@/config/site';

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = SITE_URL;
  const currentDate = new Date();

  // 1. Rutas Principales e Institucionales
  const mainRoutes = [
    { url: baseUrl, lastModified: currentDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/academia`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/laboratorio`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/centro-conocimiento`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/centro-conocimiento/proyectos`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/centro-conocimiento/publicaciones`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/verificar`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.7 },
  ];

  // 2. Laboratorios de Datos
  const labRoutes = [
    { url: `${baseUrl}/laboratorios/anatomia-del-turista`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/laboratorios/atractivos-turisticos`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/laboratorios/auditoria-secop`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/laboratorios/carbono`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/laboratorios/sae-colombia`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/laboratorios/tolima`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
  ];

  // 3. Cursos (Syllabus, Herramienta, Juego y Certificación con Videos desde @/config/site)
  const courseRoutes = [];
  catalogoData.courses.forEach((course) => {
    const courseEntry = {
      url: `${baseUrl}/academia/cursos/${course.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85
    };

    if (COURSE_VIDEOS[course.slug]) {
      courseEntry.videos = toSitemapVideos(COURSE_VIDEOS[course.slug]);
    }

    courseRoutes.push(courseEntry);

    if (course.slug === 'calculadora-costeo') {
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/calculadora-costeo/herramienta`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.8
      });
    } else if (course.slug === 'propuesta-valor') {
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/propuesta-valor/juego`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.9,
        videos: toSitemapVideos(COURSE_VIDEOS['propuesta-valor'].slice(1)) // Los 4 pilares interactivos
      });
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/propuesta-valor/certificacion`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.8
      });
    } else {
      courseRoutes.push({
        url: `${baseUrl}/academia/cursos/${course.slug}/certificacion`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.75
      });
    }
  });

  // 4. Módulos individuales de los Cursos
  const moduleRoutes = [];
  for (const curso in dataRegistry) {
    for (const modulo in dataRegistry[curso]) {
      moduleRoutes.push({
        url: `${baseUrl}/academia/cursos/${curso}/${modulo}`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.7
      });
    }
  }

  return [
    ...mainRoutes,
    ...labRoutes,
    ...courseRoutes,
    ...moduleRoutes
  ];
}
