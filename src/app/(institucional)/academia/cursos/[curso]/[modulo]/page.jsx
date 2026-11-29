import React from 'react';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';

// Layout and Navigation (críticos above-the-fold)
import CourseModuleLayout from '@/components/layout/CourseModuleLayout';
import ModuleHero from '@/components/ui/interactivos/ModuleHero';
import ModuleNavigation from '@/components/ui/interactivos/ModuleNavigation';
import PhotoHero from '@/components/ui/interactivos/PhotoHero';

// Code-splitting dinámico de componentes interactivos por módulo
const MentorGuide = dynamic(() => import('@/components/ui/interactivos/MentorGuide'));
const ComparisonCards = dynamic(() => import('@/components/ui/interactivos/ComparisonCards'));
const ArchetypeMatcher = dynamic(() => import('@/components/ui/interactivos/ArchetypeMatcher'));
const ArtQuote = dynamic(() => import('@/components/ui/interactivos/ArtQuote'));
const GridBlock = dynamic(() => import('@/components/ui/interactivos/GridBlock'));
const ColorPsychologyLab = dynamic(() => import('@/components/ui/interactivos/ColorPsychologyLab'));
const TypographyTester = dynamic(() => import('@/components/ui/interactivos/TypographyTester'));
const ToneBuilder = dynamic(() => import('@/components/ui/interactivos/ToneBuilder'));

const InfoBlock = dynamic(() => import('@/components/ui/interactivos/InfoBlock'));
const PhotoGallery = dynamic(() => import('@/components/ui/interactivos/PhotoGallery'));
const BeforeAfterSlider = dynamic(() => import('@/components/ui/interactivos/BeforeAfterSlider'));
const PhoneMockupBlock = dynamic(() => import('@/components/ui/interactivos/PhoneMockupBlock'));
const CameraSimulator = dynamic(() => import('@/components/ui/interactivos/CameraSimulator'));

const InteractivePillars = dynamic(() => import('@/components/ui/interactivos/InteractivePillars'));
const ReflectionTabs = dynamic(() => import('@/components/ui/interactivos/ReflectionTabs'));
const AudioPodcast = dynamic(() => import('@/components/academia/AudioPodcast'));
const ActionAccordion = dynamic(() => import('@/components/ui/interactivos/ActionAccordion'));
const TheoryIntro = dynamic(() => import('@/components/ui/interactivos/TheoryIntro'));
const MatchGame = dynamic(() => import('@/components/ui/interactivos/MatchGame'));
const NodeChain = dynamic(() => import('@/components/ui/interactivos/NodeChain'));
const DecisionSimulator = dynamic(() => import('@/components/ui/interactivos/DecisionSimulator'));
const CaseStudyViewer = dynamic(() => import('@/components/ui/interactivos/CaseStudyViewer'));

const EmpathyMap = dynamic(() => import('@/components/ui/interactivos/EmpathyMap'));
const CaseBlock = dynamic(() => import('@/components/ui/interactivos/CaseBlock'));
const StoryboardCards = dynamic(() => import('@/components/ui/interactivos/StoryboardCards'));
const InteractiveVectorScene = dynamic(() => import('@/components/ui/interactivos/InteractiveVectorScene'));
const QuizExercise = dynamic(() => import('@/components/ui/interactivos/QuizExercise'));
const GapMatrix = dynamic(() => import('@/components/ui/interactivos/GapMatrix'));
const ProductSheet = dynamic(() => import('@/components/ui/interactivos/ProductSheet'));
const StepList = dynamic(() => import('@/components/ui/interactivos/StepList'));
const PairMatchGame = dynamic(() => import('@/components/ui/interactivos/PairMatchGame'));
const ComparisonBlock = dynamic(() => import('@/components/ui/interactivos/ComparisonBlock'));

const AudienceSelector = dynamic(() => import('@/components/ui/interactivos/AudienceSelector'));
const BottleneckSimulator = dynamic(() => import('@/components/ui/interactivos/BottleneckSimulator'));
const InteractiveCaseStudy = dynamic(() => import('@/components/ui/interactivos/InteractiveCaseStudy'));
const InterviewSimulator = dynamic(() => import('@/components/ui/interactivos/InterviewSimulator'));
const MatrizPriorizacion = dynamic(() => import('@/components/ui/interactivos/MatrizPriorizacion'));
import ValueFormulaBuilder from '@/components/ui/interactivos/ValueFormulaBuilder';

