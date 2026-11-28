# @start
def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}  # value -> index where we saw it
    for i, num in enumerate(nums):
        if target - num in seen:
            return [seen[target - num], i]
        seen[num] = i
    return []
# @end
