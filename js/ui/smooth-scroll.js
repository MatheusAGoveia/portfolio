/**
 * Scroll suave (Lenis) sincronizado com o GSAP ScrollTrigger.
 * Com "reduzir movimento" ativo, usa o scroll nativo com a mesma API.
 */
const NAV_DURATION = 1.3;
const easeInOutExpo = (t) => {
  if (t === 0 || t === 1) return t;
  return t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2;
};

function nativeScroll() {
  const root = document.documentElement;
  return {
    lenis: null,
    // Só é usado com "reduzir movimento": sempre salta, sem animar.
    scrollTo(target) {
      const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'auto' });
    },
    stop() {
      root.style.overflow = 'hidden';
    },
    start() {
      root.style.overflow = '';
    },
    velocity: () => 0,
    onScroll(callback) {
      window.addEventListener('scroll', callback, { passive: true });
    },
  };
}

export function createSmoothScroll({ gsap, ScrollTrigger, Lenis, reduced }) {
  if (reduced || !Lenis) return nativeScroll();

  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    scrollTo(target, options = {}) {
      lenis.scrollTo(target, { duration: NAV_DURATION, easing: easeInOutExpo, ...options });
    },
    stop() {
      lenis.stop();
    },
    start() {
      lenis.start();
    },
    velocity: () => lenis.velocity,
    onScroll(callback) {
      lenis.on('scroll', callback);
    },
  };
}
