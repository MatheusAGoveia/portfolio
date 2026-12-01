/** Animações ligadas ao scroll (entradas de texto, manifesto, cartões empilhados…). */

const ENTER = 'top 86%';

function heroExit(gsap) {
  const scrub = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__layer--solid', { yPercent: 35, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hero__layer--outline', { yPercent: 70, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hero__portrait', { yPercent: 14, scale: 0.94, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hero__bar', { scaleY: 0.25, ease: 'none', scrollTrigger: scrub });
  gsap.to('.hero__footer, .hero__greeting, .hero__kicker', { autoAlpha: 0, y: -40, ease: 'none', scrollTrigger: { ...scrub, end: '40% top' } });
}

function manifesto(gsap) {
  const text = document.querySelector('.manifesto__text');
  if (!text) return;
  const scrub = { trigger: text, start: 'top 78%', end: 'bottom 55%', scrub: true };
  gsap.fromTo(text.querySelectorAll('.mw'), { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: scrub });
  gsap.fromTo(text.querySelectorAll('.mp'), { width: '0.3em' }, { width: '1.9em', ease: 'none', stagger: 0.3, scrollTrigger: scrub });
}

function deckEntrance(gsap) {
  gsap.from('.wheel', {
    yPercent: 45,
    autoAlpha: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.work', start: 'top 90%', end: 'top top', scrub: true },
  });
}

function fades(gsap) {
  gsap.utils.toArray('[data-reveal="fade"]').forEach((element) => {
    gsap.from(element, { y: 24, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: element, start: ENTER } });
  });
  gsap.utils.toArray('.index__item, [data-reveal="line"]').forEach((element) => {
    gsap.from(element, { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: element, start: 'top 92%' } });
  });
}

function splitHeadings(gsap, SplitText) {
  gsap.utils.toArray('[data-split]').forEach((element) => {
    SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.09,
          scrollTrigger: { trigger: element, start: 'top 82%' },
        }),
    });
  });
}

function stackedServices(gsap) {
  const cards = gsap.utils.toArray('.service');
  cards.slice(0, -1).forEach((card, i) => {
    gsap.to(card, {
      scale: 0.9,
      y: -20,
      ease: 'none',
      scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
    });
  });
}

function about(gsap) {
  gsap.fromTo('.about__ghost', { xPercent: 12 }, {
    xPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  gsap.from('.about__portrait', {
    clipPath: 'inset(100% 0% 0% 0%)',
    duration: 1.4,
    ease: 'expo.inOut',
    scrollTrigger: { trigger: '.about__visual', start: 'top 75%' },
  });
  gsap.utils.toArray('[data-count]').forEach((element) => {
    const counter = { value: 0 };
    gsap.to(counter, {
      value: Number(element.dataset.count) || 0,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 90%' },
      onUpdate: () => {
        element.textContent = String(Math.round(counter.value));
      },
    });
  });
}

function footer(gsap) {
  gsap.from('.fchar', {
    yPercent: 100,
    duration: 1.2,
    ease: 'expo.out',
    stagger: 0.04,
    scrollTrigger: { trigger: '.footer__giant', start: 'top 98%' },
  });
}

/** Cria todas as animações na ordem do documento (importante por causa da seção fixada). */
export function initReveals({ gsap, SplitText, reduced, beforeDeck, afterDeck }) {
  if (reduced) {
    beforeDeck?.();
    afterDeck?.();
    return;
  }
  heroExit(gsap);
  manifesto(gsap);
  beforeDeck?.();
  deckEntrance(gsap);
  afterDeck?.();
  fades(gsap);
  splitHeadings(gsap, SplitText);
  stackedServices(gsap);
  about(gsap);
  footer(gsap);
}
