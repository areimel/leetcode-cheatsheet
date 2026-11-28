public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(new int[] {24, 12, 8, 6}, s.productExceptSelf(new int[] {1, 2, 3, 4}));
        Check.eq(new int[] {0, 0, 9, 0, 0}, s.productExceptSelf(new int[] {-1, 1, 0, -3, 3})); // one zero
        Check.eq(new int[] {0, 0, 0}, s.productExceptSelf(new int[] {0, 0, 2})); // two zeros
        Check.eq(new int[] {3, 2}, s.productExceptSelf(new int[] {2, 3})); // minimum length
        Check.eq(new int[] {-12, -8, 6}, s.productExceptSelf(new int[] {-2, -3, 4})); // negatives
        Check.eq(new int[] {1, 1, 1}, s.productExceptSelf(new int[] {1, 1, 1}));
        Check.eq(new int[] {20, 0, 0}, s.productExceptSelf(new int[] {0, 4, 5})); // zero at the front
        System.out.println("ok");
    }
}
