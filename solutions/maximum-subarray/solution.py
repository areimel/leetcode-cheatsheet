# @start
def max_sub_array(nums: list[int]) -> int:
    best = cur = nums[0]  # cur = best sum of a subarray ending at i
    for i in range(1, len(nums)):  # nums[1:] would copy the list: O(n) space
        cur = max(nums[i], cur + nums[i])  # extend the previous subarray, or restart here
        best = max(best, cur)
    return best
# @end
