from ds import TreeNode
# @start
from collections import deque


def level_order(root: TreeNode | None) -> list[list[int]]:
    result = []
    queue = deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):  # freeze the size: exactly one level
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result
# @end
