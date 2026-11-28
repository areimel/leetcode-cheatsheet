from solution import top_k_frequent


def top(nums, k):
    return sorted(top_k_frequent(nums, k))


assert top([1, 1, 1, 2, 2, 3], 2) == [1, 2]
assert top([1], 1) == [1]  # single element
assert top([-1, -1, -2, -2, -2, 3], 1) == [-2]  # negatives
assert top([4, 4, 4, 5, 5, 6], 3) == [4, 5, 6]  # k equals distinct count
assert top([1, 2, 2, 3, 3, 3, 4, 4, 4, 4], 2) == [3, 4]  # varied frequencies
assert top([7, 7, 7, 7], 1) == [7]  # all same
assert top([5, 3, 5, 3, 5, 1], 2) == [3, 5]  # tied lower bucket skipped
print("ok")
