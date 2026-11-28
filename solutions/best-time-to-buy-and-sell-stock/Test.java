public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(5, s.maxProfit(new int[] {7, 1, 5, 3, 6, 4}));
        Check.eq(0, s.maxProfit(new int[] {7, 6, 4, 3, 1})); // only falls: don't trade
        Check.eq(0, s.maxProfit(new int[] {5})); // single day
        Check.eq(2, s.maxProfit(new int[] {2, 4, 1})); // the later low can't be used to sell earlier
        Check.eq(0, s.maxProfit(new int[] {3, 3, 3})); // flat
        Check.eq(1, s.maxProfit(new int[] {2, 1, 2, 0, 1}));
        Check.eq(9999, s.maxProfit(new int[] {1, 10000}));
        System.out.println("ok");
    }
}
