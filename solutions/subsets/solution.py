# @start
def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []

    def backtrack(start: int) -> None:
        res.append(path[:])  # every path is a valid subset
        for i in range(start, len(nums)):
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore: only look right, so no repeats
            path.pop()  # un-choose

    backtrack(0)
    return res
# @end
