/** Escapa texto para uso seguro dentro de HTML gerado por template strings. */
const HTML_ENTITIES = Object.freeze({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' });

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);

const ALLOWED_SCHEMES = Object.freeze(['http:', 'https:', 'mailto:', 'tel:']);
const SCHEME_PATTERN = /^([a-z][a-z0-9+.-]*:)/i;

/**
 * Aceita apenas links http(s), mailto, tel ou caminhos relativos.
 * Retorna '' para qualquer outra coisa (ex.: javascript:, data:).
 */
export function safeUrl(url) {
  const value = String(url ?? '').trim();
  if (!value) return '';
  // Remove caracteres de controle/espaços que navegadores ignoram ao ler o esquema.
  const normalized = value.replace(/[\u0000- ]/g, '');
  const match = normalized.match(SCHEME_PATTERN);
  if (!match) return value;
  return ALLOWED_SCHEMES.includes(match[1].toLowerCase()) ? value : '';
}
