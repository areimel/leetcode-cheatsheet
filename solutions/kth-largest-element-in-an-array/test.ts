import assert from 'node:assert/strict';
import { findKthLargest } from './solution.ts';

assert.equal(findKthLargest([3, 2, 1, 5, 6, 4], 2), 5);
assert.equal(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4); // duplicates count separately
assert.equal(findKthLargest([1], 1), 1); // single element
assert.equal(findKthLargest([-1, -1], 2), -1); // all equal, negatives
assert.equal(findKthLargest([-5, -2, -9], 1), -2); // k = 1 is the max
assert.equal(findKthLargest([7, 6, 5, 4], 4), 4); // k = n is the min
assert.equal(findKthLargest([5, 5, 5, 1], 3), 5);
console.log('ok');
