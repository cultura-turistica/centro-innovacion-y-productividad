/**
 * Sanitizador determinista de HTML por lista blanca (SSR-safe y sin desajustes de hidratación).
 * Basado en modern-web-guidance: sanitize-untrusted-html.
 * Permite únicamente etiquetas de formato seguras y bloquea scripts, iframes,
 * manejadores de eventos (on*) y esquemas peligrosos (javascript:, data:, vbscript:).
 */

const ALLOWED_TAGS = new Set([
  'a', 'b', 'br', 'code', 'div', 'em', 'i', 'li', 'mark',
  'ol', 'p', 'small', 'span', 'strong', 'sub', 'sup', 'u', 'ul'
]);

const VOID_TAGS = new Set(['br']);

const DANGEROUS_BLOCKS_RE =
  /<\s*(script|style|iframe|object|embed|svg|math|form|textarea|template|noscript)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;

const DANGEROUS_STANDALONE_RE =
  /<\s*\/?\s*(script|style|iframe|object|embed|svg|math|form|input|button|select|textarea|template|noscript|meta|link|base)\b[^>]*>/gi;

const HTML_COMMENT_RE = /<!--[\s\S]*?-->/g;

function sanitizeHref(rawValue) {
  const value = String(rawValue || '').trim();
  const normalized = value.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
  if (
    normalized.startsWith('https://') ||
    normalized.startsWith('http://') ||
    normalized.startsWith('mailto:') ||
    normalized.startsWith('/') ||
    normalized.startsWith('#')
  ) {
    return value.replace(/"/g, '&quot;');
  }
  return null;
}

function sanitizeAttributes(tagName, rawAttrs) {
  if (!rawAttrs || !rawAttrs.trim()) return '';

  const safeAttrs = [];
  let hasTargetBlank = false;
  let hasRel = false;

  const attrRe = /([a-zA-Z0-9:-]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;

  while ((match = attrRe.exec(rawAttrs)) !== null) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? '';

    // Bloquear cualquier evento inline (onclick, onerror, onload, etc.) y estilos inline
    if (name.startsWith('on') || name === 'style' || name === 'srcdoc') {
      continue;
    }

    if (name === 'class') {
      const cleanClass = value.replace(/[^a-zA-Z0-9_\-:\/\[\].%#\s]/g, '').trim();
      if (cleanClass) safeAttrs.push(`class="${cleanClass}"`);
      continue;
    }

    if (tagName === 'a') {
      if (name === 'href') {
        const cleanHref = sanitizeHref(value);
        if (cleanHref) safeAttrs.push(`href="${cleanHref}"`);
      } else if (name === 'target' && value === '_blank') {
        hasTargetBlank = true;
        safeAttrs.push('target="_blank"');
      } else if (name === 'rel') {
        hasRel = true;
        const cleanRel = value.replace(/[^a-zA-Z0-9\s-]/g, '').trim();
        if (cleanRel) safeAttrs.push(`rel="${cleanRel}"`);
      }
    }
  }

  if (tagName === 'a' && hasTargetBlank && !hasRel) {
    safeAttrs.push('rel="noopener noreferrer"');
  }

  return safeAttrs.length > 0 ? ` ${safeAttrs.join(' ')}` : '';
}

/**
 * Sanitiza una cadena HTML para uso seguro con dangerouslySetInnerHTML.
 * @param {string} html
 * @returns {string}
 */
export function sanitizeHTML(html) {
  if (html === null || html === undefined) return '';
  const input = String(html);
  if (!input.includes('<')) return input;

  const stripped = input
    .replace(HTML_COMMENT_RE, '')
    .replace(DANGEROUS_BLOCKS_RE, '')
    .replace(DANGEROUS_STANDALONE_RE, '');

  return stripped.replace(
    /<\s*(\/?)\s*([a-zA-Z0-9]+)([^>]*)>/g,
    (fullMatch, closingSlash, rawTagName, rawAttrs) => {
      const tagName = rawTagName.toLowerCase();
      if (!ALLOWED_TAGS.has(tagName)) {
        return '';
      }
      if (closingSlash) {
        return VOID_TAGS.has(tagName) ? '' : `</${tagName}>`;
      }
      if (VOID_TAGS.has(tagName)) {
        return `<${tagName} />`;
      }
      const attrs = sanitizeAttributes(tagName, rawAttrs);
      return `<${tagName}${attrs}>`;
    }
  );
}

