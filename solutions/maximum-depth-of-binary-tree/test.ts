import assert from 'node:assert/strict';
import { buildTree } from '../_lib/ts/ds.ts';
import { maxDepth } from './solution.ts';

assert.equal(maxDepth(buildTree([3, 9, 20, null, null, 15, 7])), 3);
assert.equal(maxDepth(buildTree([1, null, 2])), 2);
assert.equal(maxDepth(buildTree([])), 0); // empty tree
assert.equal(maxDepth(buildTree([1])), 1); // single node
assert.equal(maxDepth(buildTree([1, 2, null, 3, null, 4])), 4); // left-skewed
assert.equal(maxDepth(buildTree([1, null, 2, null, 3, null, 4, null, 5])), 5); // right-skewed
assert.equal(maxDepth(buildTree([1, 2, 3, 4, null, null, null, 5])), 4); // deep side is not the root's right
console.log('ok');
