/**
 * Utilidades de seguridad criptográfica nativa (Web Crypto API).
 * Cero dependencias externas (sin crypto-js) y cero llaves secretas en cliente.
 */

const SEAL_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Sin O, 0, I, 1 para evitar confusión visual

/**
 * Genera un Sello de Verificación corto, único y criptográficamente aleatorio.
 * Formato: CIP-[DDMM]-[3 Primeros Dígitos Cédula]-[4 Caracteres CSPRNG]
 * Ejemplo: CIP-2806-102-X9K2
 * @param {Object} data - Ej: { nombre: "Juan", curso: 1, identificacion: "1026..." }
 * @returns {string} Sello corto
 */
export const generateCertificateSeal = (data = {}) => {
  const dateObj = new Date();
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');

  const cedulaPrefix = data.identificacion
    ? String(data.identificacion).replace(/\D/g, '').substring(0, 3)
    : '000';
  const paddedCedula = cedulaPrefix.padEnd(3, '0');

  const randomValues = new Uint32Array(4);
  globalThis.crypto.getRandomValues(randomValues);

  let randomPart = '';
  for (let i = 0; i < 4; i++) {
    randomPart += SEAL_CHARS.charAt(randomValues[i] % SEAL_CHARS.length);
  }

  return `CIP-${day}${month}-${paddedCedula}-${randomPart}`;
};

/**
 * Genera un Hash SHA-256 (unidireccional) usando Web Crypto API nativa
 * para comparar respuestas sin exponer la respuesta correcta en texto plano.
 * @param {string} text - El texto a hashear (ej. respuesta del estudiante)
 * @returns {Promise<string>} El hash en formato Hex (64 caracteres)
 */
export const hashAnswer = async (text) => {
  const cleanText = String(text ?? '').trim().toLowerCase();
  const encoded = new TextEncoder().encode(cleanText);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
};
