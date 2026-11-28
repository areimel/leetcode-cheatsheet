import assert from 'node:assert/strict';
import { productExceptSelf } from './solution.ts';

// compare with == 0 normalised: avoid -0 from JS multiplication
const p = (nums: number[]) => productExceptSelf(nums).map((x) => x + 0);

assert.deepEqual(p([1, 2, 3, 4]), [24, 12, 8, 6]);
assert.deepEqual(p([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]); // one zero
assert.deepEqual(p([0, 0, 2]), [0, 0, 0]); // two zeros
assert.deepEqual(p([2, 3]), [3, 2]); // minimum length
assert.deepEqual(p([-2, -3, 4]), [-12, -8, 6]); // negatives
assert.deepEqual(p([1, 1, 1]), [1, 1, 1]);
assert.deepEqual(p([0, 4, 5]), [20, 0, 0]); // zero at the front
console.log('ok');
