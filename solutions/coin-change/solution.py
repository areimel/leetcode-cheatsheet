# @start
def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1  # larger than any real answer
    dp = [0] + [INF] * amount  # dp[a] = fewest coins that make amount a
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] != INF else -1
# @end
