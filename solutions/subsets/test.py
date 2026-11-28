from solution import subsets


def norm(lists):
    return sorted(sorted(x) for x in lists)


assert norm(subsets([1, 2, 3])) == norm([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]])
assert norm(subsets([0])) == [[], [0]]  # single element
assert norm(subsets([])) == [[]]  # empty input: only the empty subset
assert norm(subsets([-1, 5])) == norm([[], [-1], [5], [-1, 5]])  # negatives
assert len(subsets(list(range(10)))) == 1024  # 2^n, no duplicates
assert len({tuple(s) for s in subsets(list(range(10)))}) == 1024
print("ok")
