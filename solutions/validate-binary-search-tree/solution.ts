import { TreeNode } from '../_lib/ts/ds.ts';

// @start
export function isValidBST(root: TreeNode | null): boolean {
	function check(node: TreeNode | null, low: number, high: number): boolean {
		if (node === null) return true;
		if (!(low < node.val && node.val < high)) return false; // strict: equal values are invalid
		return check(node.left, low, node.val) && check(node.right, node.val, high);
	}
	return check(root, -Infinity, Infinity);
}
// @end
