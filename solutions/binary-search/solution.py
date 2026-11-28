# @start
def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1  # search the inclusive range [lo, hi]
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1  # target is strictly right of mid
        else:
            hi = mid - 1  # target is strictly left of mid
    return -1
# @end
