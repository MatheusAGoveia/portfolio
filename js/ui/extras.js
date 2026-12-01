/** Tema claro/escuro (com transição circular), relógio ao vivo e cópia do e-mail. */
import { formatClock } from '../core/clock.js';

const THEME_KEY = 'portfolio-theme';
const CLOCK_INTERVAL_MS = 15_000;
const TOAST_MS = 2200;

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Armazenamento bloqueado (modo privado etc.): o tema vale só nesta visita.
  }
}

export function initThemeToggle({ labels, reduced }) {
  const button = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  if (!button) return;
  const sync = () => button.setAttribute('aria-label', root.dataset.theme === 'dark' ? labels.light : labels.dark);
  sync();

  button.addEventListener('click', async (event) => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      saveTheme(next);
      sync();
    };
    if (reduced || !document.startViewTransition) {
      apply();
      return;
    }
    const x = event.clientX || window.innerWidth - 60;
    const y = event.clientY || 40;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    try {
      await transition.ready;
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 850, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    } catch (error) {
      console.warn('[portfolio] Transição de tema indisponível; tema aplicado sem animação.', error);
    }
  });
}

export function initClock({ timeZone }) {
  const targets = document.querySelectorAll('[data-clock]');
  if (!targets.length) return;
  const tick = () => {
    const text = formatClock(new Date(), timeZone);
    targets.forEach((element) => {
      element.textContent = text;
    });
  };
  tick();
  window.setInterval(tick, CLOCK_INTERVAL_MS);
}

export function initCopyEmail({ message }) {
  const toast = document.querySelector('[data-toast]');
  let timer = 0;
  const showToast = (text) => {
    toast.textContent = text;
    toast.classList.add('is-visible');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), TOAST_MS);
  };

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(message);
      } catch {
        // Sem permissão de área de transferência: abre o e-mail diretamente.
        window.location.href = `mailto:${value}`;
      }
    });
  });
}