// Registry
import { dataRegistry } from '@/data/moduleRegistry';
import { getCourseConfig } from '@/data/courseRegistry';

// Helpers para resolver títulos y descripciones temáticas reales de cada cápsula
function resolveModuleSeo(moduloData, modulo) {
  const headerObj = moduloData.header || moduloData.photoHeader || {};
  const rawTitle =
    headerObj.title ||
    [headerObj.titlePart1, headerObj.titlePart2].filter(Boolean).join(' ').replace(/\s+/g, ' ') ||
    `Módulo ${modulo.split('-')[1]}`;
  const cleanTitle = rawTitle.replace(/^Módulo\s+\d+\s*:\s*/i, '').trim();
  const rawDesc = (headerObj.description || '').replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim();
  return { rawTitle, cleanTitle, rawDesc };
}

// SEO Metadatos Dinámicos Orientados a Búsqueda Estudiantil
export async function generateMetadata({ params }) {
  const { curso, modulo } = await params;
  const courseData = dataRegistry[curso];
  
  if (!courseData || !courseData[modulo]) {
    return { title: 'Módulo no encontrado' };
  }
  
  const moduloData = courseData[modulo];
  const config = getCourseConfig(curso);
  const { cleanTitle, rawDesc } = resolveModuleSeo(moduloData, modulo);
  const canonicalUrl = `https://cip.cultura-t.com/academia/cursos/${curso}/${modulo}`;
  const seoTitle = `${cleanTitle} — ${config.title}`;
  const seoDescription = rawDesc || `Cápsula práctica sobre ${cleanTitle} del curso ${config.title} para estudiantes y gestores turísticos en Colombia.`;
  
  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${seoTitle} | CIP Cultura T`,
      description: seoDescription,
      url: canonicalUrl,
      siteName: 'Centro de Innovación y Productividad Cultura T',
      locale: 'es_CO',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seoTitle} | CIP Cultura T`,
      description: seoDescription,
    },
  };
}

// Static Export requirement
export async function generateStaticParams() {
  const params = [];
  for (const curso in dataRegistry) {
    for (const modulo in dataRegistry[curso]) {
      params.push({ curso, modulo });
    }
  }
  return params;
}

