public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(4, s.rob(new int[] {1, 2, 3, 1})); // houses 0 and 2
        Check.eq(12, s.rob(new int[] {2, 7, 9, 3, 1})); // houses 0, 2, 4
        Check.eq(5, s.rob(new int[] {5})); // single house
        Check.eq(2, s.rob(new int[] {2, 1})); // two houses: take the larger
        Check.eq(4, s.rob(new int[] {2, 1, 1, 2})); // skipping two in a row is optimal
        Check.eq(0, s.rob(new int[] {0, 0, 0})); // all zeros
        Check.eq(200, s.rob(new int[] {100, 1, 1, 100}));
        System.out.println("ok");
    }
}
