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
    updatedAt: '2026-12-28',
    revision: '20261228-2',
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
    updatedAt: '2026-12-28',
    revision: '20261228-2',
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
    updatedAt: '2026-12-28',
    revision: '20261228-2',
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
    paginas: 7,
    ano: '2026',
    fecha: '2026-12-26',
    fechaLegible: '26 de diciembre de 2026',
    entradaEnVigor: '26 de diciembre de 2026',
    actoAprobacion: 'Aprobación firmada por Gerencia General',
    updatedAt: '2026-12-28',
    revision: '20261228-2',
    estado: 'Vigente',
    dependencia: 'Comité Técnico de I+D+i',
    resumen:
      'Sistematización de aprendizajes, gobierno metodológico, control de campo y acciones preventivas 2027 del ciclo 2024–2026.',
    pdfUrl:
      '/assets/documentacion/2026/for-cip-010-lecciones-aprendidas-2024-2026.pdf',
  },
];

/**
 * Arreglo oficial de circulares internas estandarizadas y firmadas.
 * Se poblará conforme se aprueben bajo la Plantilla Maestra Institucional
 * (ver DOCUMENTACION_CIP_RULES.md).
 */
export const circularesCIP = [
  {
    id: 'ci-2026-003',
    consecutivo: 3,
    codigo: 'Circular Interna No. 003-2026',
    registro: 'CI-2026-003',
    titulo:
      'Identidad institucional, comunicación clara y alianzas académicas con la Universidad Nacional de Colombia',
    categoria: 'Alianzas y Cultura',
    ano: '2026',
    fecha: '2026-12-20',
    fechaLegible: '20 de diciembre de 2026',
    updatedAt: '2026-12-28',
    revision: '20261228-2',
    estampaTiempo: '2026-12-20T16:00:00-05:00',
    hashEmision: 'b96e6388b9e119496cefc888df787aef40f1eb5f711f048e92fe783d7c6aad36',
    estado: 'Vigente',
    pdfUrl:
      '/assets/documentacion/2026/circular-interna-003-2026-alianzas-unal-cultura.pdf',
  },
  {
    id: 'ci-2026-002',
    consecutivo: 2,
    codigo: 'Circular Interna No. 002-2026',
    registro: 'CI-2026-002',
    titulo:
      'Convocatoria a jornada de socialización del Plan Estratégico 2026–2029 y encuesta diagnóstica',
    categoria: 'Cultura Organizacional',
    ano: '2026',
    fecha: '2026-12-19',
    fechaLegible: '19 de diciembre de 2026',
    updatedAt: '2026-12-28',
    revision: '20261228-2',
    estampaTiempo: '2026-12-19T17:30:00-05:00',
    hashEmision: '9e4c6f6a91436d2a0e5a173a2006ce394c131ec27441ebc9ccadf47220981f12',
    estado: 'Vigente',
    pdfUrl:
      '/assets/documentacion/2026/circular-interna-002-2026-jornada-socializacion.pdf',
  },
  {
    id: 'ci-2026-001',
    consecutivo: 1,
    codigo: 'Circular Interna No. 001-2026',
    registro: 'CI-2026-001',
    titulo:
      'Lineamientos de cultura organizacional, apropiación social y reglas de emisión electrónica de circulares',
    categoria: 'Gobernanza y Cultura',
    ano: '2026',
    fecha: '2026-12-19',
    fechaLegible: '19 de diciembre de 2026',
    updatedAt: '2026-12-28',
    revision: '20261228-2',
    estampaTiempo: '2026-12-19T17:00:00-05:00',
    hashEmision: 'cce6c80192db3d289aa5d97666be7e6c6e29a015f448abb4a12386e9d0f42461',
    estado: 'Vigente',
    pdfUrl:
      '/assets/documentacion/2026/circular-interna-001-2026-cultura-y-emision-electronica.pdf',
  },
];
