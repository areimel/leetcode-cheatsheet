from solution import Node, clone_graph


def build(adj):
    """LeetCode adjacency list (node i is adj[i-1], values 1..n) -> node 1."""
    if not adj:
        return None
    nodes = [Node(i + 1) for i in range(len(adj))]
    for i, nbs in enumerate(adj):
        nodes[i].neighbors = [nodes[j - 1] for j in nbs]
    return nodes[0]


def reachable(start):
    seen, stack = {start}, [start]
    while stack:
        cur = stack.pop()
        for nb in cur.neighbors:
            if nb not in seen:
                seen.add(nb)
                stack.append(nb)
    return seen


def to_adj(start):
    nodes = sorted(reachable(start), key=lambda n: n.val)
    return [[nb.val for nb in n.neighbors] for n in nodes]


def check(adj):
    original = build(adj)
    copy = clone_graph(original)
    if original is None:
        assert copy is None
        return
    assert copy is not None
    assert to_adj(copy) == adj  # same structure and values
    # deep copy: no node object is shared
    assert not (reachable(original) & reachable(copy))
    assert len(reachable(copy)) == len(adj)
    # mutating the copy must not affect the original
    copy.val = 999
    copy.neighbors.clear()
    assert to_adj(original) == adj


check([[2, 4], [1, 3], [2, 4], [1, 3]])  # 4-cycle
check([[]])  # single node, no neighbors
check([])  # empty graph
check([[2], [1]])  # two nodes
check([[2, 3], [1, 3], [1, 2]])  # triangle
check([[2], [1, 3], [2, 4], [3]])  # path
check([[2, 3, 4], [1], [1], [1]])  # star
print("ok")
