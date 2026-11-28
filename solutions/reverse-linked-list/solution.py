from typing import Optional

from ds import ListNode

# @start
def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next  # flip the arrow, step forward
    return prev
# @end
