/** Pequenos utilitários de marcação HTML compartilhados pelos renderizadores. */
import { esc } from '../core/sanitize.js';
import { pad2 } from '../core/math.js';

const NBSP = ' ';

export const list = (value) => (Array.isArray(value) ? value : []);

/** Uma <span> por caractere (para animações letra a letra). */
export function charSpans(text, className = 'char') {
  return [...String(text ?? '')]
    .map((char, i) => {
      const isSpace = char === ' ';
      return `<span class="${className}${isSpace ? ` ${className}--space` : ''}" style="--i:${i}">${isSpace ? NBSP : esc(char)}</span>`;
    })
    .join('');
}

/** Texto que "rola" letra a letra no hover (cópia visual + texto acessível). */
export function roll(text) {
  const chars = [...String(text ?? '')]
    .map((char, i) => `<span class="roll__c" style="--i:${i}">${char === ' ' ? NBSP : esc(char)}</span>`)
    .join('');
  return `<span class="roll" aria-hidden="true">${chars}</span><span class="sr-only">${esc(text)}</span>`;
}

export function sectionLabel(number, text) {
  return `<p class="section-label mono" data-reveal="fade"><span>(${pad2(number)})</span> ${esc(text)}</p>`;
}
