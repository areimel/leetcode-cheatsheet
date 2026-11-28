# @start
def permute(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i in range(len(nums)):  # every unused number can go next
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])  # choose
            backtrack()  # explore
            path.pop()  # un-choose
            used[i] = False

    backtrack()
    return res
# @end
