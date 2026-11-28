public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(49, s.maxArea(new int[] {1, 8, 6, 2, 5, 4, 8, 3, 7}));
        Check.eq(1, s.maxArea(new int[] {1, 1}));
        Check.eq(0, s.maxArea(new int[] {0, 0})); // zero heights
        Check.eq(16, s.maxArea(new int[] {4, 3, 2, 1, 4})); // best pair is the two ends
        Check.eq(2, s.maxArea(new int[] {1, 2, 1}));
        Check.eq(4, s.maxArea(new int[] {1, 2, 4, 3})); // best pair is in the middle
        Check.eq(15, s.maxArea(new int[] {5, 5, 5, 5})); // ties
        Check.eq(17, s.maxArea(new int[] {2, 3, 4, 5, 18, 17, 6}));
        System.out.println("ok");
    }
}
