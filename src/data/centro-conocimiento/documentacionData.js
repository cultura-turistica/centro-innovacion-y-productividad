/**
 * Archivo de datos puro para Documentación Interna del Centro de Innovación
 * y Productividad Cultura T.
 *
 * Sin imports de React ni lucide-react para compatibilidad con sitemap.js,
 * Server Components y pruebas automatizadas en Node.js.
 *
 * Reglas y convención de nombres: ver DOCUMENTACION_CIP_RULES.md
 * Estructura física: /public/assets/documentacion/<año>/<archivo>.pdf
 */

export const DOCUMENTACION_METADATA = {
  entidad: 'Cultura T S.A.S.',
  nit: '901.144.063-0',
  unidad: 'Centro de Innovación y Productividad — CIP Cultura T',
  rutaOficial: '/centro-conocimiento/documentacion',
  urlOficial: 'https://cip.cultura-t.com/centro-conocimiento/documentacion',
  carpetaAssets: '/assets/documentacion/',
};

export const documentosCIP = [
  {
    id: 'man-op-001-v2',
    codigo: 'MAN-OP-001',
    titulo: 'Manual de Procesos y Procedimientos',
    categoria: 'Gobierno y Procesos',
    version: 'v2.0',
    vigencia: '2026–2029',
    paginas: 22,
    ano: '2026',
    fecha: '2026-12-26',
    fechaLegible: '26 de diciembre de 2026',
    entradaEnVigor: '1 de enero de 2027',
    actoAprobacion: 'Acta de Dirección General No. 011-2026',
    updatedAt: '2026-12-26',
    estado: 'Vigente',
    dependencia: 'Dirección de Operaciones e Innovación y CIP Cultura T',
    resumen:
      'Establece la estructura de procesos, roles, flujogramas operativos, riesgos y control maestro de registros de Cultura T S.A.S. y del CIP Cultura T.',
    pdfUrl:
      '/assets/documentacion/2026/manual-procesos-procedimientos-man-op-001-v2.pdf',
  },
  {
    id: 'for-gov-003-man-op-001',
    codigo: 'FOR-GOV-003',
    titulo: 'Control de Cambios e Historial de Versiones (MAN-OP-001)',
    categoria: 'Control Documental',
    version: 'v2.0',
    vigencia: 'Permanente',
    paginas: 1,
    ano: '2026',
    fecha: '2026-12-26',
    fechaLegible: '26 de diciembre de 2026',
    entradaEnVigor: '1 de enero de 2027',
    actoAprobacion: 'Acta de Dirección General No. 011-2026',
    updatedAt: '2026-12-26',
    estado: 'Vigente',
    dependencia: 'Dirección General',
    resumen:
      'Archivo independiente que conserva la trazabilidad de emisiones, reformas y aprobaciones del manual operativo.',
    pdfUrl:
      '/assets/documentacion/2026/for-gov-003-historial-versiones-man-op-001.pdf',
  },
  {
    id: 'for-cip-008-vigilancia-2026',
    codigo: 'FOR-CIP-008',
    titulo: 'Informe de Vigilancia Tecnológica e Inteligencia Competitiva 2026',
    categoria: 'Vigilancia y Datos',
    version: 'Edición 2026',
    vigencia: 'Anual',
    paginas: 8,
    ano: '2026',
    fecha: '2026-12-26',
    fechaLegible: '26 de diciembre de 2026',
    entradaEnVigor: '26 de diciembre de 2026',
    actoAprobacion: 'Aprobación firmada por Gerencia General',
    updatedAt: '2026-12-26',
    estado: 'Vigente',
    dependencia: 'Laboratorio de Datos y Tecnología',
    resumen:
      'Monitoreo de datos abiertos, hallazgos de DataLab, acciones de incidencia en política pública y agenda 2027 alineada al PE 2026–2029.',
    pdfUrl:
      '/assets/documentacion/2026/for-cip-008-vigilancia-tecnologica-2026.pdf',
  },
  {
    id: 'for-cip-010-lecciones-2024-2026',
    codigo: 'FOR-CIP-010',
    titulo: 'Registro Consolidado de Lecciones Aprendidas (2024–2026)',
    categoria: 'Mejora Continua',
    version: '2024–2026',
    vigencia: 'Trienal',
    paginas: 6,
    ano: '2026',
    fecha: '2026-12-26',
    fechaLegible: '26 de diciembre de 2026',
    entradaEnVigor: '26 de diciembre de 2026',
    actoAprobacion: 'Aprobación firmada por Gerencia General',
    updatedAt: '2026-12-26',
    estado: 'Vigente',
    dependencia: 'Comité Técnico de I+D+i',
    resumen:
      'Sistematización de aprendizajes, dificultades operativas y acciones preventivas 2027 del ciclo 2024–2026.',
    pdfUrl:
      '/assets/documentacion/2026/for-cip-010-lecciones-aprendidas-2024-2026.pdf',
  },
];

/**
 * Arreglo oficial de circulares internas estandarizadas y firmadas.
 * Se poblará conforme se aprueben bajo la Plantilla Maestra Institucional
 * (ver DOCUMENTACION_CIP_RULES.md).
 */
export const circularesCIP = [];
