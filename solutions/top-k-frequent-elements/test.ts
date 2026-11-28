import assert from 'node:assert/strict';
import { topKFrequent } from './solution.ts';

const top = (nums: number[], k: number) => topKFrequent(nums, k).sort((a, b) => a - b);

assert.deepEqual(top([1, 1, 1, 2, 2, 3], 2), [1, 2]);
assert.deepEqual(top([1], 1), [1]); // single element
assert.deepEqual(top([-1, -1, -2, -2, -2, 3], 1), [-2]); // negatives
assert.deepEqual(top([4, 4, 4, 5, 5, 6], 3), [4, 5, 6]); // k equals distinct count
assert.deepEqual(top([1, 2, 2, 3, 3, 3, 4, 4, 4, 4], 2), [3, 4]); // varied frequencies
assert.deepEqual(top([7, 7, 7, 7], 1), [7]); // all same
assert.deepEqual(top([5, 3, 5, 3, 5, 1], 2), [3, 5]); // tied lower bucket skipped
console.log('ok');
