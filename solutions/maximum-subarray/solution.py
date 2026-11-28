# @start
def max_sub_array(nums: list[int]) -> int:
    best = cur = nums[0]  # cur = best sum of a subarray ending at i
    for num in nums[1:]:
        cur = max(num, cur + num)  # extend the previous subarray, or restart here
        best = max(best, cur)
    return best
# @end
