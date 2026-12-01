import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, lerp, mapRange, pad2 } from '../js/core/math.js';
import { esc, safeUrl } from '../js/core/sanitize.js';
import { inlineHtml, parseRichText, plainText } from '../js/core/rich-text.js';
import {
  activeIndex,
  cardAngle,
  cardFocus,
  positionFromProgress,
  progressFromIndex,
  snapProgress,
} from '../js/core/wheel.js';
import { formatClock } from '../js/core/clock.js';

test('math: clamp, lerp, mapRange, pad2', () => {
  assert.equal(clamp(2), 1);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(lerp(0, 10, 0.25), 2.5);
  assert.equal(mapRange(5, 0, 10, 100, 200), 150);
  assert.equal(mapRange(50, 0, 10, 100, 200), 200);
  assert.equal(mapRange(1, 3, 3, 7, 9), 7);
  assert.equal(pad2(4), '04');
});

test('parseRichText separa palavras, itálicos e pôsteres', () => {
  const tokens = parseRichText('Eu *desenho marcas* [poster:2] com cuidado.');
  assert.deepEqual(tokens, [
    { type: 'word', text: 'Eu', italic: false },
    { type: 'word', text: 'desenho', italic: true },
    { type: 'word', text: 'marcas', italic: true },
    { type: 'poster', index: 2 },
    { type: 'word', text: 'com', italic: false },
    { type: 'word', text: 'cuidado.', italic: false },
  ]);
  assert.deepEqual(parseRichText(undefined), []);
});

test('inlineHtml escapa o texto e converte itálicos', () => {
  assert.equal(inlineHtml('Vamos criar algo *inesquecível*?'), 'Vamos criar algo <em>inesquecível</em>?');
  assert.equal(inlineHtml('<b>oi</b> *<i>x</i>* [poster:1] fim'), '&lt;b&gt;oi&lt;/b&gt; <em>&lt;i&gt;x&lt;/i&gt;</em> fim');
  assert.equal(inlineHtml('um * só asterisco'), 'um * só asterisco');
});

test('plainText remove a marcação', () => {
  assert.equal(plainText('Designer de *formação* [poster:0] e *curiosidade*.'), 'Designer de formação e curiosidade.');
});

test('esc e safeUrl', () => {
  assert.equal(esc('<a href="x">'), '&lt;a href=&quot;x&quot;&gt;');
  assert.equal(safeUrl('https://example.com'), 'https://example.com');
  assert.equal(safeUrl('assets/cv.pdf'), 'assets/cv.pdf');
  assert.equal(safeUrl('javascript:alert(1)'), '');
  assert.equal(safeUrl(' java\nscript:alert(1)'), '');
  assert.equal(safeUrl('data:text/html,x'), '');
  assert.equal(safeUrl(null), '');
});

test('wheel: posições, índices e encaixe', () => {
  assert.equal(positionFromProgress(0.5, 5), 2);
  assert.equal(positionFromProgress(2, 5), 4);
  assert.equal(activeIndex(2.4, 5), 2);
  assert.equal(activeIndex(9, 5), 4);
  assert.equal(activeIndex(1, 0), 0);
  assert.equal(progressFromIndex(2, 5), 0.5);
  assert.equal(progressFromIndex(0, 1), 0);
  assert.equal(snapProgress(0.6, 5), 0.5);
  assert.equal(snapProgress(0.9, 5), 1);
  assert.equal(cardAngle(3, 1), 22);
  assert.equal(cardAngle(0, 0), 0);
  assert.equal(cardFocus(2, 2), 1);
  assert.equal(cardFocus(2, 2.5), 0.5);
  assert.equal(cardFocus(0, 3), 0);
});

test('formatClock usa o fuso informado e não quebra com fuso inválido', () => {
  const date = new Date(Date.UTC(2026, 0, 15, 15, 7));
  assert.equal(formatClock(date, 'America/Sao_Paulo'), '12:07');
  assert.equal(formatClock(date, 'UTC'), '15:07');
  assert.match(formatClock(date, 'Fuso/Inexistente'), /^\d{2}:\d{2}$/);
});
