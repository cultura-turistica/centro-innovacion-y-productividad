import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DOCUMENTACION_METADATA,
  documentosCIP,
  circularesCIP,
} from '../src/data/centro-conocimiento/documentacionData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

test('Documentación CIP - Los 4 documentos oficiales publicados y PDFs físicos válidos', () => {
  assert.equal(DOCUMENTACION_METADATA.rutaOficial, '/centro-conocimiento/documentacion');
  assert.ok(Array.isArray(documentosCIP) && documentosCIP.length >= 4);
  assert.ok(Array.isArray(circularesCIP), 'circularesCIP debe exportarse como arreglo');

  const ids = new Set();
  for (const doc of documentosCIP) {
    assert.ok(doc.id && !ids.has(doc.id), `id duplicado o inválido: ${doc.id}`);
    ids.add(doc.id);
    assert.ok(doc.codigo && doc.titulo && doc.resumen, `Campos faltantes en ${doc.id}`);
    assert.match(doc.updatedAt || '', /^\d{4}-\d{2}-\d{2}$/, `updatedAt inválido en ${doc.id}`);
    assert.match(doc.fecha || '', /^\d{4}-\d{2}-\d{2}$/, `fecha inválida en ${doc.id}`);

    if (doc.pdfUrl) {
      assert.ok(
        doc.pdfUrl.startsWith('/assets/documentacion/') && doc.pdfUrl.endsWith('.pdf'),
        `pdfUrl debe residir en /assets/documentacion/*.pdf: ${doc.pdfUrl}`
      );
      const fileName = path.basename(doc.pdfUrl);
      assert.match(
        fileName,
        /^[a-z0-9-]+\.pdf$/,
        `El archivo debe cumplir kebab-case ASCII (DOCUMENTACION_CIP_RULES.md): ${fileName}`
      );
      const diskPath = path.join(repoRoot, 'public', doc.pdfUrl.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `No existe PDF físico: ${diskPath}`);
      assert.ok(fs.statSync(diskPath).size > 5_000, `PDF vacío o corrupto: ${diskPath}`);
    }
  }

  for (const codigo of ['MAN-OP-001', 'FOR-GOV-003', 'FOR-CIP-008', 'FOR-CIP-010']) {
    const doc = documentosCIP.find((d) => d.codigo === codigo);
    assert.ok(doc && doc.pdfUrl && doc.estado === 'Vigente', `${codigo} debe estar vigente con PDF físico`);
  }
});

test('Documentación CIP - Circulares estandarizadas cumplen formato de archivo', () => {
  assert.ok(circularesCIP.length >= 3, 'Deben estar publicadas al menos las 3 circulares de 2026');
  const registros = new Set();
  for (const item of circularesCIP) {
    assert.ok(item.id && item.codigo && item.titulo && item.pdfUrl, 'Campos mínimos de circular');
    if (item.registro) registros.add(item.registro);
    const fileName = path.basename(item.pdfUrl);
    assert.match(
      fileName,
      /^circular-interna-\d{3}-\d{4}-[a-z0-9-]+\.pdf$/,
      `Nombre de circular inválido: ${fileName}`
    );
    const diskPath = path.join(repoRoot, 'public', item.pdfUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `No existe PDF de circular: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 5_000, `PDF vacío o corrupto: ${diskPath}`);
  }
  for (const esperado of ['CI-2026-001', 'CI-2026-002', 'CI-2026-003']) {
    assert.ok(registros.has(esperado), `Falta la circular ${esperado} en circularesCIP`);
  }
});

test('Documentación CIP - Reglas permanentes, gitignore y ausencia de estilos inline', () => {
  const rulesPath = path.join(repoRoot, 'DOCUMENTACION_CIP_RULES.md');
  assert.ok(fs.existsSync(rulesPath), 'Debe existir DOCUMENTACION_CIP_RULES.md en la raíz del repo');

  const gitignore = fs.readFileSync(path.join(repoRoot, '.gitignore'), 'utf8');
  assert.ok(
    gitignore.includes('!public/assets/documentacion/**/*.pdf'),
    '.gitignore debe permitir rastrear !public/assets/documentacion/**/*.pdf'
  );

  const files = [
    'src/components/centro-conocimiento/CentroConocimientoTabs.jsx',
    'src/app/(institucional)/centro-conocimiento/CentroConocimientoClient.jsx',
    'src/app/(institucional)/centro-conocimiento/documentacion/DocumentacionClient.jsx',
  ];

  for (const rel of files) {
    const content = fs.readFileSync(path.join(repoRoot, rel), 'utf8');
    assert.ok(!content.includes('style={{'), `${rel} no debe usar estilos inline style={{...}}`);
  }
});
