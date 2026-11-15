import test from 'node:test';
import assert from 'node:assert/strict';
import { AUDITORIA_SECOP_DATA } from '../src/data/laboratorios/auditoriaSecopData.js';

test('DataLab - Integridad de la estructura del Laboratorio Auditoría SECOP II', () => {
  assert.ok(AUDITORIA_SECOP_DATA, 'AUDITORIA_SECOP_DATA debe estar definido');
  assert.equal(typeof AUDITORIA_SECOP_DATA.header.title, 'string', 'Debe tener título principal');
  assert.equal(AUDITORIA_SECOP_DATA.actos.length, 6, 'Debe contener exactamente los 6 actos del guion');

  const requiredActs = ['acto-1', 'acto-2', 'acto-3', 'acto-4', 'acto-5', 'acto-6'];
  AUDITORIA_SECOP_DATA.actos.forEach((acto, idx) => {
    assert.equal(acto.id, requiredActs[idx], `El acto ${idx + 1} debe tener ID ${requiredActs[idx]}`);
    assert.ok(acto.titulo && acto.titulo.length > 5, `El acto ${acto.id} debe tener un título representativo`);
    assert.ok(Array.isArray(acto.narrativa) && acto.narrativa.length >= 1, `El acto ${acto.id} debe tener párrafos narrativos`);
    assert.ok(Array.isArray(acto.kpis) && acto.kpis.length >= 3, `El acto ${acto.id} debe tener al menos 3 KPIs`);
    if (acto.id !== 'acto-1') {
      assert.ok(acto.fichaTecnica, `El acto ${acto.id} debe contar con ficha técnica`);
    }
  });
});

