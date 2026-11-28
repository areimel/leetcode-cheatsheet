// @start
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        // Depth = this node + the deeper of the two subtrees.
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}
// @end
