// @start
import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int inf = amount + 1; // larger than any real answer
        int[] dp = new int[amount + 1]; // dp[a] = fewest coins that make amount a
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
            }
        }
        return dp[amount] == inf ? -1 : dp[amount];
    }
}
// @end
