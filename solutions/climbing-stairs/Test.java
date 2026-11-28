public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(1, s.climbStairs(1)); // smallest input
        Check.eq(2, s.climbStairs(2));
        Check.eq(3, s.climbStairs(3));
        Check.eq(5, s.climbStairs(4));
        Check.eq(8, s.climbStairs(5));
        Check.eq(89, s.climbStairs(10));
        Check.eq(1836311903, s.climbStairs(45)); // largest allowed n, fits in int
        System.out.println("ok");
    }
}
