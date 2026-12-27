import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dataRegistry } from '../src/data/moduleRegistry.js';
import { catalogoData } from '../src/data/cursos/catalogo.js';
import { LAB_CATALOG_DATA } from '../src/data/laboratorios/catalogoData.js';
import { GA_ID } from '../src/config/site.js';
import {
  PRODUCTION_ANALYTICS_HOST,
  isProductionAnalyticsHost,
  classifyRouteEvent,
} from '../src/lib/analytics.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

test('Audios formativos - Todos los audioSrc existen en disco como .m4a optimizados (< 1 MB)', () => {
  let audioCount = 0;

  for (const [curso, modules] of Object.entries(dataRegistry)) {
    for (const [modSlug, modData] of Object.entries(modules)) {
      const audioSrc = modData.audioPodcast?.audioSrc;
      if (!audioSrc) continue;

      audioCount++;
      assert.ok(
        audioSrc.endsWith('.m4a'),
        `El audio de ${curso}/${modSlug} debe estar en formato .m4a, recibido: ${audioSrc}`
      );

      const diskPath = path.join(repoRoot, 'public', audioSrc.replace(/^\//, ''));
      assert.ok(
        fs.existsSync(diskPath),
        `No existe el archivo físico de audio para ${curso}/${modSlug}: ${diskPath}`
      );

      const stats = fs.statSync(diskPath);
      assert.ok(
        stats.size > 10_000 && stats.size < 1_000_000,
        `Tamaño fuera de rango óptimo en ${audioSrc}: ${stats.size} bytes`
      );
    }
  }

  assert.equal(audioCount, 12, 'Deben validarse las 12 cápsulas de audio del catálogo');
});

test('Analytics Oficial - GA_ID apunta al flujo activo G-P3HFB9C23G', () => {
  assert.equal(GA_ID, 'G-P3HFB9C23G', 'GA_ID debe ser G-P3HFB9C23G (CIP CULTURA T)');
});

test('SEO Técnico Integral - Hubs, Cursos, Módulos, DataLabs y Sitemap automático', () => {
  const indexablePages = [
    'src/app/(institucional)/academia/page.jsx',
    'src/app/(institucional)/laboratorio/page.jsx',
    'src/app/(institucional)/centro-conocimiento/page.jsx',
    'src/app/(institucional)/centro-conocimiento/documentacion/page.jsx',
    'src/app/(institucional)/centro-conocimiento/proyectos/page.jsx',
    'src/app/(institucional)/verificar/page.jsx',
    'src/app/(institucional)/academia/cursos/[curso]/page.jsx',
    'src/app/(institucional)/academia/cursos/[curso]/[modulo]/page.jsx',
    'src/app/(institucional)/academia/cursos/calculadora-costeo/herramienta/page.jsx',
    'src/app/(institucional)/academia/cursos/propuesta-valor/juego/page.jsx',
  ];

  // Verificar que todos los DataLabs activos tengan updatedAt y página con canonical
  const activeLabs = LAB_CATALOG_DATA.researches.filter((lab) => Boolean(lab.href));
  assert.ok(activeLabs.length >= 6, 'Deben existir al menos 6 DataLabs publicados');

  for (const lab of activeLabs) {
    assert.match(lab.updatedAt || '', /^\d{4}-\d{2}-\d{2}$/, `El DataLab ${lab.href} debe tener updatedAt YYYY-MM-DD`);
    indexablePages.push(`src/app/(institucional)${lab.href}/page.jsx`);
  }

  // Verificar que todos los cursos tengan updatedAt válido
  for (const course of catalogoData.courses) {
    assert.match(course.updatedAt || '', /^\d{4}-\d{2}-\d{2}$/, `El curso ${course.slug} debe tener updatedAt YYYY-MM-DD`);
  }

  for (const relPath of indexablePages) {
    const content = fs.readFileSync(path.join(repoRoot, relPath), 'utf8');
    assert.ok(
      !content.startsWith('"use client"') && !content.startsWith("'use client'"),
      `${relPath} debe ser Server Component para exportar metadata`
    );
    assert.ok(
      content.includes('export const metadata') || content.includes('export async function generateMetadata'),
      `${relPath} debe exportar metadata o generateMetadata`
    );
    assert.ok(content.includes('canonical:'), `${relPath} debe definir URL canonical`);
    assert.ok(content.includes('openGraph:'), `${relPath} debe definir tarjeta openGraph`);
    assert.ok(!content.includes('CIP Next'), `${relPath} no debe arrastrar el sufijo interno "CIP Next"`);
  }

  const certPage = fs.readFileSync(
    path.join(repoRoot, 'src/app/(institucional)/academia/cursos/[curso]/certificacion/page.jsx'),
    'utf8'
  );
  assert.ok(!certPage.includes('CIP Next'), 'certificacion/page.jsx no debe contener "CIP Next"');
  assert.ok(certPage.includes('index: false'), 'certificacion/page.jsx debe tener noindex');

  const sitemapSource = fs.readFileSync(path.join(repoRoot, 'src/app/sitemap.js'), 'utf8');
  assert.ok(sitemapSource.includes('LAB_CATALOG_DATA'), 'sitemap.js debe importar LAB_CATALOG_DATA dinámicamente');
  assert.ok(sitemapSource.includes('documentosCIP'), 'sitemap.js debe importar documentosCIP dinámicamente');
  assert.ok(!sitemapSource.includes('/centro-conocimiento/comunicados'), 'sitemap.js no debe incluir comunicados sin estandarizar');
  assert.ok(!sitemapSource.includes('/centro-conocimiento/publicaciones'), 'sitemap.js no debe incluir redirecciones');
  assert.ok(!sitemapSource.includes('/verificador'), 'sitemap.js no debe incluir alias duplicados');
  assert.ok(!sitemapSource.includes('/certificacion'), 'sitemap.js no debe incluir pantallas vacías de examen /certificacion');
});

test('Analytics Producción y Eventos Clave - Filtro localhost y clasificación de rutas', () => {
  assert.equal(PRODUCTION_ANALYTICS_HOST, 'cip.cultura-t.com');
  assert.equal(isProductionAnalyticsHost('cip.cultura-t.com'), true);
  assert.equal(isProductionAnalyticsHost('localhost'), false);
  assert.equal(isProductionAnalyticsHost('127.0.0.1'), false);
  assert.equal(isProductionAnalyticsHost('0.0.0.0'), false);
  assert.equal(isProductionAnalyticsHost(''), false);
  assert.equal(isProductionAnalyticsHost('preview.example.com'), false);

  assert.deepEqual(
    classifyRouteEvent('/academia/cursos/turismo-comunitario/modulo-1'),
    {
      name: 'cip_modulo_visto',
      params: {
        curso: 'turismo-comunitario',
        modulo: 'modulo-1',
        page_path: '/academia/cursos/turismo-comunitario/modulo-1',
      },
    }
  );

  assert.deepEqual(
    classifyRouteEvent('/laboratorios/sae-colombia'),
    {
      name: 'cip_datalab_visto',
      params: {
        datalab: 'sae-colombia',
        page_path: '/laboratorios/sae-colombia',
      },
    }
  );

  assert.deepEqual(
    classifyRouteEvent('/academia/cursos/calculadora-costeo/herramienta'),
    {
      name: 'cip_herramienta_usada',
      params: {
        herramienta: 'calculadora-costeo/herramienta',
        page_path: '/academia/cursos/calculadora-costeo/herramienta',
      },
    }
  );

  assert.deepEqual(
    classifyRouteEvent('/academia/cursos/propuesta-valor/juego'),
    {
      name: 'cip_herramienta_usada',
      params: {
        herramienta: 'propuesta-valor/juego',
        page_path: '/academia/cursos/propuesta-valor/juego',
      },
    }
  );

  assert.equal(classifyRouteEvent('/'), null);

  const layoutSource = fs.readFileSync(path.join(repoRoot, 'src/app/layout.jsx'), 'utf8');
  assert.ok(layoutSource.includes('PRODUCTION_ANALYTICS_HOST'), 'layout.jsx debe importar PRODUCTION_ANALYTICS_HOST');
  assert.ok(layoutSource.includes('window.location.hostname'), 'layout.jsx debe filtrar GA4 por hostname');
  assert.ok(layoutSource.includes('AnalyticsTracker'), 'layout.jsx debe montar AnalyticsTracker');
});
