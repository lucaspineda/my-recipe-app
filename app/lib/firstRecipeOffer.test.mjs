// Unit tests for when the first-recipe offer opens. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isFirstRecipeOfferDue, markFirstRecipeOfferShown, wasFirstRecipeOfferShown } from './firstRecipeOffer.ts';

const now = Date.UTC(2027, 0, 4, 12);
const minutes = (n) => n * 60 * 1000;
const justMade = { recipeCount: 1, createdAt: now - minutes(1), now, alreadyShown: false };

test('the offer is due after the first recipe', () => {
  assert.equal(isFirstRecipeOfferDue(justMade), true);
});

test('it is not due from the second recipe on', () => {
  assert.equal(isFirstRecipeOfferDue({ ...justMade, recipeCount: 2 }), false);
});

test('it opens only once per account', () => {
  assert.equal(isFirstRecipeOfferDue({ ...justMade, alreadyShown: true }), false);
});

test('opening an old recipe does not bring it up, even if it is the only one', () => {
  assert.equal(isFirstRecipeOfferDue({ ...justMade, createdAt: now - minutes(31) }), false);
});

test('a phone clock slightly behind the server still counts as just made', () => {
  assert.equal(isFirstRecipeOfferDue({ ...justMade, createdAt: now + minutes(3) }), true);
});

test('it waits while the save time is unknown', () => {
  assert.equal(isFirstRecipeOfferDue({ ...justMade, createdAt: null }), false);
});

test('the mark is kept per account, and blocked storage does not throw', () => {
  const store = new Map();
  globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  markFirstRecipeOfferShown('ana');
  assert.equal(wasFirstRecipeOfferShown('ana'), true);
  assert.equal(wasFirstRecipeOfferShown('bia'), false);

  const blocked = () => { throw new Error('blocked'); };
  globalThis.localStorage = { getItem: blocked, setItem: blocked };
  assert.doesNotThrow(() => markFirstRecipeOfferShown('ana'));
  assert.equal(wasFirstRecipeOfferShown('ana'), false);
  delete globalThis.localStorage;
});
