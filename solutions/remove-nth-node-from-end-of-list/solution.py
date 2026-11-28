from typing import Optional

from ds import ListNode

# @start
def remove_nth_from_end(head: Optional[ListNode], n: int) -> Optional[ListNode]:
    dummy = ListNode(0, head)  # so removing the head is not a special case
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next  # open a gap of n nodes
    while fast.next:
        fast = fast.next
        slow = slow.next  # slow stops just before the target
    slow.next = slow.next.next
    return dummy.next
# @end
