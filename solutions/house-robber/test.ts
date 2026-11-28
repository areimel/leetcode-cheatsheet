import assert from 'node:assert/strict';
import { rob } from './solution.ts';

assert.equal(rob([1, 2, 3, 1]), 4); // houses 0 and 2
assert.equal(rob([2, 7, 9, 3, 1]), 12); // houses 0, 2, 4
assert.equal(rob([5]), 5); // single house
assert.equal(rob([2, 1]), 2); // two houses: take the larger
assert.equal(rob([2, 1, 1, 2]), 4); // skipping two in a row is optimal
assert.equal(rob([0, 0, 0]), 0); // all zeros
assert.equal(rob([100, 1, 1, 100]), 200);
console.log('ok');
