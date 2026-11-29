/**
 * Fuente Única de Verdad (SSOT) para URLs institucionales,
 * Google Analytics 4 y Endpoints de Cloud Functions.
 */

export const SITE_URL = 'https://cip.cultura-t.com';

export const GA_ID = 'G-P3HFB9C23G';
export const GA_IDS = [GA_ID];

export const CERT_FUNCTION_URL =
  process.env.NEXT_PUBLIC_CERTIFICATE_FUNCTION_URL ||
  'https://generarcertificado-2qzva7tuba-uc.a.run.app';
