from ds import TreeNode
# @start
def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    # Depth = this node + the deeper of the two subtrees.
    return 1 + max(max_depth(root.left), max_depth(root.right))
# @end
