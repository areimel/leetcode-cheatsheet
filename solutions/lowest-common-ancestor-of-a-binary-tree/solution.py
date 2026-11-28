from ds import TreeNode

# @start
def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:
    if root is None or root is p or root is q:
        return root  # hit a target (or ran off the tree): report it upward
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root  # one target on each side: this node is the split point
    return left or right  # both in one subtree (or neither): pass that result up
# @end
