from solution import permute


def norm(lists):
    return sorted(sorted(x) for x in lists)


def exact(lists):
    return sorted(tuple(x) for x in lists)


assert exact(permute([1, 2, 3])) == [(1, 2, 3), (1, 3, 2), (2, 1, 3), (2, 3, 1), (3, 1, 2), (3, 2, 1)]
assert exact(permute([0, 1])) == [(0, 1), (1, 0)]
assert permute([1]) == [[1]]  # single element
assert exact(permute([-1, 0])) == [(-1, 0), (0, -1)]  # negatives
assert len(permute([1, 2, 3, 4, 5])) == 120  # n!
assert len({tuple(p) for p in permute([1, 2, 3, 4, 5])}) == 120  # no duplicates
assert all(sorted(p) == [1, 2, 3, 4, 5] for p in permute([1, 2, 3, 4, 5]))
print("ok")
