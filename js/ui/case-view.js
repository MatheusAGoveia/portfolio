/**
 * Estudo de caso em tela cheia. Abre com uma transição de elemento
 * compartilhado: a carta (ou a linha do índice) cresce até virar a capa.
 */
import { esc, safeUrl } from '../core/sanitize.js';
import { pad2 } from '../core/math.js';
import { POSTER_STYLES } from '../core/validate.js';
import { posterStyleFor, posterSvg, projectMedia } from './posters.js';

const FLIP_DURATION = 1;
const CARD_RADIUS = 16;

function rectStyle(rect, radius) {
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: radius };
}

const isOnScreen = (rect) => rect && rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0;

function galleryHtml(project, index, colors) {
  const own = (Array.isArray(project.gallery) ? project.gallery : []).map(safeUrl).filter(Boolean);
  if (own.length) {
    return own
      .map((src, i) => `<figure class="case__shot${i === 0 ? ' case__shot--wide' : ''}"><img class="poster" src="${esc(src)}" alt="" loading="lazy"/></figure>`)
      .join('');
  }
  const base = POSTER_STYLES.indexOf(posterStyleFor(project, index));
  return [1, 2, 3]
    .map((offset, i) => {
      const style = POSTER_STYLES[(base + offset) % POSTER_STYLES.length];
      const svg = posterSvg({ style, index, title: project.title, year: project.year, colors, fit: i === 0 ? 'meet' : 'slice' });
      return `<figure class="case__shot${i === 0 ? ' case__shot--wide' : ''}">${svg}</figure>`;
    })
    .join('');
}

function metaItems(project, ui) {
  return [
    [ui.client, project.client],
    [ui.year, project.year],
    [ui.role, project.role],
  ]
    .filter(([, value]) => value)
    .map(([term, value]) => {
      const wrapper = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = term;
      dd.textContent = value;
      wrapper.append(dt, dd);
      return wrapper;
    });
}

function setProjectLink(element, href, label) {
  const url = safeUrl(href);
  element.hidden = !url;
  element.textContent = `${label} ↗`;
  if (url) element.href = url;
  else element.removeAttribute('href');
  return Boolean(url);
}

export function createCaseView({ gsap, scroll, content, curtain, getDeck, reduced }) {
  const root = document.querySelector('[data-case]');
  const scroller = root.querySelector('[data-case-scroller]');
  const cover = root.querySelector('[data-case-cover]');
  const animated = root.querySelectorAll('.case__body > *, .case__next');
  const field = (name) => root.querySelector(`[data-case-${name}]`);
  const projects = content.projects.items;
  const ui = content.ui;
  const inertTargets = [document.querySelector('[data-main]'), document.querySelector('[data-header]')];
  const flip = document.createElement('div');
  flip.className = 'case-flip';
  flip.hidden = true;
  document.body.append(flip);

  field('close').textContent = `${ui.close} ✕`;
  field('next-label').textContent = ui.next;
  let current = -1;
  let origin = null;
  let busy = false;

  function fill(index) {
    const project = projects[index];
    current = index;
    field('index').textContent = `(${pad2(index + 1)}/${pad2(projects.length)}) — ${project.category ?? ''}`;
    field('title').textContent = project.title;
    field('meta').replaceChildren(...metaItems(project, ui));
    field('lead').textContent = project.summary ?? '';
    field('desc').textContent = project.description ?? '';
    field('tags').replaceChildren(
      ...(project.tags ?? []).map((tag) => Object.assign(document.createElement('li'), { textContent: tag })),
    );
    const hasLink = setProjectLink(field('link'), project.link, project.linkLabel ?? ui.visit);
    const hasSource = setProjectLink(field('source'), project.source, ui.source ?? 'Ver código no GitHub');
    field('links').hidden = !hasLink && !hasSource;
    cover.innerHTML = projectMedia(project, index, content.theme, { fit: 'meet' });
    field('gallery').innerHTML = galleryHtml(project, index, content.theme);
    field('next-title').textContent = projects[(index + 1) % projects.length].title;
    scroller.scrollTop = 0;
  }

  const setInert = (value) => inertTargets.forEach((element) => element && (element.inert = value));

  function animateBodyIn() {
    if (reduced) return gsap.set(animated, { autoAlpha: 1, y: 0 });
    return gsap.fromTo(animated, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05 });
  }

  async function flipBetween(fromRect, toRect, fromRadius, toRadius) {
    flip.innerHTML = cover.innerHTML;
    flip.hidden = false;
    gsap.set(flip, rectStyle(fromRect, fromRadius));
    await gsap.to(flip, { ...rectStyle(toRect, toRadius), duration: FLIP_DURATION, ease: 'expo.inOut' });
  }

  async function open(index, fromElement) {
    if (busy || !projects[index] || !root.hidden) return;
    busy = true;
    origin = { index, element: fromElement ?? getDeck()?.cardEl(index) ?? null };
    fill(index);
    scroll.stop();
    setInert(true);
    root.hidden = false;
    gsap.set(animated, { autoAlpha: 0 });

    const fromRect = origin.element?.getBoundingClientRect();
    if (!reduced && isOnScreen(fromRect)) {
      root.classList.add('is-flipping');
      origin.element.dataset.lifted = 'true';
      await flipBetween(fromRect, cover.getBoundingClientRect(), CARD_RADIUS, 0);
      flip.hidden = true;
      root.classList.remove('is-flipping');
    } else if (!reduced) {
      await gsap.fromTo(root, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
    }
    animateBodyIn();
    field('close').focus();
    busy = false;
  }

  async function close() {
    if (busy || root.hidden) return;
    busy = true;
    const returningHome = origin && origin.index === current;
    const targetRect = returningHome ? origin.element?.getBoundingClientRect() : null;
    if (!reduced && scroller.scrollTop > 10) await gsap.to(scroller, { scrollTop: 0, duration: 0.6, ease: 'power3.inOut' });
    await gsap.to(animated, { autoAlpha: 0, duration: reduced ? 0 : 0.3 });

    if (!reduced && isOnScreen(targetRect)) {
      root.classList.add('is-flipping');
      await flipBetween(cover.getBoundingClientRect(), targetRect, 0, CARD_RADIUS);
    } else if (!reduced) {
      await gsap.to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' });
    }

    root.hidden = true;
    root.classList.remove('is-flipping');
    gsap.set(root, { clearProps: 'clipPath' });
    flip.hidden = true;
    if (origin?.element) delete origin.element.dataset.lifted;
    setInert(false);
    scroll.start();
    (returningHome ? origin.element : getDeck()?.cardEl(current))?.focus?.({ preventScroll: true });
    busy = false;
  }

  async function next() {
    if (busy) return;
    busy = true;
    const index = (current + 1) % projects.length;
    await curtain.cover(projects[index].title);
    if (origin?.element) delete origin.element.dataset.lifted;
    fill(index);
    getDeck()?.jumpTo(index);
    origin = { index, element: getDeck()?.cardEl(index) ?? null };
    if (origin.element) origin.element.dataset.lifted = 'true';
    gsap.set(animated, { autoAlpha: 0 });
    await curtain.reveal();
    animateBodyIn();
    busy = false;
  }

  field('close').addEventListener('click', close);
  field('next').addEventListener('click', next);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !root.hidden) close();
  });

  return { open, close };
}
