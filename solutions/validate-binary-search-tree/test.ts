import assert from 'node:assert/strict';
import { buildTree } from '../_lib/ts/ds.ts';
import { isValidBST } from './solution.ts';

assert.equal(isValidBST(buildTree([2, 1, 3])), true);
assert.equal(isValidBST(buildTree([5, 1, 4, null, null, 3, 6])), false);
assert.equal(isValidBST(buildTree([10, 5, 15, null, null, 6, 20])), false); // 6 is under 15 but below ancestor 10
assert.equal(isValidBST(buildTree([5, 4, 6, null, null, 3, 7])), false); // 3 is a right-subtree node below root 5
assert.equal(isValidBST(buildTree([2, 2, 2])), false); // equal values
assert.equal(isValidBST(buildTree([1, 1])), false); // equal left child
assert.equal(isValidBST(buildTree([2, 2])), false);
assert.equal(isValidBST(buildTree([])), true); // empty tree
assert.equal(isValidBST(buildTree([1])), true);
assert.equal(isValidBST(buildTree([3, 1, 5, 0, 2, 4, 6])), true);
assert.equal(isValidBST(buildTree([-2147483648])), true); // int min
assert.equal(isValidBST(buildTree([2147483647])), true); // int max
assert.equal(isValidBST(buildTree([-1, null, 0])), true); // negatives
console.log('ok');
