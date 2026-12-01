/**
 * Ponto de entrada. O HTML é montado a partir do content.js sem depender de
 * bibliotecas externas; GSAP e Lenis são carregados à parte — se a CDN falhar,
 * o site aparece completo, só que sem animações.
 */
import { CONTENT } from './content.js';
import { validateContent } from './core/validate.js';
import { renderPage } from './ui/render.js';
import { initClock, initCopyEmail, initThemeToggle } from './ui/extras.js';

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function reportContentIssues() {
  const issues = validateContent(CONTENT);
  if (issues.length) console.warn(`[content.js] Verifique o conteúdo:\n- ${issues.join('\n- ')}`);
}

const LIBRARY_TIMEOUT_MS = 9000;

const timeout = (ms) =>
  new Promise((_, reject) => {
    window.setTimeout(() => reject(new Error(`CDN não respondeu em ${ms / 1000}s`)), ms);
  });

async function loadLibraries() {
  const imports = Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger.js'),
    import('gsap/SplitText.js'),
    import('lenis'),
  ]);
  // CDN lenta não pode deixar o loader cobrindo o site para sempre.
  const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.race([imports, timeout(LIBRARY_TIMEOUT_MS)]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  return { gsap, ScrollTrigger, SplitText, Lenis };
}

/** Desfaz o que as animações já tinham aplicado antes de uma falha. */
function undoMotion(libs, scroll) {
  try {
    scroll?.lenis?.destroy();
    libs.ScrollTrigger.killAll();
    libs.gsap.globalTimeline.clear();
    libs.gsap.set('[style]', { clearProps: 'transform,opacity,visibility,clipPath' });
  } catch (cleanupError) {
    console.error('[portfolio] Falha ao limpar as animações.', cleanupError);
  }
  root.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
  root.style.overflow = '';
}

function sectionLabels() {
  return {
    work: CONTENT.projects?.label,
    index: CONTENT.archive?.label,
    about: CONTENT.about?.label,
    contact: CONTENT.contact?.label,
    manifesto: CONTENT.manifesto?.label,
    services: CONTENT.services?.label,
  };
}

/** Sem bibliotecas: mostra o site estático e funcional. */
function fallbackToStatic(error) {
  console.error('[portfolio] Animações indisponíveis — exibindo a versão estática.', error);
  root.classList.add('no-motion');
  document.querySelector('[data-loader]')?.remove();
}

async function startMotion(libs, motion) {
  const { gsap, ScrollTrigger, SplitText, Lenis } = libs;
  const [{ createSmoothScroll }, pointer, overlays, { createDeck }, { createCaseView }, lists, { initKineticName }, { initReveals }, intro] =
    await Promise.all([
      import('./ui/smooth-scroll.js'),
      import('./ui/pointer.js'),
      import('./ui/overlays.js'),
      import('./ui/deck.js'),
      import('./ui/case-view.js'),
      import('./ui/lists.js'),
      import('./ui/kinetic-name.js'),
      import('./ui/reveals.js'),
      import('./ui/intro.js'),
    ]);

  const scroll = createSmoothScroll({ gsap, ScrollTrigger, Lenis, reduced });
  motion.scroll = scroll; // para poder desfazer tudo se algo falhar daqui em diante
  scroll.stop();
  const curtain = overlays.createCurtain({ gsap, reduced });
  const menu = overlays.createMenu({ gsap, scroll, reduced });
  let deck = null;
  const caseView = createCaseView({ gsap, scroll, content: CONTENT, curtain, getDeck: () => deck, reduced });

  initReveals({
    gsap,
    SplitText,
    reduced,
    beforeDeck: () => {
      deck = createDeck({ gsap, ScrollTrigger, scroll, content: CONTENT, reduced, onOpen: caseView.open });
    },
  });
  lists.initIndexList({ gsap, content: CONTENT, hoverPreview: finePointer && !reduced, openProject: caseView.open });
  lists.initMarquee({ gsap, scroll, reduced });
  pointer.initCursor({ gsap, enabled: finePointer && !reduced });
  pointer.initMagnetic({ gsap, enabled: finePointer && !reduced });
  overlays.initNavigation({ scroll, curtain, menu, labels: sectionLabels(), reduced });
  const kinetic = initKineticName({ gsap, reduced });

  await intro.playIntro({ gsap, reduced, ready: intro.assetsReady() });
  root.classList.add('is-ready');
  scroll.start();
  ScrollTrigger.refresh();
  kinetic?.measure();
}

async function main() {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  reportContentIssues();
  renderPage(document, CONTENT);
  initThemeToggle({ labels: { dark: CONTENT.ui.themeDark, light: CONTENT.ui.themeLight }, reduced });
  initClock({ timeZone: CONTENT.profile?.timezone });
  initCopyEmail({ message: CONTENT.ui.copied });

  let libs;
  try {
    libs = await loadLibraries();
  } catch (error) {
    fallbackToStatic(error);
    return;
  }

  const motion = { scroll: null };
  try {
    await startMotion(libs, motion);
  } catch (error) {
    undoMotion(libs, motion.scroll);
    fallbackToStatic(error);
  }
}

main().catch((error) => {
  console.error('[portfolio] Falha ao iniciar o site.', error);
  fallbackToStatic(error);
});
