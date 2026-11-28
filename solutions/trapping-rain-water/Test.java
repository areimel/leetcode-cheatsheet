public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(6, s.trap(new int[] {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}));
        Check.eq(9, s.trap(new int[] {4, 2, 0, 3, 2, 5}));
        Check.eq(0, s.trap(new int[] {}));
        Check.eq(0, s.trap(new int[] {5}));
        Check.eq(0, s.trap(new int[] {3, 3}));
        Check.eq(0, s.trap(new int[] {1, 2, 3, 4, 5})); // ascending: nothing holds water
        Check.eq(0, s.trap(new int[] {5, 4, 3, 2, 1})); // descending
        Check.eq(5, s.trap(new int[] {5, 0, 5}));
        Check.eq(2, s.trap(new int[] {2, 0, 2}));
        Check.eq(10, s.trap(new int[] {3, 0, 0, 2, 0, 4}));
        System.out.println("ok");
    }
}
