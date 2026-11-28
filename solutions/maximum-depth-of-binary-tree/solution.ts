import { TreeNode } from '../_lib/ts/ds.ts';
// @start
export function maxDepth(root: TreeNode | null): number {
	if (root === null) return 0;
	// Depth = this node + the deeper of the two subtrees.
	return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
// @end
