public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(6, s.maxSubArray(new int[] {-2, 1, -3, 4, -1, 2, 1, -5, 4})); // [4, -1, 2, 1]
        Check.eq(1, s.maxSubArray(new int[] {1})); // single element
        Check.eq(23, s.maxSubArray(new int[] {5, 4, -1, 7, 8})); // whole array
        Check.eq(-1, s.maxSubArray(new int[] {-3, -1, -2})); // all negative: best is the largest single element
        Check.eq(-5, s.maxSubArray(new int[] {-5})); // single negative
        Check.eq(-1, s.maxSubArray(new int[] {-2, -1}));
        Check.eq(0, s.maxSubArray(new int[] {0, 0, 0}));
        Check.eq(21, s.maxSubArray(new int[] {8, -19, 5, -4, 20})); // restart after a big dip: [5, -4, 20]
        System.out.println("ok");
    }
}
