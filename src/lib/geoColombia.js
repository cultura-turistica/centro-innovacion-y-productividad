import * as topojson from 'topojson-client';

export const COLOMBIA_GEO_URL = '/data/geo/co-all.topo.json';

/**
 * Diccionario único de centroides departamentales de Colombia (WGS84)
 * para zoom inteligente en visualizaciones geoespaciales.
 */
export const DEPARTAMENTO_CENTROIDS = {
  'ANTIOQUIA': [-75.404, 6.741],
  'ATLÁNTICO': [-75.018, 10.94],
  'BOGOTÁ D.C.': [-74.159, 4.396],
  'BOLÍVAR': [-74.163, 7.951],
  'BOYACÁ': [-72.777, 5.671],
  'CALDAS': [-75.412, 5.325],
  'CAQUETÁ': [-74.058, 0.879],
  'CASANARE': [-71.816, 5.309],
  'CAUCA': [-76.974, 2.707],
  'CESAR': [-73.503, 10.038],
  'CHOCÓ': [-76.797, 5.497],
  'CÓRDOBA': [-75.741, 8.509],
  'CUNDINAMARCA': [-74.411, 5.084],
  'GUANÍA': [-69.163, 2.642],
  'GUAVIARE': [-72.204, 1.92],
  'HUILA': [-75.779, 2.254],
  'LA GUAJIRA': [-72.511, 11.434],
  'MAGDALENA': [-74.185, 10.517],
  'META': [-72.519, 3.505],
  'NARIÑO': [-78.0, 1.723],
  'NORTE DE SANTANDER': [-72.84, 8.136],
  'PUTUMAYO': [-76.227, 0.715],
  'QUINDÍO': [-75.715, 4.467],
  'RISARALDA': [-75.955, 5.016],
  'ARCHIPIÉLAGO DE SAN ANDRÉS PROVIDENCIA Y SANTA CATALINA': [-81.707, 12.55],
  'SANTANDER': [-73.336, 6.698],
  'SUCRE': [-74.924, 8.69],
  'TOLIMA': [-75.22, 4.175],
  'VALLE DEL CAUCA': [-76.587, 3.736],
  'VAUPÉS': [-70.701, 0.832],
  'VICHADA': [-69.467, 4.695],
  'AMAZONAS': [-71.417, -1.224],
  'ARAUCA': [-70.797, 6.652],
};

const cleanDepartamentoKey = (value) =>
  (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

export function normalizeDepartamentoName(rawName, featureId) {
  const baseName = rawName || (featureId === 'CO.3653' ? 'Isla Malpelo' : '');
  const key = cleanDepartamentoKey(baseName);

  if (key.includes('BOGOTA')) return 'BOGOTÁ D.C.';
  if (key.includes('ANDRES')) return 'ARCHIPIÉLAGO DE SAN ANDRÉS PROVIDENCIA Y SANTA CATALINA';
  if (key.includes('GUAINIA')) return 'GUANÍA';

  const matched = Object.keys(DEPARTAMENTO_CENTROIDS).find(
    (depto) => cleanDepartamentoKey(depto) === key
  );

  return matched || baseName || 'Isla Malpelo';
}

/**
 * Descarga /data/geo/co-all.topo.json y lo convierte en GeoJSON.
 * Si normalizeNames es true, alinea feature.properties.name con DEPARTAMENTO_CENTROIDS.
 */
export async function loadColombiaGeoJson({ normalizeNames = false } = {}) {
  const res = await fetch(COLOMBIA_GEO_URL);
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${COLOMBIA_GEO_URL} (HTTP ${res.status})`);
  }

  const topoData = await res.json();
  const objectKey = Object.keys(topoData.objects)[0];
  const geoJsonData = topojson.feature(topoData, topoData.objects[objectKey]);

  if (normalizeNames && geoJsonData.features) {
    geoJsonData.features.forEach((feature) => {
      feature.properties.name = normalizeDepartamentoName(
        feature.properties?.name,
        feature.id
      );
    });
  }

  return geoJsonData;
}

/**
 * Carga el TopoJSON departamental de Colombia y lo registra en la instancia de ECharts.
 */
export async function loadAndRegisterColombiaMap(
  echartsInstance,
  { mapName = 'colombia', normalizeNames = false } = {}
) {
  const geoJsonData = await loadColombiaGeoJson({ normalizeNames });
  echartsInstance.registerMap(mapName, geoJsonData);
  return geoJsonData;
}

