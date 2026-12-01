/**
 * Monta o HTML da página (parte 2: índice, serviços, letreiro, sobre, contato,
 * rodapé e menu). Todo texto passa por esc() / inlineHtml().
 */
import { esc, safeUrl } from '../core/sanitize.js';
import { inlineHtml } from '../core/rich-text.js';
import { pad2 } from '../core/math.js';
import { charSpans, list, roll, sectionLabel } from './markup.js';

const projectIndexByTitle = (c, title) =>
  list(c.projects?.items).findIndex((project) => String(project.title).toLowerCase() === String(title).toLowerCase());

function indexSection(c) {
  const items = list(c.archive?.items);
  const rows = items
    .map((item, i) => {
      const projectIndex = projectIndexByTitle(c, item.title);
      const interactive = projectIndex >= 0;
      const tag = interactive ? 'button' : 'div';
      const attrs = interactive
        ? `type="button" data-open-project="${projectIndex}" data-cursor="${esc(c.ui?.view)}"`
        : '';
      return `<li class="index__item" data-preview="${i}">
        <${tag} class="index__row${interactive ? ' is-link' : ''}" ${attrs}>
          <span class="index__year mono">${esc(item.year)}</span>
          <span class="index__title">${roll(item.title)}</span>
          <span class="index__client">${esc(item.client)}</span>
          <span class="index__type mono">${esc(item.type)}</span>
          <span class="index__arrow" aria-hidden="true">${interactive ? '↗' : ''}</span>
        </${tag}>
      </li>`;
    })
    .join('');
  return `<section class="index" id="index" data-section="index">
    <header class="section-head">
      ${sectionLabel(3, c.archive?.label)}
      <p class="mono" data-reveal="fade">${pad2(items.length)} projetos</p>
    </header>
    <ul class="index__list">${rows}</ul>
    <div class="preview" data-preview-box aria-hidden="true"><div class="preview__inner" data-preview-inner></div></div>
  </section>`;
}

const TONES = Object.freeze(['paper', 'ink', 'accent', 'ink']);

function servicesSection(c) {
  const cards = list(c.services?.items)
    .map(
      (service, i) => `<article class="service" data-tone="${TONES[i % TONES.length]}" style="--i:${i}">
        <div class="service__top">
          <span class="service__n mono">${pad2(i + 1)}</span>
          <h3 class="service__title">${esc(service.title)}</h3>
        </div>
        <div class="service__bottom">
          <p class="service__desc">${esc(service.description)}</p>
          <ul class="service__list mono">${list(service.items).map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </div>
      </article>`,
    )
    .join('');
  return `<section class="services" id="services" data-section="services">
    <header class="section-head">${sectionLabel(4, c.services?.label)}</header>
    <div class="services__stack">${cards}</div>
  </section>`;
}

function marqueeRow(skills, direction, italicOffset) {
  const items = skills
    .map((skill, i) => `<span class="marquee__item${(i + italicOffset) % 2 ? ' is-italic' : ''}">${esc(skill)}</span><span class="marquee__star">✦</span>`)
    .join('');
  return `<div class="marquee__row" data-marquee="${direction}"><div class="marquee__track">${items}${items}</div></div>`;
}

function marqueeSection(c) {
  const skills = list(c.skills);
  if (!skills.length) return '';
  return `<section class="marquee" aria-label="${esc(skills.join(', '))}">
    <div aria-hidden="true">${marqueeRow(skills, 1, 0)}${marqueeRow([...skills].reverse(), -1, 1)}</div>
  </section>`;
}

