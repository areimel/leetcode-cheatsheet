from ds import build_tree
from solution import max_depth

assert max_depth(build_tree([3, 9, 20, None, None, 15, 7])) == 3
assert max_depth(build_tree([1, None, 2])) == 2
assert max_depth(build_tree([])) == 0  # empty tree
assert max_depth(build_tree([1])) == 1  # single node
assert max_depth(build_tree([1, 2, None, 3, None, 4])) == 4  # left-skewed
assert max_depth(build_tree([1, None, 2, None, 3, None, 4, None, 5])) == 5  # right-skewed
assert max_depth(build_tree([1, 2, 3, 4, None, None, None, 5])) == 4  # deep side is not the root's right
print("ok")
