public class Test {
    static TreeNode find(TreeNode root, int val) {
        if (root == null) return null;
        if (root.val == val) return root;
        TreeNode left = find(root.left, val);
        return left != null ? left : find(root.right, val);
    }

    static int lcaVal(int p, int q, Integer... values) {
        TreeNode root = DS.buildTree(values);
        TreeNode result = new Solution().lowestCommonAncestor(root, find(root, p), find(root, q));
        Check.isTrue(result == find(root, result.val), "result must be a node of the tree");
        return result.val;
    }

    public static void main(String[] args) {
        Integer[] big = {3, 5, 1, 6, 2, 0, 8, null, null, 7, 4};
        Check.eq(3, lcaVal(5, 1, big)); // targets on opposite sides
        Check.eq(5, lcaVal(5, 4, big)); // one target is the ancestor of the other
        Check.eq(5, lcaVal(6, 4, big)); // both deep in the same subtree
        Check.eq(2, lcaVal(7, 4, big));
        Check.eq(3, lcaVal(7, 8, big));
        Check.eq(3, lcaVal(3, 8, big)); // root is a target
        Check.eq(1, lcaVal(1, 2, 1, 2));
        Check.eq(2, lcaVal(3, 2, 1, 2, null, 3)); // skewed
        Check.eq(1, lcaVal(3, 1, 1, null, 2, null, 3));
        Check.eq(-1, lcaVal(-2, -3, -1, -2, -3)); // negatives
        Check.eq(0, lcaVal(0, 1, 0, 0, 1));
        System.out.println("ok");
    }
}
