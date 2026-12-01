import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT } from '../js/content.js';
import { MAX_RECOMMENDED_PROJECTS, validateContent } from '../js/core/validate.js';

const minimal = () => ({
  profile: { name: 'Fulano' },
  contact: { email: 'oi@exemplo.com' },
  projects: { items: [{ title: 'Um', poster: 'orbit' }] },
  archive: { items: [] },
  services: { items: [] },
  skills: [],
  about: { stats: [] },
  theme: { paper: '#fff', ink: '#000000', accent: '#FF3B1E' },
});

test('aponta cores do tema inválidas', () => {
  const issues = validateContent({ ...minimal(), theme: { paper: 'branco', ink: '#000"onload="x', accent: '#ff3b1e' } });
  assert.ok(issues.some((m) => m.includes('theme.paper')));
  assert.ok(issues.some((m) => m.includes('theme.ink')));
  assert.ok(!issues.some((m) => m.includes('theme.accent')));
});

test('o content.js entregue é válido', () => {
  assert.deepEqual(validateContent(CONTENT), []);
});

test('conteúdo mínimo é válido', () => {
  assert.deepEqual(validateContent(minimal()), []);
});

test('rejeita valores que não são objetos', () => {
  assert.equal(validateContent(null).length, 1);
});

test('aponta campos obrigatórios e listas ausentes', () => {
  const issues = validateContent({ ...minimal(), profile: {}, contact: { email: ' ' }, skills: 'x', archive: {} });
  ['profile.name', 'contact.email', 'skills', 'archive.items'].forEach((key) =>
    assert.ok(issues.some((message) => message.includes(key)), key),
  );
});

test('aponta projetos inválidos', () => {
  const content = { ...minimal(), projects: { items: [{ title: '' }, { title: 'X', poster: 'nope' }] } };
  const issues = validateContent(content);
  assert.ok(issues.some((m) => m.includes('projects.items[0].title')));
  assert.ok(issues.some((m) => m.includes('projects.items[1].poster')));
  assert.ok(validateContent({ ...minimal(), projects: { items: [] } }).some((m) => m.includes('pelo menos 1')));
  assert.ok(validateContent({ ...minimal(), projects: {} }).some((m) => m.includes('projects.items')));
});

test('avisa quando há projetos demais', () => {
  const many = Array.from({ length: MAX_RECOMMENDED_PROJECTS + 1 }, (_, i) => ({ title: `P${i}` }));
  assert.ok(validateContent({ ...minimal(), projects: { items: many } }).some((m) => m.includes('baralho')));
});
