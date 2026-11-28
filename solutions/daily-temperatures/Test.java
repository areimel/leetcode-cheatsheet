public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(new int[] {1, 1, 4, 2, 1, 1, 0, 0}, s.dailyTemperatures(new int[] {73, 74, 75, 71, 69, 72, 76, 73}));
        Check.eq(new int[] {1, 1, 1, 0}, s.dailyTemperatures(new int[] {30, 40, 50, 60}));
        Check.eq(new int[] {1, 1, 0}, s.dailyTemperatures(new int[] {30, 60, 90}));
        Check.eq(new int[] {0, 0, 0}, s.dailyTemperatures(new int[] {90, 80, 70})); // strictly decreasing
        Check.eq(new int[] {0, 0, 0}, s.dailyTemperatures(new int[] {50, 50, 50})); // equal is not warmer
        Check.eq(new int[] {3, 2, 1, 0}, s.dailyTemperatures(new int[] {60, 50, 50, 70})); // equal temps both wait
        Check.eq(new int[] {0}, s.dailyTemperatures(new int[] {55}));
        Check.eq(new int[] {}, s.dailyTemperatures(new int[] {}));
        System.out.println("ok");
    }
}
