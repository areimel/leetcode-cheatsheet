from typing import Optional

from ds import ListNode

# @start
def has_cycle(head: Optional[ListNode]) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next  # fast moves two steps per slow step
        if slow is fast:  # compare nodes, not values
            return True
    return False
# @end
