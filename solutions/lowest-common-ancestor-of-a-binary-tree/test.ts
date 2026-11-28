import assert from 'node:assert/strict';
import { TreeNode, buildTree } from '../_lib/ts/ds.ts';
import { lowestCommonAncestor } from './solution.ts';

function find(root: TreeNode | null, val: number): TreeNode | null {
	if (root === null) return null;
	if (root.val === val) return root;
	return find(root.left, val) ?? find(root.right, val);
}

function lcaVal(values: (number | null)[], p: number, q: number): number {
	const root = buildTree(values);
	const result = lowestCommonAncestor(root, find(root, p)!, find(root, q)!)!;
	assert.equal(result, find(root, result.val)); // a real node of this tree
	return result.val;
}

const big = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
assert.equal(lcaVal(big, 5, 1), 3); // targets on opposite sides
assert.equal(lcaVal(big, 5, 4), 5); // one target is the ancestor of the other
assert.equal(lcaVal(big, 6, 4), 5); // both deep in the same subtree
assert.equal(lcaVal(big, 7, 4), 2);
assert.equal(lcaVal(big, 7, 8), 3);
assert.equal(lcaVal(big, 3, 8), 3); // root is a target
assert.equal(lcaVal([1, 2], 1, 2), 1);
assert.equal(lcaVal([1, 2, null, 3], 3, 2), 2); // skewed
assert.equal(lcaVal([1, null, 2, null, 3], 3, 1), 1);
assert.equal(lcaVal([-1, -2, -3], -2, -3), -1); // negatives
assert.equal(lcaVal([0, 0, 1], 0, 1), 0);
console.log('ok');
