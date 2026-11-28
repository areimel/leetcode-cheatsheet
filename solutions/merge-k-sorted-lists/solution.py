from ds import ListNode

# @start
import heapq


def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    # (value, list index, node): the index breaks ties so nodes are never compared
    heap = [(head.val, i, head) for i, head in enumerate(lists) if head]
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
# @end
