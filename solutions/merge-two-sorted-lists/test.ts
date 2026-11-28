import assert from 'node:assert/strict';
import { buildList, listToArray } from '../_lib/ts/ds.ts';
import { mergeTwoLists } from './solution.ts';

const merged = (a: number[], b: number[]) => listToArray(mergeTwoLists(buildList(a), buildList(b)));

assert.deepEqual(merged([1, 2, 4], [1, 3, 4]), [1, 1, 2, 3, 4, 4]);
assert.deepEqual(merged([], []), []); // both empty
assert.deepEqual(merged([], [0]), [0]); // one empty
assert.deepEqual(merged([5], []), [5]);
assert.deepEqual(merged([1, 2, 3], [4, 5, 6]), [1, 2, 3, 4, 5, 6]); // one list exhausted first
assert.deepEqual(merged([4, 5, 6], [1, 2, 3]), [1, 2, 3, 4, 5, 6]);
assert.deepEqual(merged([-3, -1, 2], [-2, 2, 2]), [-3, -2, -1, 2, 2, 2]); // negatives, duplicates
console.log('ok');
