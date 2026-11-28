import assert from 'node:assert/strict';
import { maxSubArray } from './solution.ts';

assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6); // [4, -1, 2, 1]
assert.equal(maxSubArray([1]), 1); // single element
assert.equal(maxSubArray([5, 4, -1, 7, 8]), 23); // whole array
assert.equal(maxSubArray([-3, -1, -2]), -1); // all negative: best is the largest single element
assert.equal(maxSubArray([-5]), -5); // single negative
assert.equal(maxSubArray([-2, -1]), -1);
assert.equal(maxSubArray([0, 0, 0]), 0);
assert.equal(maxSubArray([8, -19, 5, -4, 20]), 21); // restart after a big dip: [5, -4, 20]
console.log('ok');
