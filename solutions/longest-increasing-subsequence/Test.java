public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(4, s.lengthOfLIS(new int[] {10, 9, 2, 5, 3, 7, 101, 18})); // 2, 3, 7, 18
        Check.eq(4, s.lengthOfLIS(new int[] {0, 1, 0, 3, 2, 3}));
        Check.eq(1, s.lengthOfLIS(new int[] {7, 7, 7, 7, 7})); // duplicates: strictly increasing
        Check.eq(1, s.lengthOfLIS(new int[] {1}));
        Check.eq(1, s.lengthOfLIS(new int[] {5, 4, 3, 2, 1})); // decreasing
        Check.eq(5, s.lengthOfLIS(new int[] {1, 2, 3, 4, 5})); // already increasing
        Check.eq(3, s.lengthOfLIS(new int[] {1, 3, 3, 4})); // equal neighbours not both counted
        Check.eq(3, s.lengthOfLIS(new int[] {-2, -1, -3, 0})); // negatives
        Check.eq(3, s.lengthOfLIS(new int[] {4, 10, 4, 3, 8, 9}));
        System.out.println("ok");
    }
}
