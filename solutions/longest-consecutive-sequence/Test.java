public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(4, s.longestConsecutive(new int[] {100, 4, 200, 1, 3, 2}));
        Check.eq(9, s.longestConsecutive(new int[] {0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));
        Check.eq(0, s.longestConsecutive(new int[] {})); // empty
        Check.eq(1, s.longestConsecutive(new int[] {5})); // single element
        Check.eq(1, s.longestConsecutive(new int[] {1, 1, 1})); // duplicates only
        Check.eq(5, s.longestConsecutive(new int[] {-3, -2, -1, 0, 1})); // negatives
        Check.eq(1, s.longestConsecutive(new int[] {1, 3, 5, 7})); // no runs
        Check.eq(3, s.longestConsecutive(new int[] {1, 2, 0, 1})); // duplicate inside a run
        System.out.println("ok");
    }
}
