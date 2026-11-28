from solution import longest_consecutive

assert longest_consecutive([100, 4, 200, 1, 3, 2]) == 4
assert longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]) == 9
assert longest_consecutive([]) == 0  # empty
assert longest_consecutive([5]) == 1  # single element
assert longest_consecutive([1, 1, 1]) == 1  # duplicates only
assert longest_consecutive([-3, -2, -1, 0, 1]) == 5  # negatives
assert longest_consecutive([1, 3, 5, 7]) == 1  # no runs
assert longest_consecutive([1, 2, 0, 1]) == 3  # duplicate inside a run
print("ok")
