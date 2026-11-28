import assert from 'node:assert/strict';
import { trap } from './solution.ts';

assert.equal(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6);
assert.equal(trap([4, 2, 0, 3, 2, 5]), 9);
assert.equal(trap([]), 0);
assert.equal(trap([5]), 0);
assert.equal(trap([3, 3]), 0);
assert.equal(trap([1, 2, 3, 4, 5]), 0); // ascending: nothing holds water
assert.equal(trap([5, 4, 3, 2, 1]), 0); // descending
assert.equal(trap([5, 0, 5]), 5);
assert.equal(trap([2, 0, 2]), 2);
assert.equal(trap([3, 0, 0, 2, 0, 4]), 10);
console.log('ok');
