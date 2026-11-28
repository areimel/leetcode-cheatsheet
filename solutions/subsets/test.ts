import assert from 'node:assert/strict';
import { subsets } from './solution.ts';

const norm = (lists: number[][]) =>
	lists.map((x) => [...x].sort((a, b) => a - b)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));

assert.deepEqual(norm(subsets([1, 2, 3])), norm([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]));
assert.deepEqual(norm(subsets([0])), norm([[], [0]])); // single element
assert.deepEqual(norm(subsets([])), [[]]); // empty input: only the empty subset
assert.deepEqual(norm(subsets([-1, 5])), norm([[], [-1], [5], [-1, 5]])); // negatives
const big = subsets([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
assert.equal(big.length, 1024); // 2^n
assert.equal(new Set(big.map((s) => s.join(','))).size, 1024); // no duplicates
console.log('ok');
