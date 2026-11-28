import assert from 'node:assert/strict';
import { combinationSum } from './solution.ts';

const norm = (lists: number[][]) =>
	lists.map((x) => [...x].sort((a, b) => a - b)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));

assert.deepEqual(norm(combinationSum([2, 3, 6, 7], 7)), norm([[2, 2, 3], [7]]));
assert.deepEqual(norm(combinationSum([2, 3, 5], 8)), norm([[2, 2, 2, 2], [2, 3, 3], [3, 5]]));
assert.deepEqual(combinationSum([2], 1), []); // no way to reach target
assert.deepEqual(norm(combinationSum([2], 4)), [[2, 2]]); // reuse the same number
assert.deepEqual(norm(combinationSum([1], 3)), [[1, 1, 1]]); // single candidate, deep recursion
assert.deepEqual(norm(combinationSum([7, 3, 2], 7)), norm([[2, 2, 3], [7]])); // unsorted input
// [2,3] and [3,2] must not both appear
assert.equal(combinationSum([2, 3, 5], 10).length, 4);
assert.deepEqual(norm(combinationSum([2, 3, 5], 10)), norm([[2, 2, 2, 2, 2], [2, 2, 3, 3], [2, 3, 5], [5, 5]]));
console.log('ok');
