from ds import TreeNode
# @start
def invert_tree(root: TreeNode | None) -> TreeNode | None:
    if root is None:
        return None
    # Trust the recursion: invert each subtree, then swap them.
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root
# @end
