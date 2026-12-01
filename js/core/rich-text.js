/**
 * Mini-marcação usada nos textos do content.js:
 *   *texto*     → itálico serifado
 *   [poster:2]  → miniatura do projeto de índice 2
 */
import { esc } from './sanitize.js';

const TOKEN = /(\*[^*]+\*|\[poster:\d+\])/g;
const POSTER = /^\[poster:(\d+)\]$/;

const isItalic = (part) => part.length > 2 && part.startsWith('*') && part.endsWith('*');

/** Quebra o texto em palavras (com flag de itálico) e marcadores de pôster. */
export function parseRichText(source) {
  const tokens = [];
  String(source ?? '')
    .split(TOKEN)
    .filter(Boolean)
    .forEach((part) => {
      const poster = part.match(POSTER);
      if (poster) {
        tokens.push({ type: 'poster', index: Number(poster[1]) });
        return;
      }
      const italic = isItalic(part);
      const text = italic ? part.slice(1, -1) : part;
      text
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => tokens.push({ type: 'word', text: word, italic }));
    });
  return tokens;
}

/** Converte a marcação em HTML seguro de uma linha (itálicos viram <em>, pôsteres são ignorados). */
export function inlineHtml(source) {
  return String(source ?? '')
    .split(TOKEN)
    .filter(Boolean)
    .map((part) => {
      if (POSTER.test(part)) return '';
      return isItalic(part) ? `<em>${esc(part.slice(1, -1))}</em>` : esc(part);
    })
    .join('')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Remove a marcação (para aria-label, title etc.). */
export const plainText = (source) =>
  String(source ?? '')
    .replace(TOKEN, (part) => (POSTER.test(part) ? '' : part.slice(1, -1)))
    .replace(/\s{2,}/g, ' ')
    .trim();