function aboutSection(c) {
  const about = c.about ?? {};
  const portrait = safeUrl(c.profile?.portrait);
  const stats = list(about.stats)
    .map(
      (stat) => `<li class="stat" data-reveal="line">
        <span class="stat__label">${esc(stat.label)}</span>
        <span class="stat__value"><b data-count="${Number(stat.value) || 0}">0</b>${esc(stat.suffix)}</span>
      </li>`,
    )
    .join('');
  return `<section class="about" id="about" data-section="about">
    <div class="about__visual">
      <span class="about__ghost" aria-hidden="true">${esc(about.label)}</span>
      ${portrait ? `<img class="about__portrait" src="${esc(portrait)}" alt="" loading="lazy"/>` : ''}
    </div>
    <div class="about__content">
      ${sectionLabel(5, about.label)}
      <h2 class="about__title" data-split>${inlineHtml(about.title)}</h2>
      ${list(about.paragraphs).map((text) => `<p class="about__text" data-reveal="fade">${esc(text)}</p>`).join('')}
      <ul class="stats">${stats}</ul>
      <p class="about__clients mono" data-reveal="fade">${list(about.clients).map(esc).join(' <span>✦</span> ')}</p>
    </div>
  </section>`;
}

function socialLinks(c) {
  return list(c.contact?.socials)
    .map((social) => {
      const url = safeUrl(social.url);
      return url
        ? `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-magnetic>${roll(social.label)} <span aria-hidden="true">↗</span></a></li>`
        : '';
    })
    .join('');
}

function contactSection(c) {
  const contact = c.contact ?? {};
  const ui = c.ui ?? {};
  const email = String(contact.email ?? '');
  const phoneHref = contact.phone ? safeUrl(`tel:${String(contact.phone).replace(/[^\d+]/g, '')}`) : '';
  const year = new Date().getFullYear();
  return `<section class="contact" id="contact" data-section="contact">
    ${sectionLabel(6, contact.label)}
    <h2 class="contact__title" data-split>${inlineHtml(contact.title)}</h2>
    <div class="contact__actions">
      <a class="contact__cta" href="mailto:${esc(encodeURI(email))}" data-magnetic="0.45" data-cursor="${esc(ui.open)}">
        <span>${esc(contact.cta)}</span>
      </a>
      <div class="contact__details">
        <button class="contact__email" type="button" data-copy="${esc(email)}" data-cursor="${esc(ui.copy)}">${roll(email)}</button>
        <ul class="contact__socials">${socialLinks(c)}</ul>
        <p class="contact__info mono">
          ${phoneHref ? `<a href="${esc(phoneHref)}">${esc(contact.phone)}</a> · ` : ''}${esc(c.profile?.location)} · <span data-clock>--:--</span>
        </p>
      </div>
    </div>
    <footer class="footer">
      <div class="footer__row mono">
        <p>© ${year} ${esc(c.profile?.name)} — ${esc(ui.rights)}</p>
        <a href="#top" data-nav="top">${roll(ui.backToTop)} ↑</a>
      </div>
      <p class="footer__giant" aria-hidden="true">${charSpans(String(c.profile?.name ?? '').toUpperCase(), 'fchar')}</p>
    </footer>
  </section>`;
}

/** Menu em tela cheia (celular e atalho no desktop). */
export function renderMenu(c) {
  const ui = c.ui ?? {};
  const links = [
    ['work', ui.nav?.work],
    ['index', c.archive?.label],
    ['about', ui.nav?.about],
    ['contact', ui.nav?.contact],
  ]
    .map(([id, label], i) => `<li><a href="#${id}" data-nav="${id}"><span class="mono">${pad2(i + 1)}</span>${esc(label)}</a></li>`)
    .join('');
  return `<div class="menu__inner">
    <button class="pill menu__close" type="button" data-menu-close>${esc(ui.close)} ✕</button>
    <nav aria-label="Menu"><ul class="menu__links">${links}</ul></nav>
    <div class="menu__footer mono">
      <a href="mailto:${esc(encodeURI(String(c.contact?.email ?? '')))}">${esc(c.contact?.email)}</a>
      <ul>${socialLinks(c)}</ul>
    </div>
  </div>`;
}

export function renderSections(c) {
  return [indexSection(c), servicesSection(c), marqueeSection(c), aboutSection(c), contactSection(c)].join('');
}
