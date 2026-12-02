import { safeUrl } from './sanitize.js';

/**
 * Validação leve do content.js. Não bloqueia o site: os avisos aparecem no
 * console do navegador (F12) para ajudar quem estiver editando o conteúdo.
 */
export const MAX_RECOMMENDED_PROJECTS = 8;
export const POSTER_STYLES = Object.freeze(['orbit', 'eye', 'grid', 'block', 'stripes', 'type']);

const isFilledString = (value) => typeof value === 'string' && value.trim().length > 0;
const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

function checkTheme(theme, check) {
  ['paper', 'ink', 'accent'].forEach((key) =>
    check(HEX_COLOR.test(String(theme?.[key] ?? '')), `theme.${key} precisa ser uma cor hexadecimal, ex.: '#FF3B1E'.`),
  );
}

function checkProjects(projects, check) {
  check(Array.isArray(projects), 'projects.items precisa ser uma lista.');
  if (!Array.isArray(projects)) return;
  check(projects.length > 0, 'projects.items precisa ter pelo menos 1 projeto.');
  check(projects.length <= MAX_RECOMMENDED_PROJECTS, `Mais de ${MAX_RECOMMENDED_PROJECTS} projetos deixa o baralho longo demais.`);
  projects.forEach((project, i) => {
    check(isFilledString(project?.title), `projects.items[${i}].title é obrigatório.`);
    check(
      !project?.poster || POSTER_STYLES.includes(project.poster),
      `projects.items[${i}].poster deve ser um destes: ${POSTER_STYLES.join(', ')}.`,
    );
  });
}

export function validateContent(content) {
  if (!content || typeof content !== 'object') return ['O conteúdo precisa ser um objeto (export const CONTENT = { ... }).'];

  const issues = [];
  const check = (ok, message) => {
    if (!ok) issues.push(message);
  };

  check(isFilledString(content.profile?.name), 'profile.name é obrigatório.');
  check(
    isFilledString(content.contact?.email) || Boolean(safeUrl(content.contact?.ctaUrl)),
    'Informe contact.email ou um link válido em contact.ctaUrl.',
  );
  checkProjects(content.projects?.items, check);
  check(Array.isArray(content.archive?.items), 'archive.items precisa ser uma lista.');
  check(Array.isArray(content.services?.items), 'services.items precisa ser uma lista.');
  check(Array.isArray(content.skills), 'skills precisa ser uma lista de textos.');
  check(Array.isArray(content.about?.stats), 'about.stats precisa ser uma lista.');
  checkTheme(content.theme, check);
  return issues;
}
