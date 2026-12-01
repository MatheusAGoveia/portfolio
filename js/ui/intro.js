/** Abertura: contador 000 → 100, a tela preta sobe e o hero entra em cena. */

const MIN_COUNT_SECONDS = 1.5;
const ASSET_TIMEOUT_MS = 5000;

const pad3 = (value) => String(Math.round(value)).padStart(3, '0');

/** Espera fontes e o retrato (com limite de tempo para não travar a abertura). */
export function assetsReady() {
  const image = document.querySelector('.hero__portrait img');
  const imageReady = image && !image.complete
    ? new Promise((resolve) => {
        image.addEventListener('load', resolve, { once: true });
        image.addEventListener('error', resolve, { once: true });
      })
    : Promise.resolve();
  const timeout = new Promise((resolve) => window.setTimeout(resolve, ASSET_TIMEOUT_MS));
  return Promise.race([Promise.all([document.fonts?.ready, imageReady]), timeout]);
}

function heroEntrance(gsap) {
  return gsap
    .timeline()
    .from('.hero__bar', { scaleY: 0, duration: 1.2, ease: 'expo.out' })
    .from('.hero__portrait', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, '<')
    .from('.hero .hchar', { yPercent: 70, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.035 }, '<0.15')
    .from('.cross', { scale: 0, rotate: 90, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, '<0.2')
    .from('[data-hero-fade]', { y: 24, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, '<0.2')
    .from('[data-header] > *', { y: -24, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, '<');
}

export async function playIntro({ gsap, reduced, ready }) {
  const loader = document.querySelector('[data-loader]');
  const count = loader?.querySelector('[data-loader-count]');
  const bar = loader?.querySelector('[data-loader-progress]');
  if (!loader) return;
  if (reduced) {
    await ready;
    loader.remove();
    return;
  }

  const state = { value: 0 };
  const render = () => {
    count.textContent = pad3(state.value);
    bar.style.transform = `scaleX(${state.value / 100})`;
  };
  const counting = gsap.to(state, { value: 88, duration: MIN_COUNT_SECONDS, ease: 'power2.inOut', onUpdate: render });
  await Promise.all([ready, counting]);
  await gsap.to(state, { value: 100, duration: 0.45, ease: 'power2.out', onUpdate: render });

  await gsap
    .timeline()
    .to(count, { yPercent: -40, autoAlpha: 0, duration: 0.6, ease: 'expo.in' })
    .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.15')
    .add(heroEntrance(gsap), '-=0.6');
  loader.remove();
}
