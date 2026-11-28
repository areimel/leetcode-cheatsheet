from solution import merge

assert merge([[1, 3], [2, 6], [8, 10], [15, 18]]) == [[1, 6], [8, 10], [15, 18]]
assert merge([[1, 4], [4, 5]]) == [[1, 5]]  # touching intervals merge
assert merge([[1, 10], [2, 3], [4, 5]]) == [[1, 10]]  # contained intervals
assert merge([[8, 10], [1, 3], [15, 18], [2, 6]]) == [[1, 6], [8, 10], [15, 18]]  # unsorted
assert merge([[5, 6]]) == [[5, 6]]  # single interval
assert merge([[1, 2], [3, 4]]) == [[1, 2], [3, 4]]  # disjoint, nothing merges
assert merge([[0, 0], [0, 0]]) == [[0, 0]]  # identical points
assert merge([[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]) == [[1, 10]]  # one swallows all
print("ok")
