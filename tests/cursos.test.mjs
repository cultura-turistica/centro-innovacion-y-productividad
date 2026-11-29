import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogoData } from '../src/data/cursos/catalogo.js';
import { CALCULADORA_DATA } from '../src/data/cursos/calculadora-costeo/calculadoraData.js';
import { dataRegistry } from '../src/data/moduleRegistry.js';

const SUPPORTED_MODULE_KEYS = new Set([
  'header',
  'photoHeader',
  'themeColor',
  'content',
  'infoBlock1',
  'infoBlock2',
  'infoBlockAlert',
  'gridBlock1',
  'dimensionesGrid',
  'photoGallery',
  'photoGallery1',
  'photoGallery2',
  'beforeAfterSliders',
  'phoneMockupBlock',
  'cameraSimulator',
  'archetypeMatcher',
  'colorPsychologyLab',
  'typographyTester',
  'toneBuilder',
  'interactivePillars',
  'reflectionTabs',
  'audioPodcast',
  'actionAccordion',
  'theoryIntro',
  'matchGame',
  'nodeChain',
  'decisionSimulator',
  'caseStudyViewer',
  'empathyMap',
  'caseBlock',
  'storyboardCards',
  'interactiveVectorScene',
  'quizExercise',
  'gapMatrix',
  'productSheet',
  'stepList1',
  'pairMatchGame',
  'comparisonBlock',
  'comparisonCards',
  'audienceSelector',
  'bottleneckSimulator',
  'interactiveCaseStudy',
  'interviewSimulator',
  'matrizPriorizacion',
  'valueFormulaBuilder',
]);

test('Mi Academia - Catálogo de formación continua', () => {
  assert.ok(catalogoData.courses, 'Debe existir la lista de cursos');
  assert.equal(catalogoData.courses.length, 7, 'Deben existir 7 cursos en el catálogo');

  catalogoData.courses.forEach((curso) => {
    assert.ok(curso.slug, 'Cada curso debe tener slug de navegación');
    assert.ok(curso.title, `El curso ${curso.slug} debe tener título`);
    assert.ok(curso.description, `El curso ${curso.slug} debe tener descripción`);
    assert.ok(curso.info, `El curso ${curso.slug} debe tener metadata info`);
    assert.ok(curso.action, `El curso ${curso.slug} debe tener acción/enlace configurado`);
  });
});

test('Herramientas CIP - Integridad de la Calculadora de Costeo', () => {
  assert.ok(CALCULADORA_DATA.initialState, 'La calculadora debe tener un estado inicial estructurado');
  assert.ok(CALCULADORA_DATA.modals, 'La calculadora debe incluir modales explicativos');
  assert.ok(CALCULADORA_DATA.uiLabels, 'La calculadora debe incluir etiquetas de UI');
  assert.equal(
    typeof CALCULADORA_DATA.initialState.percentages.netProfit,
    'number',
    'El margen de utilidad neta debe ser numérico'
  );
  assert.ok(
    CALCULADORA_DATA.initialState.fixedCosts.length > 0,
    'Debe incluir costos fijos predeterminados'
  );
});

test('Mi Academia - Integridad de moduleRegistry y llaves soportadas por [modulo]/page.jsx', () => {
  const expectedCounts = {
    'marca': 5,
    'turismo-comunitario': 6,
    'fotografia': 6,
    'diseno-producto': 7,
    'experiencias-privadas': 5,
  };

  for (const [curso, expectedTotal] of Object.entries(expectedCounts)) {
    const modules = dataRegistry[curso];
    assert.ok(modules, `Debe existir registro de módulos para ${curso}`);
    assert.equal(
      Object.keys(modules).length,
      expectedTotal,
      `${curso} debe tener exactamente ${expectedTotal} módulos`
    );

    for (const [modSlug, modData] of Object.entries(modules)) {
      assert.ok(modData && typeof modData === 'object', `${curso}/${modSlug} debe exportar un objeto`);
      for (const key of Object.keys(modData)) {
        assert.ok(
          SUPPORTED_MODULE_KEYS.has(key),
          `Llave no soportada "${key}" en ${curso}/${modSlug} (no será renderizada por [modulo]/page.jsx)`
        );
      }
    }
  }

  // Regresión de bloques reparados en Paso 5
  assert.ok(dataRegistry.fotografia['modulo-1'].gridBlock1, 'fotografia/modulo-1 debe usar gridBlock1');
  assert.ok(
    Array.isArray(dataRegistry.marca['modulo-1'].content?.sections) &&
      dataRegistry.marca['modulo-1'].content.sections.length >= 2,
    'marca/modulo-1 debe incluir content.sections'
  );
});
