public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.canFinish(2, new int[][] {{1, 0}}));
        Check.eq(false, s.canFinish(2, new int[][] {{1, 0}, {0, 1}})); // two-course cycle
        Check.eq(false, s.canFinish(1, new int[][] {{0, 0}})); // self-dependency
        Check.eq(true, s.canFinish(1, new int[][] {})); // single course
        Check.eq(true, s.canFinish(5, new int[][] {})); // no prerequisites at all
        Check.eq(false, s.canFinish(4, new int[][] {{1, 0}, {3, 2}, {2, 3}})); // cycle hiding in a disconnected part
        Check.eq(true, s.canFinish(4, new int[][] {{1, 0}, {2, 0}, {3, 1}, {3, 2}})); // diamond, not a cycle
        Check.eq(false, s.canFinish(3, new int[][] {{1, 0}, {2, 1}, {0, 2}})); // three-course cycle
        Check.eq(true, s.canFinish(4, new int[][] {{1, 0}, {2, 1}})); // chain plus an isolated course
        Check.eq(true, s.canFinish(3, new int[][] {{1, 0}, {1, 0}})); // duplicate edge
        System.out.println("ok");
    }
}
