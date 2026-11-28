import assert from 'node:assert/strict';
import { buildTree, treeToArray } from '../_lib/ts/ds.ts';
import { invertTree } from './solution.ts';

const inv = (values: (number | null)[]) => treeToArray(invertTree(buildTree(values)));

assert.deepEqual(inv([4, 2, 7, 1, 3, 6, 9]), [4, 7, 2, 9, 6, 3, 1]);
assert.deepEqual(inv([2, 1, 3]), [2, 3, 1]);
assert.deepEqual(inv([]), []); // empty tree
assert.deepEqual(inv([1]), [1]); // single node
assert.deepEqual(inv([1, 2, null, 3]), [1, null, 2, null, 3]); // left-skewed becomes right-skewed
assert.deepEqual(inv([1, null, 2, null, 3]), [1, 2, null, 3]); // right-skewed becomes left-skewed
assert.deepEqual(inv([1, 2, 3, null, 4]), [1, 3, 2, null, null, 4]); // uneven children
console.log('ok');
