from ds import build_tree, tree_to_array
from solution import Codec


def round_trip(values):
    codec = Codec()
    data = codec.serialize(build_tree(values))
    assert isinstance(data, str)
    tree = codec.deserialize(data)
    assert codec.serialize(tree) == data  # stable
    return tree_to_array(tree) if tree else []


cases = [
    [],  # empty
    [1],
    [1, 2, 3, None, None, 4, 5],
    [1, None, 2, None, 3, None, 4],  # right-skewed
    [1, 2, None, 3, None, 4],  # left-skewed
    [-1, -2, -3, None, -4],  # negatives
    [0, 0, 0],  # duplicates and zero
    [1000, -1000, 1000],
    [5, 2, 13, None, None, 7, None, None, 9],
    [10, 20, 30, 40, 50, 60, 70],
]
for case in cases:
    assert round_trip(case) == case, case
print("ok")
