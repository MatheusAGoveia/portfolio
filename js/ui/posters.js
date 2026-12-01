/**
 * Pôsteres gerados em SVG (300×400) — servem de capa enquanto o projeto não
 * tem imagem própria (campo `cover` no content.js). Seis composições editoriais.
 */
import { esc, safeUrl } from '../core/sanitize.js';
import { pad2 } from '../core/math.js';
import { POSTER_STYLES } from '../core/validate.js';

const DISPLAY = 'font-family:Archivo,Arial,sans-serif';
const MONO = 'font-family:JetBrains Mono,monospace';

export const posterStyleFor = (project, index) =>
  POSTER_STYLES.includes(project?.poster) ? project.poster : POSTER_STYLES[index % POSTER_STYLES.length];

// Fundo maior que o viewBox: no modo "meet" (capa larga) a cor preenche a área toda.
const rect = (fill) => `<rect x="-3000" y="-3000" width="6300" height="6400" fill="${fill}"/>`;

function orbit({ paper, ink, accent, n }) {
  const rings = [44, 72, 100, 128]
    .map((r, i) => `<circle cx="150" cy="210" r="${r}" fill="none" stroke="${paper}" stroke-opacity="${0.75 - i * 0.15}" stroke-width="1"/>`)
    .join('');
  return {
    bg: rect(ink),
    fg: paper,
    body: `${rings}
      <line x1="150" y1="60" x2="150" y2="360" stroke="${paper}" stroke-opacity=".18"/>
      <line x1="10" y1="210" x2="290" y2="210" stroke="${paper}" stroke-opacity=".18"/>
      <circle cx="150" cy="210" r="26" fill="${accent}"/>
      <circle cx="226.6" cy="145.7" r="6" fill="${paper}"/>
      <text x="18" y="74" style="${DISPLAY};font-weight:800;font-size:58px;font-stretch:80%" fill="${paper}">${n}</text>`,
  };
}

function eye({ paper, ink, accent }) {
  const petals = [[110, 210], [190, 210], [150, 170], [150, 250]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="58" fill="${ink}"/>`)
    .join('');
  return {
    bg: rect(accent),
    fg: ink,
    body: `${petals}
      <ellipse cx="150" cy="210" rx="58" ry="28" fill="${accent}"/>
      <circle cx="150" cy="210" r="17" fill="${ink}"/>
      <circle cx="156" cy="204" r="5" fill="${paper}"/>
      <path d="M144 62 L156 62 L150 72 Z M144 358 L156 358 L150 348 Z" fill="${ink}"/>`,
  };
}

function grid({ paper, ink, accent, title }) {
  const dots = [];
  for (let row = 0; row < 11; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const hot = col === Math.round(row * 0.7) || col === 7 - Math.round(row * 0.4);
      dots.push(
        `<circle cx="${96 + col * 26}" cy="${60 + row * 30}" r="${hot ? 5 : 2.2}" fill="${hot ? accent : ink}" fill-opacity="${hot ? 1 : 0.35}"/>`,
      );
    }
  }
  return {
    bg: rect(paper),
    fg: ink,
    body: `${dots.join('')}
      <text transform="translate(66 372) rotate(-90)" style="${DISPLAY};font-weight:900;font-size:64px;font-stretch:65%;text-transform:uppercase" fill="${ink}">${esc(title)}</text>`,
  };
}

function block({ paper, ink, accent, n }) {
  return {
    bg: rect(paper),
    fg: ink,
    body: `<rect x="150" y="36" width="116" height="252" fill="${accent}"/>
      <text x="14" y="318" style="${DISPLAY};font-weight:900;font-size:196px;font-stretch:70%" fill="none" stroke="${ink}" stroke-width="2">${n}</text>
      <circle cx="232" cy="330" r="14" fill="${ink}"/>
      <line x1="24" y1="350" x2="200" y2="350" stroke="${ink}" stroke-width="1"/>`,
  };
}

function stripes({ paper, ink, accent }) {
  const cuts = [0, 1, 2, 3, 4, 5]
    .map((i) => `<rect x="60" y="${196 + i * 13}" width="180" height="${2 + i * 1.6}" fill="${ink}"/>`)
    .join('');
  const horizon = [0, 1, 2, 3, 4, 5, 6]
    .map((i) => `<rect x="0" y="${290 + i * (6 + i * 2)}" width="300" height="${1 + i * 0.8}" fill="${paper}" fill-opacity="${0.25 + i * 0.1}"/>`)
    .join('');
  return {
    bg: rect(ink),
    fg: paper,
    body: `<circle cx="150" cy="200" r="86" fill="${accent}"/>${cuts}
      <rect x="0" y="282" width="300" height="118" fill="${ink}"/>${horizon}`,
  };
}

function type({ paper, ink, accent, title }) {
  const letter = esc(String(title || '?').trim().charAt(0).toUpperCase());
  return {
    bg: rect(accent),
    fg: ink,
    body: `<text x="150" y="388" text-anchor="middle" style="${DISPLAY};font-weight:900;font-size:430px;font-stretch:62%" fill="${ink}">${letter}</text>
      <text x="150" y="70" text-anchor="middle" style="${DISPLAY};font-weight:300;font-size:22px;letter-spacing:8px;text-transform:uppercase" fill="${paper}">${esc(title)}</text>`,
  };
}

const ART = Object.freeze({ orbit, eye, grid, block, stripes, type });

/**
 * SVG completo de um pôster.
 * fit 'slice' preenche e corta (cartas); 'meet' mostra a composição inteira (capas largas).
 */
export function posterSvg({ style, index, title, year, colors, fit = 'slice' }) {
  const n = pad2(index + 1);
  // As cores vão direto em atributos SVG: escapadas por segurança.
  const palette = { paper: esc(colors?.paper), ink: esc(colors?.ink), accent: esc(colors?.accent) };
  const art = (ART[style] ?? orbit)({ ...palette, n, title });
  const caption = `<text x="18" y="384" style="${MONO};font-size:10px;letter-spacing:1px" fill="${art.fg}">${n} / ${esc(title).toUpperCase()}</text>
    <text x="282" y="384" text-anchor="end" style="${MONO};font-size:10px" fill="${art.fg}">${esc(year)}</text>`;
  const aspect = fit === 'meet' ? 'xMidYMid meet' : 'xMidYMid slice';
  return `<svg class="poster" viewBox="0 0 300 400" preserveAspectRatio="${aspect}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${art.bg}${art.body}${caption}</svg>`;
}

/** Mídia do projeto: imagem própria (cover) ou pôster gerado. */
export function projectMedia(project, index, colors, { fit = 'slice' } = {}) {
  const cover = safeUrl(project?.cover);
  if (cover) {
    return `<img class="poster" src="${esc(cover)}" alt="" loading="lazy" decoding="async"/>`;
  }
  return posterSvg({
    style: posterStyleFor(project, index),
    index,
    title: project?.title ?? '',
    year: project?.year ?? '',
    colors,
    fit,
  });
}
