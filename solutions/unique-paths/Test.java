public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(28, s.uniquePaths(3, 7));
        Check.eq(3, s.uniquePaths(3, 2));
        Check.eq(1, s.uniquePaths(1, 1)); // already at the goal
        Check.eq(1, s.uniquePaths(1, 5)); // single row
        Check.eq(1, s.uniquePaths(5, 1)); // single column
        Check.eq(6, s.uniquePaths(3, 3));
        Check.eq(s.uniquePaths(3, 7), s.uniquePaths(7, 3)); // symmetric
        Check.eq(193536720, s.uniquePaths(23, 12)); // large; fits in 32-bit int
        System.out.println("ok");
    }
}
