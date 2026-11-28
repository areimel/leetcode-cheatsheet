import assert from 'node:assert/strict';
import { buildList, listToArray } from '../_lib/ts/ds.ts';
import { reverseList } from './solution.ts';

assert.deepEqual(listToArray(reverseList(buildList([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
assert.deepEqual(listToArray(reverseList(buildList([1, 2]))), [2, 1]);
assert.deepEqual(listToArray(reverseList(buildList([7]))), [7]); // single node
assert.equal(reverseList(buildList([])), null); // empty list
assert.deepEqual(listToArray(reverseList(buildList([1, 1, 2, -3]))), [-3, 2, 1, 1]); // duplicates, negatives
console.log('ok');
