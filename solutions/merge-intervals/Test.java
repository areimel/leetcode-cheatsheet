public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(new int[][] {{1, 6}, {8, 10}, {15, 18}}, s.merge(new int[][] {{1, 3}, {2, 6}, {8, 10}, {15, 18}}));
        Check.eq(new int[][] {{1, 5}}, s.merge(new int[][] {{1, 4}, {4, 5}})); // touching intervals merge
        Check.eq(new int[][] {{1, 10}}, s.merge(new int[][] {{1, 10}, {2, 3}, {4, 5}})); // contained intervals
        Check.eq(new int[][] {{1, 6}, {8, 10}, {15, 18}}, s.merge(new int[][] {{8, 10}, {1, 3}, {15, 18}, {2, 6}})); // unsorted
        Check.eq(new int[][] {{5, 6}}, s.merge(new int[][] {{5, 6}})); // single interval
        Check.eq(new int[][] {{1, 2}, {3, 4}}, s.merge(new int[][] {{1, 2}, {3, 4}})); // disjoint
        Check.eq(new int[][] {{0, 0}}, s.merge(new int[][] {{0, 0}, {0, 0}})); // identical points
        Check.eq(new int[][] {{1, 10}}, s.merge(new int[][] {{2, 3}, {4, 5}, {6, 7}, {8, 9}, {1, 10}})); // one swallows all
        System.out.println("ok");
    }
}
