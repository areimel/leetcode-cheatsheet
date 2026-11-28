# @start
def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for num in values:
        if num - 1 in values:  # not the start of a run; skip it
            continue
        end = num
        while end + 1 in values:
            end += 1
        best = max(best, end - num + 1)
    return best
# @end
