import assert from 'node:assert/strict';
import { buildTree } from '../_lib/ts/ds.ts';
import { levelOrder } from './solution.ts';

assert.deepEqual(levelOrder(buildTree([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]);
assert.deepEqual(levelOrder(buildTree([1])), [[1]]); // single node
assert.deepEqual(levelOrder(buildTree([])), []); // empty tree
assert.deepEqual(levelOrder(buildTree([1, 2, null, 3, null, 4])), [[1], [2], [3], [4]]); // left-skewed
assert.deepEqual(levelOrder(buildTree([1, null, 2, null, 3])), [[1], [2], [3]]); // right-skewed
assert.deepEqual(levelOrder(buildTree([1, 2, 3, 4, null, null, 5])), [[1], [2, 3], [4, 5]]); // gaps in a level
assert.deepEqual(levelOrder(buildTree([-1, -2, -3])), [[-1], [-2, -3]]); // negatives
console.log('ok');