export default async function DynamicModulePage({ params }) {
  const { curso, modulo } = await params; 

  const courseData = dataRegistry[curso];
  if (!courseData) return notFound();

  const moduloData = courseData[modulo];
  if (!moduloData) return notFound();

  const config = getCourseConfig(curso);

  // Parsing next/prev
  const moduloNumber = parseInt(modulo.split('-')[1]);
  const nextModuloData = courseData[`modulo-${moduloNumber + 1}`];

  const themeColor = config.themeColor || "#e11d48";
  const courseTitle = config.title || curso.replace(/-/g, ' ').toUpperCase();
  const { cleanTitle, rawDesc } = resolveModuleSeo(moduloData, modulo);
  const canonicalUrl = `https://cip.cultura-t.com/academia/cursos/${curso}/${modulo}`;

  const moduleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        name: cleanTitle,
        description: rawDesc || `Cápsula formativa sobre ${cleanTitle} del curso ${courseTitle}.`,
        url: canonicalUrl,
        inLanguage: 'es-CO',
        learningResourceType: 'Interactive Module',
        educationalLevel: 'Formación Continua en Turismo y Desarrollo Territorial',
        isAccessibleForFree: true,
        isPartOf: {
          '@type': 'Course',
          name: courseTitle,
          url: `https://cip.cultura-t.com/academia/cursos/${curso}`,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'Centro de Innovación y Productividad Cultura T',
            url: 'https://cip.cultura-t.com',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://cip.cultura-t.com' },
          { '@type': 'ListItem', position: 2, name: 'Academia', item: 'https://cip.cultura-t.com/academia' },
          { '@type': 'ListItem', position: 3, name: courseTitle, item: `https://cip.cultura-t.com/academia/cursos/${curso}` },
          { '@type': 'ListItem', position: 4, name: cleanTitle, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <CourseModuleLayout 
      breadcrumbCourseTitle={courseTitle}
      breadcrumbCourseUrl={`/academia/cursos/${curso}`}
      moduleTitle={cleanTitle}
      themeColor={themeColor}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(moduleJsonLd) }}
      />
      {/* 1. Header (Resolviendo colisión ModuleHero vs PhotoHero explícitamente sin duck-typing de JSON) */}
      {moduloData.photoHeader && (
        <PhotoHero data={moduloData.photoHeader} themeColor={themeColor} />
      )}
      {moduloData.header && (
        <ModuleHero data={moduloData.header} themeColor={themeColor} />
      )}

      {/* Componentes Genéricos y de Fotografía (Phase 3) */}
      {moduloData.infoBlock1 && (
        <InfoBlock data={moduloData.infoBlock1} themeColor={themeColor} />
      )}
      
      {moduloData.gridBlock1 && (
        <GridBlock 
          data={moduloData.gridBlock1} 
          themeColor={themeColor} 
          columns={moduloData.gridBlock1.columns || 3} 
        />
      )}

      {moduloData.photoGallery && (
        <PhotoGallery data={moduloData.photoGallery} themeColor={themeColor} />
      )}
      
      {moduloData.photoGallery1 && (
        <PhotoGallery data={moduloData.photoGallery1} themeColor={themeColor} />
      )}
      
      {moduloData.photoGallery2 && (
        <PhotoGallery data={moduloData.photoGallery2} themeColor={themeColor} />
      )}

      {moduloData.beforeAfterSliders && moduloData.beforeAfterSliders.map((slider, idx) => (
        <BeforeAfterSlider key={slider.id || idx} {...slider} title={slider.title} themeColor={themeColor} />
      ))}

      {moduloData.phoneMockupBlock && (
        <PhoneMockupBlock data={moduloData.phoneMockupBlock} themeColor={themeColor} />
      )}

      {moduloData.cameraSimulator && (
        <CameraSimulator data={moduloData.cameraSimulator} themeColor={themeColor} />
      )}

      {moduloData.infoBlock2 && (
        <InfoBlock data={moduloData.infoBlock2} themeColor={themeColor} />
      )}

      {/* Componentes de Marca (Phase 1) - Renderizado Condicional Puro */}
      
      {/* Módulo 1 */}
      {moduloData.content?.mentor && (
        <MentorGuide data={moduloData.content.mentor} themeColor={themeColor} />
      )}

      {moduloData.content?.sections?.length > 0 && (
        <section className="max-w-5xl mx-auto my-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {moduloData.content.sections.map((section, idx) => (
            <div
              key={section.title || idx}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm"
            >
              <h3 className="text-xl font-black text-slate-900 mb-3">
                {section.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </section>
      )}

      {moduloData.content?.comparisonData && (
        <ComparisonCards data={moduloData.content.comparisonData} />
      )}

      {moduloData.content?.quote && (
        <ArtQuote 
          quote={moduloData.content.quote.quote} 
          author={moduloData.content.quote.author} 
          role={moduloData.content.quote.role} 
          themeColor={themeColor} 
        />
      )}

      {moduloData.content?.gridData && (
        <div className="pb-16 max-w-5xl mx-auto -mt-8 relative z-10">
          <GridBlock 
            data={moduloData.content.gridData} 
            themeColor={themeColor} 
            themeBg="bg-white" 
            themeBorder="border-slate-100" 
            columns={3} 
          />
        </div>
      )}

      {/* Módulos 2-5 (Nuevas llaves estructuradas) */}
      {moduloData.archetypeMatcher && (
        <div className="py-12">
          <ArchetypeMatcher data={moduloData.archetypeMatcher} themeColor={themeColor} />
        </div>
      )}

      {moduloData.colorPsychologyLab && (
        <div className="py-12">
          <ColorPsychologyLab data={moduloData.colorPsychologyLab} />
        </div>
      )}

      {moduloData.typographyTester && (
        <div className="py-12">
          <TypographyTester data={moduloData.typographyTester} />
        </div>
      )}

      {moduloData.toneBuilder && (
        <div className="py-12">
          <ToneBuilder data={moduloData.toneBuilder} />
        </div>
      )}

      {/* Componentes de Turismo Comunitario (Phase 2) */}
      
      {moduloData.audioPodcast && (
        <AudioPodcast data={moduloData.audioPodcast} />
      )}

      {moduloData.actionAccordion && (
        <ActionAccordion data={moduloData.actionAccordion} />
      )}

      {moduloData.theoryIntro && (
        <TheoryIntro data={moduloData.theoryIntro} />
      )}

      {moduloData.comparisonCards && (
        <ComparisonCards data={moduloData.comparisonCards} />
      )}

      {moduloData.interactivePillars && (
        <InteractivePillars data={moduloData.interactivePillars} />
      )}

      {moduloData.matchGame && (
        <MatchGame data={moduloData.matchGame} />
      )}

      {moduloData.nodeChain && (
        <NodeChain data={moduloData.nodeChain} />
      )}

      {moduloData.decisionSimulator && (
        <DecisionSimulator data={moduloData.decisionSimulator} />
      )}

      {moduloData.caseStudyViewer && (
        <CaseStudyViewer data={moduloData.caseStudyViewer} />
      )}

      {moduloData.reflectionTabs && (
        <ReflectionTabs data={moduloData.reflectionTabs} />
      )}

      {/* Componentes de Diseño de Producto (Phase 4) */}
      
      {moduloData.empathyMap && (
        <EmpathyMap data={moduloData.empathyMap} themeColor={themeColor} />
      )}

      {moduloData.caseBlock && (
        <CaseBlock data={moduloData.caseBlock} themeColor={themeColor} />
      )}

      {moduloData.storyboardCards && (
        <StoryboardCards data={moduloData.storyboardCards} themeColor={themeColor} />
      )}

      {moduloData.interactiveVectorScene && (
        <InteractiveVectorScene />
      )}

      {moduloData.quizExercise && (
        <QuizExercise data={moduloData.quizExercise} themeColor={themeColor} />
      )}

      {moduloData.gapMatrix && (
        <GapMatrix data={moduloData.gapMatrix} themeColor={themeColor} />
      )}

      {moduloData.productSheet && (
        <ProductSheet data={moduloData.productSheet} themeColor={themeColor} />
      )}

      {moduloData.stepList1 && (
        <StepList data={moduloData.stepList1} themeColor={themeColor} />
      )}

      {moduloData.pairMatchGame && (
        <PairMatchGame data={moduloData.pairMatchGame} themeColor={themeColor} />
      )}

      {moduloData.comparisonBlock && (
        <ComparisonBlock data={moduloData.comparisonBlock} themeColor={themeColor} />
      )}

      {moduloData.infoBlockAlert && (
        <InfoBlock data={moduloData.infoBlockAlert} themeColor={themeColor} />
      )}

      {/* Componentes de Experiencias Privadas (Phase 5) */}
      
      {moduloData.interviewSimulator && (
        <InterviewSimulator data={moduloData.interviewSimulator} themeColor={themeColor} />
      )}

      {moduloData.valueFormulaBuilder && (
        <ValueFormulaBuilder data={moduloData.valueFormulaBuilder} themeColor={themeColor} />
      )}

      {moduloData.bottleneckSimulator && (
        <BottleneckSimulator data={moduloData.bottleneckSimulator} themeColor={themeColor} />
      )}

      {moduloData.audienceSelector && (
        <AudienceSelector data={moduloData.audienceSelector} themeColor={themeColor} />
      )}

      {moduloData.matrizPriorizacion && (
        <MatrizPriorizacion data={moduloData.matrizPriorizacion} themeColor={themeColor} />
      )}

      {moduloData.interactiveCaseStudy && (
        <InteractiveCaseStudy data={moduloData.interactiveCaseStudy} themeColor={themeColor} />
      )}
      
      {moduloData.dimensionesGrid && (
        <GridBlock data={moduloData.dimensionesGrid} themeColor={themeColor} columns={3} />
      )}

      {/* 4. Navegación Inferior */}
      <ModuleNavigation 
        prevUrl={moduloNumber > 1 ? `/academia/cursos/${curso}/modulo-${moduloNumber - 1}` : null}
        nextUrl={nextModuloData ? `/academia/cursos/${curso}/modulo-${moduloNumber + 1}` : `/academia/cursos/${curso}/certificacion`}
        courseUrl={`/academia/cursos/${curso}`}
        themeColor={themeColor}
      />
    </CourseModuleLayout>
  );
}
