from ds import build_tree
from solution import is_valid_bst

assert is_valid_bst(build_tree([2, 1, 3])) is True
assert is_valid_bst(build_tree([5, 1, 4, None, None, 3, 6])) is False
assert is_valid_bst(build_tree([10, 5, 15, None, None, 6, 20])) is False  # 6 is under 15 but below ancestor 10
assert is_valid_bst(build_tree([5, 4, 6, None, None, 3, 7])) is False  # 3 is a right-subtree node below root 5
assert is_valid_bst(build_tree([2, 2, 2])) is False  # equal values
assert is_valid_bst(build_tree([1, 1])) is False  # equal left child
assert is_valid_bst(build_tree([2, 2])) is False
assert is_valid_bst(build_tree([])) is True  # empty tree
assert is_valid_bst(build_tree([1])) is True
assert is_valid_bst(build_tree([3, 1, 5, 0, 2, 4, 6])) is True
assert is_valid_bst(build_tree([-2147483648])) is True  # int min
assert is_valid_bst(build_tree([2147483647])) is True  # int max
assert is_valid_bst(build_tree([-1, None, 0])) is True  # negatives
print("ok")
