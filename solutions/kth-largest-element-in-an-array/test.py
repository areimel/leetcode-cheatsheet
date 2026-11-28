from solution import find_kth_largest

assert find_kth_largest([3, 2, 1, 5, 6, 4], 2) == 5
assert find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 4  # duplicates count separately
assert find_kth_largest([1], 1) == 1  # single element
assert find_kth_largest([-1, -1], 2) == -1  # all equal, negatives
assert find_kth_largest([-5, -2, -9], 1) == -2  # k = 1 is the max
assert find_kth_largest([7, 6, 5, 4], 4) == 4  # k = n is the min
assert find_kth_largest([5, 5, 5, 1], 3) == 5
print("ok")
