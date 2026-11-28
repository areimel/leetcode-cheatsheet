from ds import build_tree, tree_to_array
from solution import invert_tree


def inv(values):
    return tree_to_array(invert_tree(build_tree(values)))


assert inv([4, 2, 7, 1, 3, 6, 9]) == [4, 7, 2, 9, 6, 3, 1]
assert inv([2, 1, 3]) == [2, 3, 1]
assert inv([]) == []  # empty tree
assert inv([1]) == [1]  # single node
assert inv([1, 2, None, 3]) == [1, None, 2, None, 3]  # left-skewed becomes right-skewed
assert inv([1, None, 2, None, 3]) == [1, 2, None, 3]  # right-skewed becomes left-skewed
assert inv([1, 2, 3, None, 4]) == [1, 3, 2, None, None, 4]  # uneven children
print("ok")
