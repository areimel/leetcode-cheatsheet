import assert from 'node:assert/strict';
import { maxArea } from './solution.ts';

assert.equal(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
assert.equal(maxArea([1, 1]), 1);
assert.equal(maxArea([0, 0]), 0); // zero heights
assert.equal(maxArea([4, 3, 2, 1, 4]), 16); // best pair is the two ends
assert.equal(maxArea([1, 2, 1]), 2);
assert.equal(maxArea([1, 2, 4, 3]), 4); // best pair is in the middle
assert.equal(maxArea([5, 5, 5, 5]), 15); // ties
assert.equal(maxArea([2, 3, 4, 5, 18, 17, 6]), 17);
console.log('ok');
