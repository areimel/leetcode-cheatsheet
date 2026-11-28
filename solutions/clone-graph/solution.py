from __future__ import annotations
from typing import Optional


class Node:
    def __init__(self, val: int = 0, neighbors: Optional[list[Node]] = None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


# @start
def clone_graph(node: Optional[Node]) -> Optional[Node]:
    if node is None:
        return None
    clones = {node: Node(node.val)}  # old node -> its clone (doubles as visited set)

    def dfs(old: Node) -> None:
        for nb in old.neighbors:
            if nb not in clones:
                clones[nb] = Node(nb.val)
                dfs(nb)
            clones[old].neighbors.append(clones[nb])

    dfs(node)
    return clones[node]
# @end
