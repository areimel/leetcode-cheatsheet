import assert from 'node:assert/strict';
import { buildList, listToArray } from '../_lib/ts/ds.ts';
import { mergeKLists } from './solution.ts';

const merge = (arrays: number[][]) => listToArray(mergeKLists(arrays.map(buildList)));

assert.deepEqual(merge([[1, 4, 5], [1, 3, 4], [2, 6]]), [1, 1, 2, 3, 4, 4, 5, 6]);
assert.deepEqual(merge([]), []); // no lists at all
assert.deepEqual(merge([[]]), []); // one empty list
assert.deepEqual(merge([[], [], []]), []);
assert.deepEqual(merge([[], [1], [], [0, 2]]), [0, 1, 2]); // empty lists mixed in
assert.deepEqual(merge([[-3, -1], [-2, -2, 5], [-3]]), [-3, -3, -2, -2, -1, 5]); // negatives, duplicates
assert.deepEqual(merge([[2, 2, 2], [2, 2]]), [2, 2, 2, 2, 2]); // all equal values
assert.deepEqual(merge([[1, 2, 3]]), [1, 2, 3]); // single list
assert.deepEqual(merge([[5], [1], [4], [2], [3]]), [1, 2, 3, 4, 5]);
console.log('ok');
