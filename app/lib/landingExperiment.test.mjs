// Unit tests for the landing variant rules. Run with `npm test` (Node's built-in test runner; Node strips the
// TypeScript types of the imported file). The file is .mjs so `next build` doesn't type-check the .ts import path.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicLandingPage, isVariant, pickLandingVariant } from './landingExperiment.ts';

test('pickLandingVariant gives everyone control now that the test has ended', () => {
  for (let i = 0; i < 1000; i++) assert.equal(pickLandingVariant(), 'control');
});

test('a control cookie is still a valid variant, so events keep their landingVariant tag', () => {
  assert.equal(isVariant(pickLandingVariant()), true);
  assert.equal(isVariant('redesign'), true);
  assert.equal(isVariant('something-else'), false);
  assert.equal(isVariant(null), false);
});

test('logged-out control visitors get the global header on "/", "/signup" and "/login"', () => {
  for (const pathname of ['/', '/signup', '/login']) {
    assert.equal(isPublicLandingPage(pathname, false, 'control'), false, pathname);
  }
});

test('an old redesign cookie no longer switches "/signup" or "/login" to the redesign header', () => {
  assert.equal(isPublicLandingPage('/signup', false, 'redesign'), false);
  assert.equal(isPublicLandingPage('/login', false, 'redesign'), false);
  assert.equal(isPublicLandingPage('/signup', false, null), false);
  assert.equal(isPublicLandingPage('/login', false, null), false);
});

test('"/" has the global header from the first render, also while the variant is unknown', () => {
  assert.equal(isPublicLandingPage('/', false, null), false);
});

test('only the redesign landing on "/" has its own header', () => {
  assert.equal(isPublicLandingPage('/', false, 'redesign'), true);
});

test('signed-in users always get the global header', () => {
  for (const pathname of ['/', '/signup', '/login', '/recipe']) {
    for (const variant of ['control', 'redesign', null]) {
      assert.equal(isPublicLandingPage(pathname, true, variant), false, `${pathname} ${variant}`);
    }
  }
});

test('other pages always get the global header', () => {
  for (const variant of ['control', 'redesign', null]) {
    assert.equal(isPublicLandingPage('/o-que-fazer-com', false, variant), false);
    assert.equal(isPublicLandingPage('/plans', false, variant), false);
  }
});
