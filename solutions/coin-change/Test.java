public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(3, s.coinChange(new int[] {1, 2, 5}, 11)); // 5 + 5 + 1
        Check.eq(-1, s.coinChange(new int[] {2}, 3)); // unreachable
        Check.eq(0, s.coinChange(new int[] {1}, 0)); // amount 0 needs no coins
        Check.eq(0, s.coinChange(new int[] {2}, 0));
        Check.eq(2, s.coinChange(new int[] {1, 3, 4}, 6)); // 3 + 3; greedy (4 + 1 + 1) gives 3
        Check.eq(-1, s.coinChange(new int[] {5, 10}, 3)); // every coin larger than amount
        Check.eq(20, s.coinChange(new int[] {186, 419, 83, 408}, 6249));
        Check.eq(2, s.coinChange(new int[] {2, 5}, 7));
        System.out.println("ok");
    }
}
