/** Funções matemáticas puras (sem DOM). */

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const lerp = (from, to, t) => from + (to - from) * t;

export const mapRange = (value, inMin, inMax, outMin, outMax) =>
  inMin === inMax ? outMin : lerp(outMin, outMax, clamp((value - inMin) / (inMax - inMin)));

export const pad2 = (value) => String(value).padStart(2, '0');
