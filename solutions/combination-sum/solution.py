# @start
def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    candidates = sorted(candidates)  # sorted lets us stop early
    res, path = [], []

    def backtrack(start: int, remaining: int) -> None:
        if remaining == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break  # prune: this and every later number is too big
            path.append(candidates[i])  # choose
            backtrack(i, remaining - candidates[i])  # explore: i, not i + 1, allows reuse
            path.pop()  # un-choose

    backtrack(0, target)
    return res
# @end
