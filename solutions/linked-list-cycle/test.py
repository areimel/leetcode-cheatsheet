from ds import ListNode, build_list
from solution import has_cycle


def with_cycle(values, pos):
    """Build a list, then point the tail at index pos (-1 = no cycle)."""
    head = build_list(values)
    if pos >= 0:
        nodes, node = [], head
        while node:
            nodes.append(node)
            node = node.next
        nodes[-1].next = nodes[pos]
    return head


assert has_cycle(with_cycle([3, 2, 0, -4], 1)) is True
assert has_cycle(with_cycle([1, 2], 0)) is True  # tail points at head
assert has_cycle(with_cycle([1], 0)) is True  # single node pointing at itself
assert has_cycle(with_cycle([1], -1)) is False  # single node, no cycle
assert has_cycle(None) is False  # empty list
assert has_cycle(with_cycle([1, 2, 3, 4, 5], -1)) is False
assert has_cycle(with_cycle([1, 1, 1, 1], -1)) is False  # equal values are not a cycle
assert has_cycle(with_cycle([1, 1, 1, 1], 3)) is True  # cycle of length 1 at the end
print("ok")
