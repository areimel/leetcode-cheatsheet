from solution import unique_paths

assert unique_paths(3, 7) == 28
assert unique_paths(3, 2) == 3
assert unique_paths(1, 1) == 1  # already at the goal
assert unique_paths(1, 5) == 1  # single row
assert unique_paths(5, 1) == 1  # single column
assert unique_paths(3, 3) == 6
assert unique_paths(7, 3) == unique_paths(3, 7)  # symmetric
assert unique_paths(23, 12) == 193536720  # large; fits in 32-bit int
print("ok")
