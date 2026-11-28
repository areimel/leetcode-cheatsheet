# @start
def rob(nums: list[int]) -> int:
    two_back, one_back = 0, 0  # best loot up to i-2 and up to i-1
    for money in nums:
        two_back, one_back = one_back, max(one_back, two_back + money)
    return one_back
# @end
