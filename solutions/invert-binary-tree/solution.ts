import { TreeNode } from '../_lib/ts/ds.ts';
// @start
export function invertTree(root: TreeNode | null): TreeNode | null {
	if (root === null) return null;
	// Trust the recursion: invert each subtree, then swap them.
	[root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
	return root;
}
// @end
