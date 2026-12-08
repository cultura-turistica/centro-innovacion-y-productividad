import { SITE_URL } from '../config/site.js';

export const PRODUCTION_ANALYTICS_HOST = new URL(SITE_URL).hostname;

/**
 * Returns true only when running on the production CIP hostname.
 * Prevents localhost, 127.0.0.1, and preview hosts from polluting GA4.
 */
export function isProductionAnalyticsHost(hostname) {
  return Boolean(hostname) && hostname === PRODUCTION_ANALYTICS_HOST;
}

/**
 * Sends a GA4 event only in a browser on the production hostname when gtag is ready.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (!isProductionAnalyticsHost(window.location.hostname)) return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, params);
}

/**
 * Maps a CIP route pathname to a structured GA4 conversion/engagement event, or null.
 */
export function classifyRouteEvent(pathname) {
  const cleanPath = (pathname || '').replace(/\/+$/, '') || '/';

  const moduloMatch = cleanPath.match(/^\/academia\/cursos\/([^/]+)\/(modulo-\d+)$/);
  if (moduloMatch) {
    return {
      name: 'cip_modulo_visto',
      params: {
        curso: moduloMatch[1],
        modulo: moduloMatch[2],
        page_path: cleanPath,
      },
    };
  }

  if (
    cleanPath === '/academia/cursos/calculadora-costeo/herramienta' ||
    cleanPath === '/academia/cursos/propuesta-valor/juego'
  ) {
    return {
      name: 'cip_herramienta_usada',
      params: {
        herramienta: cleanPath.split('/').slice(-2).join('/'),
        page_path: cleanPath,
      },
    };
  }

  const labMatch = cleanPath.match(/^\/laboratorios\/([^/]+)$/);
  if (labMatch) {
    return {
      name: 'cip_datalab_visto',
      params: {
        datalab: labMatch[1],
        page_path: cleanPath,
      },
    };
  }

  return null;
}
