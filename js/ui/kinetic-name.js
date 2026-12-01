/**
 * Nome gigante do hero: cada letra fica mais estreita e mais pesada conforme o
 * cursor se aproxima (eixos 'wdth' e 'wght' da fonte variável). Sem mouse, uma
 * onda suave percorre as letras.
 */
import { clamp, lerp } from '../core/math.js';

const BASE = Object.freeze({ wdth: 112, wght: 800 });
const NEAR = Object.freeze({ wdth: 64, wght: 900 });
const RADIUS_FACTOR = 0.22; // raio de influência em relação à largura da tela
const FOLLOW = 0.14;

export function initKineticName({ gsap, reduced }) {
  const hero = document.querySelector('.hero');
  const solid = [...document.querySelectorAll('.hero__layer--solid .hchar')];
  const outline = [...document.querySelectorAll('.hero__layer--outline .hchar')];
  if (!hero || reduced || !solid.length) return;

  const letters = solid.map((element, i) => ({
    elements: [element, outline[i]].filter(Boolean),
    cx: 0,
    cy: 0,
    amount: 0,
  }));
  const pointer = { x: 0, y: 0, active: false };
  let radius = 300;
  let visible = true;

  const measure = () => {
    radius = window.innerWidth * RADIUS_FACTOR;
    letters.forEach((letter) => {
      const rect = letter.elements[0].getBoundingClientRect();
      letter.cx = rect.left + rect.width / 2;
      letter.cy = rect.top + rect.height / 2 + window.scrollY;
    });
  };

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY + window.scrollY;
    pointer.active = true;
  });
  hero.addEventListener('pointerleave', () => {
    pointer.active = false;
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(hero);
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);
  measure();

  gsap.ticker.add((time) => {
    if (!visible) return;
    letters.forEach((letter, i) => {
      const goal = pointer.active
        ? clamp(1 - Math.hypot(pointer.x - letter.cx, pointer.y - letter.cy) / radius)
        : (Math.sin(time * 1.4 - i * 0.55) * 0.5 + 0.5) * 0.45;
      letter.amount += (goal - letter.amount) * FOLLOW;
      const eased = letter.amount * letter.amount * (3 - 2 * letter.amount);
      const wdth = lerp(BASE.wdth, NEAR.wdth, eased).toFixed(1);
      const wght = lerp(BASE.wght, NEAR.wght, eased).toFixed(0);
      letter.elements.forEach((element) => {
        element.style.setProperty('--wdth', wdth);
        element.style.setProperty('--wght', wght);
      });
    });
  });

  return { measure };
}
