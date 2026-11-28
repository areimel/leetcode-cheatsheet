public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        // Each call gets a fresh literal because the solution mutates the grid.
        Check.eq(4, s.orangesRotting(new int[][] {{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));
        Check.eq(-1, s.orangesRotting(new int[][] {{2, 1, 1}, {0, 1, 1}, {1, 0, 1}})); // bottom-left is unreachable
        Check.eq(0, s.orangesRotting(new int[][] {{0, 2}})); // nothing fresh
        Check.eq(0, s.orangesRotting(new int[][] {{0}})); // empty cells only
        Check.eq(-1, s.orangesRotting(new int[][] {{1}})); // fresh but no rotten source
        Check.eq(0, s.orangesRotting(new int[][] {{2, 2}, {2, 2}})); // all rotten already
        Check.eq(1, s.orangesRotting(new int[][] {{1, 2}}));
        Check.eq(4, s.orangesRotting(new int[][] {{2, 1, 1, 1, 1}})); // a long line
        Check.eq(-1, s.orangesRotting(new int[][] {{2, 1, 0, 1}})); // blocked by an empty cell
        Check.eq(1, s.orangesRotting(new int[][] {{2, 1, 1, 2}})); // multi-source: two sources meet in the middle
        Check.eq(2, s.orangesRotting(new int[][] {{2, 1, 1, 1, 1, 2}})); // multi-source again
        System.out.println("ok");
    }
}
