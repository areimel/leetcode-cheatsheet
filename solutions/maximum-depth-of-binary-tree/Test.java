public class Test {
    static int depth(Integer... values) {
        return new Solution().maxDepth(DS.buildTree(values));
    }

    public static void main(String[] args) {
        Check.eq(3, depth(3, 9, 20, null, null, 15, 7));
        Check.eq(2, depth(1, null, 2));
        Check.eq(0, depth()); // empty tree
        Check.eq(1, depth(1)); // single node
        Check.eq(4, depth(1, 2, null, 3, null, 4)); // left-skewed
        Check.eq(5, depth(1, null, 2, null, 3, null, 4, null, 5)); // right-skewed
        Check.eq(4, depth(1, 2, 3, 4, null, null, null, 5)); // deep side is not the root's right
        System.out.println("ok");
    }
}
