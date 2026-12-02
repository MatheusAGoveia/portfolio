/**
 * Monta o HTML da página a partir do content.js (parte 1: cabeçalho, hero,
 * manifesto e baralho de projetos). Todo texto passa por esc() / inlineHtml().
 */
import { esc, safeUrl } from '../core/sanitize.js';
import { inlineHtml, parseRichText } from '../core/rich-text.js';
import { pad2 } from '../core/math.js';
import { projectMedia } from './posters.js';
import { charSpans, list, roll, sectionLabel } from './markup.js';
import { renderMenu, renderSections } from './render-sections.js';
function header(c) {
  const ui = c.ui ?? {};
  const nav = [
    ['work', ui.nav?.work],
    ['about', ui.nav?.about],
    ['contact', ui.nav?.contact],
  ]
    .map(([id, label]) => `<a class="pill" href="#${id}" data-nav="${id}" data-magnetic>${roll(label)}</a>`)
    .join('');
  return `
    <a class="header__logo" href="#top" data-nav="top" aria-label="${esc(c.profile?.name)} — início">
      ${esc(c.profile?.initials)}<sup>©${String(new Date().getFullYear()).slice(-2)}</sup>
    </a>
    <nav class="header__nav" aria-label="Principal">${nav}</nav>
    <div class="header__tools">
      <p class="header__clock mono"><span>${esc(ui.localTime)}</span> <b data-clock>--:--</b></p>
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="${esc(ui.themeDark)}">
        <span class="theme-toggle__icon" aria-hidden="true"></span>
      </button>
      <button class="pill header__menu" type="button" data-menu-open aria-expanded="false" aria-controls="site-menu">${esc(ui.menu)}</button>
    </div>`;
}

function badge(text) {
  return `<div class="badge" aria-hidden="true">
    <svg viewBox="0 0 120 120"><defs><path id="badge-path" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs>
      <text><textPath href="#badge-path" textLength="292" lengthAdjust="spacingAndGlyphs">${esc(text)}</textPath></text>
    </svg>
    <span class="badge__core">↓</span>
  </div>`;
}

function hero(c) {
  const profile = c.profile ?? {};
  const hero = c.hero ?? {};
  const name = String(profile.name ?? '').toUpperCase();
  const portrait = safeUrl(profile.portrait);
  const crosses = [[6, 18], [94, 18], [6, 62], [94, 62]]
    .map(([x, y]) => `<i class="cross" style="--x:${x}%;--y:${y}%"></i>`)
    .join('');
  return `<section class="hero" id="top" data-section="top">
    <div class="hero__grid" aria-hidden="true">${crosses}</div>
    <p class="hero__kicker mono" data-hero-fade>${esc(hero.kicker)}</p>
    <p class="hero__greeting" data-hero-fade>${esc(hero.greeting)}</p>
    <div class="hero__bar" aria-hidden="true"></div>
    <h1 class="hero__name" aria-label="${esc(profile.name)}">
      <span class="hero__layer hero__layer--solid" aria-hidden="true">${charSpans(name, 'hchar')}</span>
    </h1>
    <figure class="hero__portrait">
      <span class="hero__glow" aria-hidden="true"></span>
      ${portrait ? `<img src="${esc(portrait)}" alt="${esc(profile.portraitAlt)}" fetchpriority="high"/>` : ''}
    </figure>
    <div class="hero__layer hero__layer--outline" aria-hidden="true">${charSpans(name, 'hchar')}</div>
    <div class="hero__footer">
      <div class="hero__role" data-hero-fade>
        <p>${esc(profile.role)}</p>
        <p class="mono">${esc(profile.location)}</p>
        ${profile.availability ? `<p class="status mono"><i aria-hidden="true"></i>${esc(profile.availability)}</p>` : ''}
      </div>
      <p class="hero__intro" data-hero-fade>${inlineHtml(hero.intro)}</p>
      <div class="hero__aside" data-hero-fade>
        <a class="hero__scroll mono" href="#manifesto" data-nav="manifesto">(${esc(hero.scrollHint)}) <span class="hero__scroll-line"></span></a>
        ${badge(hero.badge)}
      </div>
    </div>
  </section>`;
}

