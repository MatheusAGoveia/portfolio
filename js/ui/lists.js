/** Índice com prévia que segue o cursor + letreiro que reage à velocidade do scroll. */
import { clamp } from '../core/math.js';
import { POSTER_STYLES } from '../core/validate.js';
import { projectMedia } from './posters.js';

const PREVIEW_TILT_MAX = 12;

function previewMarkup(content) {
  const projects = content.projects?.items ?? [];
  return (content.archive?.items ?? []).map((item, i) => {
    const projectIndex = projects.findIndex((p) => String(p.title).toLowerCase() === String(item.title).toLowerCase());
    if (projectIndex >= 0) return projectMedia(projects[projectIndex], projectIndex, content.theme);
    const fallback = { title: item.title, year: item.year, poster: POSTER_STYLES[(i + 2) % POSTER_STYLES.length] };
    return projectMedia(fallback, i, content.theme);
  });
}

export function initIndexList({ gsap, content, hoverPreview, openProject }) {
  document.querySelectorAll('[data-open-project]').forEach((button) => {
    button.addEventListener('click', () => openProject(Number(button.dataset.openProject), button));
  });

  const list = document.querySelector('.index__list');
  const box = document.querySelector('[data-preview-box]');
  const inner = box?.querySelector('[data-preview-inner]');
  if (!hoverPreview || !list || !box) return;

  const posters = previewMarkup(content);
  gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
  const xTo = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3' });
  const yTo = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3' });
  const tiltTo = gsap.quickTo(box, 'rotation', { duration: 0.8, ease: 'power3' });
  let lastX = 0;
  let current = -1;

  function swap(index) {
    current = index;
    const layer = document.createElement('div');
    layer.className = 'preview__layer';
    layer.innerHTML = posters[index] ?? '';
    inner.append(layer);
    gsap.fromTo(
      layer,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.6,
        ease: 'expo.out',
        onComplete: () => {
          while (inner.children.length > 1) inner.firstElementChild.remove();
        },
      },
    );
  }

  list.addEventListener('pointermove', (event) => {
    xTo(event.clientX);
    yTo(event.clientY);
    tiltTo(clamp((event.clientX - lastX) * 0.8, -PREVIEW_TILT_MAX, PREVIEW_TILT_MAX));
    lastX = event.clientX;
  });
  list.querySelectorAll('[data-preview]').forEach((item) => {
    item.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      const index = Number(item.dataset.preview);
      if (index !== current) swap(index);
      gsap.to(box, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'expo.out' });
    });
  });
  list.addEventListener('pointerleave', () => {
    gsap.to(box, { scale: 0.6, autoAlpha: 0, duration: 0.4, ease: 'power3.out' });
  });
}

const MARQUEE_SECONDS = 30;
const MAX_BOOST = 6;

export function initMarquee({ gsap, scroll, reduced }) {
  const rows = [...document.querySelectorAll('[data-marquee]')];
  if (!rows.length) return;
  const loops = rows.map((row) => {
    const track = row.querySelector('.marquee__track');
    const direction = Number(row.dataset.marquee) < 0 ? -1 : 1;
    const tween = gsap.fromTo(
      track,
      { xPercent: direction > 0 ? 0 : -50 },
      { xPercent: direction > 0 ? -50 : 0, duration: MARQUEE_SECONDS, ease: 'none', repeat: -1 },
    );
    tween.totalTime(MARQUEE_SECONDS * 500); // começa "no meio" para poder andar para trás
    return { tween, skew: gsap.quickSetter(track, 'skewX', 'deg') };
  });
  if (reduced) {
    loops.forEach(({ tween }) => tween.timeScale(0.35));
    return;
  }

  let boost = 1;
  let skew = 0;
  let sign = 1;
  gsap.ticker.add(() => {
    const velocity = scroll.velocity();
    if (Math.abs(velocity) > 0.5) sign = velocity < 0 ? -1 : 1;
    boost += (1 + Math.min(Math.abs(velocity) * 0.12, MAX_BOOST) - boost) * 0.08;
    skew += (clamp(-velocity * 0.35, -12, 12) - skew) * 0.1;
    loops.forEach(({ tween, skew: setSkew }) => {
      tween.timeScale(boost * sign);
      setSkew(skew);
    });
  });
}
