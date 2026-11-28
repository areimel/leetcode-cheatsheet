// @start
class Solution {
    public boolean isValidBST(TreeNode root) {
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE); // long: node values can be Integer.MIN/MAX
    }

    private boolean check(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false; // strict: equal values are invalid
        return check(node.left, low, node.val) && check(node.right, node.val, high);
    }
}
// @end
