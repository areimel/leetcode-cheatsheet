public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.isValidBST(DS.buildTree(2, 1, 3)));
        Check.eq(false, s.isValidBST(DS.buildTree(5, 1, 4, null, null, 3, 6)));
        Check.eq(false, s.isValidBST(DS.buildTree(10, 5, 15, null, null, 6, 20))); // 6 is under 15 but below ancestor 10
        Check.eq(false, s.isValidBST(DS.buildTree(5, 4, 6, null, null, 3, 7))); // 3 is a right-subtree node below root 5
        Check.eq(false, s.isValidBST(DS.buildTree(2, 2, 2))); // equal values
        Check.eq(false, s.isValidBST(DS.buildTree(1, 1))); // equal left child
        Check.eq(false, s.isValidBST(DS.buildTree(2, 2)));
        Check.eq(true, s.isValidBST(null)); // empty tree
        Check.eq(true, s.isValidBST(DS.buildTree(1)));
        Check.eq(true, s.isValidBST(DS.buildTree(3, 1, 5, 0, 2, 4, 6)));
        Check.eq(true, s.isValidBST(DS.buildTree(Integer.MIN_VALUE))); // int min
        Check.eq(true, s.isValidBST(DS.buildTree(Integer.MAX_VALUE))); // int max
        Check.eq(true, s.isValidBST(DS.buildTree(-1, null, 0))); // negatives
        System.out.println("ok");
    }
}
