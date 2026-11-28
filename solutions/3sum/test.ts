import assert from 'node:assert/strict';
import { threeSum } from './solution.ts';

const norm = (triplets: number[][]) =>
	triplets.map((t) => [...t].sort((a, b) => a - b)).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);

assert.deepEqual(norm(threeSum([-1, 0, 1, 2, -1, -4])), [[-1, -1, 2], [-1, 0, 1]]);
assert.deepEqual(norm(threeSum([0, 1, 1])), []);
assert.deepEqual(norm(threeSum([0, 0, 0])), [[0, 0, 0]]);
assert.deepEqual(norm(threeSum([0, 0, 0, 0, 0])), [[0, 0, 0]]); // many duplicates, one triplet
assert.deepEqual(norm(threeSum([])), []);
assert.deepEqual(norm(threeSum([1, 2])), []);
assert.deepEqual(norm(threeSum([-2, 0, 1, 1, 2])), [[-2, 0, 2], [-2, 1, 1]]);
assert.deepEqual(norm(threeSum([-2, -2, 0, 0, 2, 2])), [[-2, 0, 2]]); // duplicates must not repeat triplets
assert.deepEqual(norm(threeSum([1, 2, 3])), []); // all positive
assert.deepEqual(norm(threeSum([-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6])), [
	[-4, -2, 6], [-4, 0, 4], [-4, 1, 3], [-4, 2, 2], [-2, -2, 4], [-2, 0, 2],
]);
const nums = [3, -1, 0, 1];
threeSum(nums);
assert.deepEqual(nums, [3, -1, 0, 1]); // input not mutated
console.log('ok');
