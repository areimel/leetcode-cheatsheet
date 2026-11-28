import assert from 'node:assert/strict';
import { lengthOfLIS } from './solution.ts';

assert.equal(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), 4); // 2, 3, 7, 18
assert.equal(lengthOfLIS([0, 1, 0, 3, 2, 3]), 4);
assert.equal(lengthOfLIS([7, 7, 7, 7, 7]), 1); // duplicates: strictly increasing
assert.equal(lengthOfLIS([1]), 1);
assert.equal(lengthOfLIS([5, 4, 3, 2, 1]), 1); // decreasing
assert.equal(lengthOfLIS([1, 2, 3, 4, 5]), 5); // already increasing
assert.equal(lengthOfLIS([1, 3, 3, 4]), 3); // equal neighbours not both counted
assert.equal(lengthOfLIS([-2, -1, -3, 0]), 3); // negatives
assert.equal(lengthOfLIS([4, 10, 4, 3, 8, 9]), 3);
console.log('ok');