const STICKY_PUNCTUATION = /^[.,;:!?)]/;

function manifesto(c) {
  const projects = list(c.projects?.items);
  const words = parseRichText(c.manifesto?.text)
    .map((token) => {
      if (token.type === 'poster') {
        const index = Math.min(Math.max(token.index, 0), Math.max(projects.length - 1, 0));
        return projects.length
          ? ` <span class="mp" aria-hidden="true"><span class="mp__inner">${projectMedia(projects[index], index, c.theme)}</span></span>`
          : '';
      }
      // Pontuação logo depois de uma miniatura fica colada nela (sem espaço antes).
      const space = STICKY_PUNCTUATION.test(token.text) ? '' : ' ';
      return `${space}<span class="mw${token.italic ? ' mw--italic' : ''}">${esc(token.text)}</span>`;
    })
    .join('')
    .trim();
  return `<section class="manifesto" id="manifesto" data-section="manifesto">
    ${sectionLabel(1, c.manifesto?.label)}
    <p class="manifesto__text">${words}</p>
  </section>`;
}

function workCard(c, project, i) {
  return `<button class="wcard" type="button" data-card="${i}" style="--i:${i}" data-cursor="${esc(c.ui?.open)}"
      aria-label="${esc(`${pad2(i + 1)} — ${project.title}`)}">
    <span class="wcard__media">${projectMedia(project, i, c.theme)}</span>
    <span class="wcard__label mono">${pad2(i + 1)} — ${esc(project.title)}</span>
  </button>`;
}

function work(c) {
  const projects = list(c.projects?.items);
  const first = projects[0] ?? {};
  return `<section class="work" id="work" data-section="work" style="--count:${projects.length}">
    <div class="work__stage">
      <header class="work__head">
        ${sectionLabel(2, c.projects?.label)}
        <p class="work__count mono"><span data-work-current>01</span> / ${pad2(projects.length)}</p>
      </header>
      <div class="work__info">
        <h2 class="work__title" data-work-title aria-label="${esc(first.title)}">
          <span class="work__line" aria-hidden="true">${charSpans(String(first.title ?? '').toUpperCase(), 'wchar')}</span>
        </h2>
        <p class="work__meta mono" data-work-meta>${esc([first.client, first.category, first.year].filter(Boolean).join(' · '))}</p>
        <button class="pill pill--solid" type="button" data-open-active data-magnetic>${roll(c.ui?.viewProject)} <span aria-hidden="true">↗</span></button>
      </div>
      <div class="wheel" data-wheel role="group" data-cursor="${esc(c.ui?.drag)}" tabindex="0" aria-label="${esc(c.projects?.label)} — use as setas para navegar">
        ${projects.map((project, i) => workCard(c, project, i)).join('')}
      </div>
    </div>
  </section>`;
}

/** Preenche o documento e devolve as referências usadas pelos módulos de interação. */
export function renderPage(doc, content) {
  const meta = content.meta ?? {};
  doc.title = meta.title ?? content.profile?.name ?? '';
  doc.documentElement.lang = meta.lang ?? 'pt-BR';
  doc.querySelector('meta[name="description"]')?.setAttribute('content', meta.description ?? '');
  doc.querySelector('meta[property="og:title"]')?.setAttribute('content', doc.title);
  doc.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description ?? '');

  const theme = content.theme ?? {};
  const rootStyle = doc.documentElement.style;
  if (theme.paper) rootStyle.setProperty('--paper', theme.paper);
  if (theme.ink) rootStyle.setProperty('--ink', theme.ink);
  if (theme.accent) rootStyle.setProperty('--accent', theme.accent);

  doc.querySelector('[data-header]').innerHTML = header(content);
  doc.querySelector('[data-loader-name]').textContent = content.profile?.name ?? '';
  doc.querySelector('[data-loader-status]').textContent = content.ui?.loading ?? '';
  doc.querySelector('[data-menu]').innerHTML = renderMenu(content);
  doc.querySelector('[data-main]').innerHTML = [hero(content), manifesto(content), work(content), renderSections(content)].join('');
}
