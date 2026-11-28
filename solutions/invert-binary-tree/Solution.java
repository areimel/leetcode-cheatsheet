// @start
class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        // Trust the recursion: invert each subtree, then swap them.
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}
// @end
