import test from 'node:test';
import assert from 'node:assert/strict';
import {createSafeStorage} from '../src/safe-storage.mjs';
test('blocked storage never crashes a booking', () => {
  const storage = createSafeStorage(() => { throw new Error('blocked'); });
  assert.equal(storage.getItem('choice'), null);
  assert.doesNotThrow(() => storage.setItem('choice', '{}'));
  assert.doesNotThrow(() => storage.removeItem('choice'));
});
test('normal storage preserves and removes booking choices', () => {
  const values = new Map();
  const storage = createSafeStorage(() => ({
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  }));
  storage.setItem('choice', 'test');
  assert.equal(storage.getItem('choice'), 'test');
  storage.removeItem('choice');
  assert.equal(storage.getItem('choice'), null);
});
