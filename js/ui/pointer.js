/** Cursor personalizado (com rótulos) e elementos "magnéticos". Só em mouse. */

export function initCursor({ gsap, enabled }) {
  const cursor = document.querySelector('[data-cursor-el]');
  const label = cursor?.querySelector('[data-cursor-label]');
  if (!cursor) return;
  if (!enabled) {
    cursor.remove();
    return;
  }

  document.documentElement.classList.add('has-custom-cursor');
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  let currentText = null;

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      cursor.classList.add('is-active');
      xTo(event.clientX);
      yTo(event.clientY);
      const text = event.target.closest?.('[data-cursor]')?.dataset.cursor ?? '';
      if (text === currentText) return;
      currentText = text;
      label.textContent = text;
      cursor.classList.toggle('is-label', Boolean(text));
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
}

const DEFAULT_PULL = 0.3;

export function initMagnetic({ gsap, enabled, root = document }) {
  if (!enabled) return;
  root.querySelectorAll('[data-magnetic]').forEach((element) => {
    const pull = Number(element.dataset.magnetic) || DEFAULT_PULL;
    const xTo = gsap.quickTo(element, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(element, 'y', { duration: 0.6, ease: 'power3' });
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      xTo((event.clientX - (rect.left + rect.width / 2)) * pull);
      yTo((event.clientY - (rect.top + rect.height / 2)) * pull);
    });
    element.addEventListener('pointerleave', () => {
      gsap.to(element, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
    });
  });
}
