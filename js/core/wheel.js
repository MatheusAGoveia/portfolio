/**
 * Matemática do baralho em roda (cartas dispostas num arco).
 * "position" é contínua: 0 = primeira carta no topo, N-1 = última.
 */
import { clamp } from './math.js';

/** Ângulo (graus) entre cartas vizinhas. */
export const DECK_STEP_DEG = 11;

export const cardAngle = (index, position, step = DECK_STEP_DEG) => (index - position) * step;

export const positionFromProgress = (progress, count) => clamp(progress) * Math.max(0, count - 1);

export const activeIndex = (position, count) => (count <= 0 ? 0 : clamp(Math.round(position), 0, count - 1));

export const progressFromIndex = (index, count) => (count <= 1 ? 0 : clamp(index / (count - 1)));

/** Progresso "encaixado" na carta mais próxima. */
export const snapProgress = (progress, count) =>
  progressFromIndex(activeIndex(positionFromProgress(progress, count), count), count);

/** 1 para a carta ativa, caindo até 0 a uma carta de distância. */
export const cardFocus = (index, position) => Math.max(0, 1 - Math.abs(index - position));
