# @start
from bisect import bisect_left


def length_of_lis(nums: list[int]) -> int:
    tails = []  # tails[k] = smallest tail of any increasing subsequence of length k + 1
    for num in nums:
        i = bisect_left(tails, num)  # first tail >= num (strict increase)
        if i == len(tails):
            tails.append(num)
        else:
            tails[i] = num
    return len(tails)
# @end
