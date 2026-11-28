from solution import combination_sum


def norm(lists):
    return sorted(sorted(x) for x in lists)


assert norm(combination_sum([2, 3, 6, 7], 7)) == norm([[2, 2, 3], [7]])
assert norm(combination_sum([2, 3, 5], 8)) == norm([[2, 2, 2, 2], [2, 3, 3], [3, 5]])
assert combination_sum([2], 1) == []  # no way to reach target
assert norm(combination_sum([2], 4)) == [[2, 2]]  # reuse the same number
assert norm(combination_sum([1], 3)) == [[1, 1, 1]]  # single candidate, deep recursion
assert norm(combination_sum([7, 3, 2], 7)) == norm([[2, 2, 3], [7]])  # unsorted input
# [2,3] and [3,2] must not both appear
assert len(combination_sum([2, 3, 5], 10)) == 4
assert norm(combination_sum([2, 3, 5], 10)) == norm([[2, 2, 2, 2, 2], [2, 2, 3, 3], [2, 3, 5], [5, 5]])
print("ok")
