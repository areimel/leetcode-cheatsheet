import { TreeNode } from '../_lib/ts/ds.ts';

// @start
export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
	if (root === null || root === p || root === q) return root; // hit a target (or ran off the tree): report it upward
	const left = lowestCommonAncestor(root.left, p, q);
	const right = lowestCommonAncestor(root.right, p, q);
	if (left && right) return root; // one target on each side: this node is the split point
	return left ?? right; // both in one subtree (or neither): pass that result up
}
// @end
