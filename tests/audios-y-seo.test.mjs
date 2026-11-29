import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dataRegistry } from '../src/data/moduleRegistry.js';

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

test('SEO Técnico - Hubs institucionales exportan metadata con canonical y sitemap omite redirecciones', () => {
  const indexableHubs = [
    'src/app/(institucional)/academia/page.jsx',
    'src/app/(institucional)/laboratorio/page.jsx',
    'src/app/(institucional)/centro-conocimiento/page.jsx',
    'src/app/(institucional)/centro-conocimiento/proyectos/page.jsx',
    'src/app/(institucional)/verificar/page.jsx',
  ];

  for (const relPath of indexableHubs) {
    const content = fs.readFileSync(path.join(repoRoot, relPath), 'utf8');
    assert.ok(
      !content.startsWith('"use client"') && !content.startsWith("'use client'"),
      `${relPath} debe ser Server Component para exportar metadata`
    );
    assert.ok(content.includes('export const metadata'), `${relPath} debe exportar metadata`);
    assert.ok(content.includes('canonical:'), `${relPath} debe definir URL canonical`);
    assert.ok(content.includes('openGraph:'), `${relPath} debe definir tarjeta openGraph`);
  }

  const sitemapSource = fs.readFileSync(path.join(repoRoot, 'src/app/sitemap.js'), 'utf8');

  assert.ok(sitemapSource.includes('/academia'));
  assert.ok(sitemapSource.includes('/laboratorio'));
  assert.ok(sitemapSource.includes('/centro-conocimiento'));
  assert.ok(sitemapSource.includes('/centro-conocimiento/proyectos'));
  assert.ok(sitemapSource.includes('/verificar'));
  assert.ok(
    !sitemapSource.includes('/centro-conocimiento/publicaciones'),
    'sitemap.js no debe incluir la ruta de redirección /centro-conocimiento/publicaciones'
  );
  assert.ok(
    !sitemapSource.includes('/verificador'),
    'sitemap.js no debe incluir el alias duplicado /verificador'
  );
});
