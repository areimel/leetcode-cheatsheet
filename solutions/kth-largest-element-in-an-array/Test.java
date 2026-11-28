public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(5, s.findKthLargest(new int[] {3, 2, 1, 5, 6, 4}, 2));
        Check.eq(4, s.findKthLargest(new int[] {3, 2, 3, 1, 2, 4, 5, 5, 6}, 4)); // duplicates count separately
        Check.eq(1, s.findKthLargest(new int[] {1}, 1)); // single element
        Check.eq(-1, s.findKthLargest(new int[] {-1, -1}, 2)); // all equal, negatives
        Check.eq(-2, s.findKthLargest(new int[] {-5, -2, -9}, 1)); // k = 1 is the max
        Check.eq(4, s.findKthLargest(new int[] {7, 6, 5, 4}, 4)); // k = n is the min
        Check.eq(5, s.findKthLargest(new int[] {5, 5, 5, 1}, 3));
        System.out.println("ok");
    }
}
