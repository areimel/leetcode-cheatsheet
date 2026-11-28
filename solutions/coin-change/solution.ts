// @start
export function coinChange(coins: number[], amount: number): number {
	const INF = amount + 1; // larger than any real answer
	const dp: number[] = new Array(amount + 1).fill(INF); // dp[a] = fewest coins that make amount a
	dp[0] = 0;
	for (let a = 1; a <= amount; a++) {
		for (const coin of coins) {
			if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
		}
	}
	return dp[amount] === INF ? -1 : dp[amount];
}
// @end
