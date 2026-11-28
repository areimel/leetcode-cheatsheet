// @start
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root; // hit a target (or ran off the tree): report it upward
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root; // one target on each side: this node is the split point
        return left != null ? left : right; // both in one subtree (or neither): pass that result up
    }
}
// @end
