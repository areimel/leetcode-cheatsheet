import assert from 'node:assert/strict';
import { buildList, listToArray } from '../_lib/ts/ds.ts';
import { removeNthFromEnd } from './solution.ts';

const removed = (values: number[], n: number) => listToArray(removeNthFromEnd(buildList(values), n));

assert.deepEqual(removed([1, 2, 3, 4, 5], 2), [1, 2, 3, 5]);
assert.deepEqual(removed([1], 1), []); // only node
assert.deepEqual(removed([1, 2], 1), [1]); // remove tail
assert.deepEqual(removed([1, 2], 2), [2]); // remove head
assert.deepEqual(removed([1, 2, 3, 4, 5], 5), [2, 3, 4, 5]); // n == length
assert.deepEqual(removed([1, 2, 3, 4, 5], 1), [1, 2, 3, 4]);
assert.deepEqual(removed([7, 7, 7], 2), [7, 7]); // duplicates
console.log('ok');
