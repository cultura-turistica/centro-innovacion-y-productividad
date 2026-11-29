import React from 'react';
import { COURSE_VIDEOS, toSchemaVideoObjects } from '@/config/site';
import { notFound } from 'next/navigation';
import CourseSyllabusLayout from '@/components/layout/CourseSyllabusLayout';
import { getCourseConfig } from '@/data/courseRegistry';

export async function generateMetadata({ params }) {
  const { curso } = await params;
  const config = getCourseConfig(curso);
  if (!config) return { title: 'Curso no encontrado' };

  let syllabusData = null;
  try {
    const syllabusModule = await import(`@/data/cursos/${curso}/syllabus`);
    syllabusData = syllabusModule.syllabusData;
  } catch (e) {
    // ignore
  }

  const coverImage = syllabusData?.sidebar?.video?.coverImage || '/assets/images/portada_propuesta.webp';

  return {
    title: `${config.title} | CIP`,
    description: config.description,
    alternates: {
      canonical: `https://cip.cultura-t.com/academia/cursos/${curso}`,
    },
    openGraph: {
      title: `${config.title} | CIP`,
      description: config.description,
      url: `https://cip.cultura-t.com/academia/cursos/${curso}`,
      siteName: 'Centro de Innovación y Productividad Cultura T',
      locale: 'es_CO',
      type: 'website',
      images: [
        {
          url: `https://cip.cultura-t.com${coverImage}`,
          alt: config.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${config.title} | CIP`,
      description: config.description,
      images: [`https://cip.cultura-t.com${coverImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export async function generateStaticParams() {
  const { catalogoData } = await import('@/data/cursos/catalogo');
  return catalogoData.courses.map(course => ({ curso: course.slug }));
}

export default async function DynamicSyllabusPage({ params }) {
  const { curso } = await params;
  const config = getCourseConfig(curso);

  if (!config) {
    return notFound();
  }

  let syllabusData = null;
  try {
    const syllabusModule = await import(`@/data/cursos/${curso}/syllabus`);
    syllabusData = syllabusModule.syllabusData;
  } catch (error) {
    console.error(`Syllabus data not found for course: ${curso}`);
    return notFound();
  }

  // Generación dinámica de Schema.org estructurado para rastreadores (Googlebot / Bingbot)
  const modulesList = (syllabusData.modules || syllabusData.syllabus || []).map((m) => ({
    '@type': 'Course',
    name: m.title || `Módulo ${m.id}`,
    description: m.description || '',
    timeRequired: m.duration || m.time || 'PT20M',
  }));

  const graphItems = [
    {
      '@type': 'Course',
      name: config.title,
      description: config.description,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'Centro de Innovación y Productividad Cultura T',
        url: 'https://cip.cultura-t.com',
      },
      timeRequired: curso === 'propuesta-valor' ? 'PT2H' : 'PT3H',
      isAccessibleForFree: true,
      inLanguage: 'es',
      hasPart: modulesList,
    },
  ];

  if (COURSE_VIDEOS[curso]) {
    graphItems.push(...toSchemaVideoObjects(COURSE_VIDEOS[curso]));
  } else if (syllabusData.sidebar?.video?.youtubeId) {
    const yId = syllabusData.sidebar.video.youtubeId;
    graphItems.push({
      '@type': 'VideoObject',
      name: `Video Explicativo: ${config.title}`,
      description: config.description,
      thumbnailUrl: [`https://img.youtube.com/vi/${yId}/hqdefault.jpg`],
      uploadDate: '2026-09-01T08:00:00-05:00',
      contentUrl: `https://www.youtube.com/watch?v=${yId}`,
      embedUrl: `https://www.youtube.com/embed/${yId}`,
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graphItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseSyllabusLayout 
        data={syllabusData} 
        themeColor={config.themeColor} 
        themeBg={config.themeBg} 
        selectionColor={`selection:${config.themeBg.replace('bg-', 'bg-')}`}
        baseUrl={`/academia/cursos/${curso}`} 
      />
    </>
  );
}

