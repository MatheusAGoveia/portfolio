/**
 * Cortina vermelha (transição entre seções), menu em tela cheia e navegação
 * pelos links [data-nav].
 */

export function createCurtain({ gsap, reduced }) {
  const curtain = document.querySelector('[data-curtain]');
  const label = curtain.querySelector('[data-curtain-label]');
  return {
    async cover(text = '') {
      label.textContent = text;
      if (reduced) {
        gsap.set(curtain, { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }
      const timeline = gsap.timeline();
      timeline
        .fromTo(curtain, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.inOut' })
        .fromTo(label, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, ease: 'expo.out' }, '-=0.3');
      await timeline;
    },
    async reveal() {
      if (!reduced) {
        await gsap
          .timeline()
          .to(label, { yPercent: -60, autoAlpha: 0, duration: 0.4, ease: 'expo.in' })
          .to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' }, '-=0.1');
      }
      gsap.set(curtain, { clipPath: 'inset(100% 0% 0% 0%)' });
    },
  };
}

export function createMenu({ gsap, scroll, reduced }) {
  const menu = document.querySelector('[data-menu]');
  const openButton = document.querySelector('[data-menu-open]');
  const closeButton = menu.querySelector('[data-menu-close]');
  const background = [document.querySelector('[data-main]'), document.querySelector('[data-header]')];
  const links = () => menu.querySelectorAll('.menu__links a');
  const setBackgroundInert = (value) => background.forEach((element) => element && (element.inert = value));
  let isOpen = false;

  async function open() {
    if (isOpen) return;
    isOpen = true;
    menu.hidden = false;
    openButton?.setAttribute('aria-expanded', 'true');
    setBackgroundInert(true); // o Tab fica preso dentro do menu
    scroll.stop();
    closeButton.focus();
    if (reduced) return;
    gsap.fromTo(menu, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' });
    gsap.fromTo(links(), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out', delay: 0.3 });
  }

  async function close({ restoreFocus = true } = {}) {
    if (!isOpen) return;
    if (!reduced) await gsap.to(menu, { clipPath: 'circle(0% at 100% 0%)', duration: 0.7, ease: 'expo.inOut' });
    menu.hidden = true;
    isOpen = false;
    openButton?.setAttribute('aria-expanded', 'false');
    setBackgroundInert(false);
    scroll.start();
    if (restoreFocus) openButton?.focus();
  }

  openButton?.addEventListener('click', open);
  closeButton.addEventListener('click', () => close());
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) close();
  });

  return {
    close,
    get isOpen() {
      return isOpen;
    },
  };
}

const CURTAIN_MIN_DISTANCE = 1.5; // em alturas de tela

/** Links [data-nav]: perto → scroll suave; longe → cortina vermelha com o nome da seção. */
export function initNavigation({ scroll, curtain, menu, labels, reduced }) {
  let navigating = false;
  document.addEventListener('click', async (event) => {
    const link = event.target.closest('[data-nav]');
    if (!link) return;
    const id = link.dataset.nav;
    const section = id === 'top' ? document.body : document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    if (navigating) return; // ignora cliques repetidos durante a cortina
    navigating = true;
    try {
      await navigate({ id, section, link });
    } finally {
      navigating = false;
    }
  });

  async function navigate({ id, section, link }) {
    if (menu.isOpen) await menu.close({ restoreFocus: false });
    const destination = id === 'top' ? 0 : section;
    const targetY = id === 'top' ? 0 : section.getBoundingClientRect().top + window.scrollY;
    const far = Math.abs(targetY - window.scrollY) > window.innerHeight * CURTAIN_MIN_DISTANCE;

    if (reduced || !far) {
      scroll.scrollTo(destination);
    } else {
      await curtain.cover(labels[id] ?? link.textContent.trim());
      scroll.scrollTo(destination, { immediate: true, force: true });
      await curtain.reveal();
    }
    if (id !== 'top') {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  }
}
