# @start
def max_profit(prices: list[int]) -> int:
    lowest = float("inf")  # cheapest price seen so far
    best = 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)  # sell today, bought at the lowest
    return best
# @end
