from ds import build_tree
from solution import lowest_common_ancestor


def find(root, val):
    if root is None:
        return None
    if root.val == val:
        return root
    return find(root.left, val) or find(root.right, val)


def lca_val(values, p, q):
    root = build_tree(values)
    result = lowest_common_ancestor(root, find(root, p), find(root, q))
    assert result is find(root, result.val)  # a real node of this tree
    return result.val


big = [3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]
assert lca_val(big, 5, 1) == 3  # targets on opposite sides
assert lca_val(big, 5, 4) == 5  # one target is the ancestor of the other
assert lca_val(big, 6, 4) == 5  # both deep in the same subtree
assert lca_val(big, 7, 4) == 2
assert lca_val(big, 7, 8) == 3
assert lca_val(big, 3, 8) == 3  # root is a target
assert lca_val([1, 2], 1, 2) == 1
assert lca_val([1, 2, None, 3], 3, 2) == 2  # skewed
assert lca_val([1, None, 2, None, 3], 3, 1) == 1
assert lca_val([-1, -2, -3], -2, -3) == -1  # negatives
assert lca_val([0, 0, 1], 0, 1) == 0
print("ok")
