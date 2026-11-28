from ds import build_tree
from solution import level_order

assert level_order(build_tree([3, 9, 20, None, None, 15, 7])) == [[3], [9, 20], [15, 7]]
assert level_order(build_tree([1])) == [[1]]  # single node
assert level_order(build_tree([])) == []  # empty tree
assert level_order(build_tree([1, 2, None, 3, None, 4])) == [[1], [2], [3], [4]]  # left-skewed
assert level_order(build_tree([1, None, 2, None, 3])) == [[1], [2], [3]]  # right-skewed
assert level_order(build_tree([1, 2, 3, 4, None, None, 5])) == [[1], [2, 3], [4, 5]]  # gaps in a level
assert level_order(build_tree([-1, -2, -3])) == [[-1], [-2, -3]]  # negatives
print("ok")
