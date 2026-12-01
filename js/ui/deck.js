/**
 * Baralho de projetos em roda: o scroll (seção fixada) gira as cartas; também
 * dá para arrastar, usar as setas do teclado e clicar. A carta do topo abre o
 * estudo de caso.
 */
import { DECK_STEP_DEG, activeIndex, cardAngle, cardFocus, positionFromProgress, progressFromIndex } from '../core/wheel.js';
import { clamp, pad2 } from '../core/math.js';
import { charSpans } from './markup.js';

const SCROLL_PER_CARD = 0.8; // alturas de tela de scroll por carta
const FOLLOW = 0.12; // suavização da roda
const SNAP_DELAY_MS = 200;
const DRAG_THRESHOLD_PX = 6;
const HIDDEN_ANGLE = 75;

function measure(stage) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const compact = vw < 700;
  const cardH = clamp(vh * (compact ? 0.3 : 0.34), 190, 380);
  const cardW = cardH * 0.75;
  const radius = Math.max(vw * (compact ? 1.5 : 0.95), cardH * 3.4);
  stage.style.setProperty('--card-w', `${cardW}px`);
  stage.style.setProperty('--card-h', `${cardH}px`);
  stage.style.setProperty('--wheel-r', `${radius}px`);
  return { cardH, radius, pxPerCard: radius * (DECK_STEP_DEG * Math.PI) / 180 };
}

function createTitleSwapper({ gsap, titleEl, reduced }) {
  return (text, label, direction) => {
    const previous = [...titleEl.querySelectorAll('.work__line')];
    const line = document.createElement('span');
    line.className = 'work__line';
    line.setAttribute('aria-hidden', 'true');
    line.innerHTML = charSpans(String(text).toUpperCase(), 'wchar');
    titleEl.append(line);
    titleEl.setAttribute('aria-label', label);
    if (reduced) {
      previous.forEach((node) => node.remove());
      return;
    }
    const sign = direction >= 0 ? 1 : -1;
    gsap.fromTo(line.children, { yPercent: 105 * sign }, { yPercent: 0, duration: 0.75, ease: 'expo.out', stagger: 0.022 });
    previous.forEach((node) => {
      gsap.to(node.children, {
        yPercent: -105 * sign,
        duration: 0.45,
        ease: 'power3.in',
        stagger: 0.012,
        onComplete: () => node.remove(),
      });
    });
  };
}

export function createDeck({ gsap, ScrollTrigger, scroll, content, reduced, onOpen }) {
  const section = document.getElementById('work');
  const stage = section?.querySelector('.work__stage');
  const wheel = section?.querySelector('[data-wheel]');
  const cards = wheel ? [...wheel.querySelectorAll('[data-card]')] : [];
  if (!section || !cards.length) return null;

  const projects = content.projects.items;
  const count = cards.length;
  const metaEl = section.querySelector('[data-work-meta]');
  const currentEl = section.querySelector('[data-work-current]');
  const swapTitle = createTitleSwapper({ gsap, titleEl: section.querySelector('[data-work-title]'), reduced });
  let geometry = measure(stage);
  let position = 0;
  let target = 0;
  let active = 0;
  let drag = null;
  let suppressClick = false;
  let snapTimer = 0;
  let pendingIndex = null;

  const trigger = ScrollTrigger.create({
    trigger: section,
    pin: stage,
    start: 'top top',
    end: () => `+=${Math.max(1, count - 1) * window.innerHeight * SCROLL_PER_CARD}`,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      target = positionFromProgress(self.progress, count);
    },
    onRefreshInit: () => {
      geometry = measure(stage);
    },
  });

  const scrollForIndex = (index) => trigger.start + progressFromIndex(clamp(index, 0, count - 1), count) * (trigger.end - trigger.start);

  function setActive(index) {
    const direction = index - active;
    active = index;
    const project = projects[index] ?? {};
    currentEl.textContent = pad2(index + 1);
    metaEl.textContent = [project.client, project.category, project.year].filter(Boolean).join(' · ');
    swapTitle(project.title ?? '', project.title ?? '', direction);
  }

  function render() {
    position = reduced ? target : position + (target - position) * FOLLOW;
    cards.forEach((card, i) => {
      const angle = cardAngle(i, position);
      const focus = cardFocus(i, position);
      const lift = focus * geometry.cardH * 0.12;
      card.style.transform = `rotate(${angle}deg) translateY(${-geometry.radius - lift}px) scale(${0.86 + focus * 0.14})`;
      card.style.zIndex = String(100 - Math.round(Math.abs(i - position) * 10));
      card.style.visibility = Math.abs(angle) > HIDDEN_ANGLE ? 'hidden' : 'visible';
    });
    const next = activeIndex(position, count);
    if (next !== active) setActive(next);
  }

  function goTo(index, options = {}) {
    pendingIndex = clamp(index, 0, count - 1);
    scroll.scrollTo(scrollForIndex(pendingIndex), { duration: 1.1, ...options });
  }

  function snap() {
    pendingIndex = null; // scroll parado: as setas voltam a partir da carta ativa
    if (!trigger.isActive || drag) return;
    const nearest = activeIndex(target, count);
    if (Math.abs(target - nearest) > 0.02) goTo(nearest, { duration: 0.7 });
  }

  scroll.onScroll(() => {
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(snap, SNAP_DELAY_MS);
  });

  wheel.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, startScroll: window.scrollY, moved: false };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < DRAG_THRESHOLD_PX) return;
    drag.moved = true;
    const scrollPerCard = (trigger.end - trigger.start) / Math.max(1, count - 1);
    const next = drag.startScroll - (dx / geometry.pxPerCard) * scrollPerCard;
    scroll.scrollTo(clamp(next, trigger.start, trigger.end), { immediate: true });
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    suppressClick = drag.moved;
    drag = null;
    if (suppressClick) snap();
    window.setTimeout(() => {
      suppressClick = false;
    }, 0);
  });
  // Gesto vertical no celular (touch-action: pan-y) termina em pointercancel, não em pointerup.
  window.addEventListener('pointercancel', () => {
    drag = null;
  });

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (suppressClick) return;
      if (i === active) onOpen(i, card);
      else goTo(i);
    });
    // Só na navegação por teclado (Tab): o clique do mouse também foca e atrapalharia o arraste.
    card.addEventListener('focus', () => {
      if (i !== active && card.matches(':focus-visible')) goTo(i, { duration: 0.8 });
    });
  });

  wheel.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    // Setas seguidas avançam a partir do destino pendente, não da carta ainda em movimento.
    goTo((pendingIndex ?? active) + step, { duration: 0.8 });
  });

  section.querySelector('[data-open-active]')?.addEventListener('click', () => onOpen(active, cards[active]));
  gsap.ticker.add(render);
  render();

  return {
    cardEl: (index) => cards[index] ?? null,
    /** Pula direto para a carta (usado ao trocar de projeto com o estudo de caso aberto). */
    jumpTo(index) {
      scroll.scrollTo(scrollForIndex(index), { immediate: true, force: true });
      target = index;
      position = index;
      render();
    },
  };
}
