from solution import oranges_rotting

# Each call gets a fresh literal because the solution mutates the grid.
assert oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]) == 4
assert oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]) == -1  # bottom-left is unreachable
assert oranges_rotting([[0, 2]]) == 0  # nothing fresh
assert oranges_rotting([[0]]) == 0  # empty cells only
assert oranges_rotting([[1]]) == -1  # fresh but no rotten source
assert oranges_rotting([[2, 2], [2, 2]]) == 0  # all rotten already
assert oranges_rotting([[1, 2]]) == 1
assert oranges_rotting([[2, 1, 1, 1, 1]]) == 4  # a long line
assert oranges_rotting([[2, 1, 0, 1]]) == -1  # blocked by an empty cell
assert oranges_rotting([[2, 1, 1, 2]]) == 1  # multi-source: two sources meet in the middle
assert oranges_rotting([[2, 1, 1, 1, 1, 2]]) == 2  # multi-source again
print("ok")
