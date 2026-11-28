from typing import Optional

from ds import ListNode

# @start
def merge_two_lists(list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
    dummy = tail = ListNode()  # dummy head: no special case for the first node
    while list1 and list2:
        if list2.val < list1.val:
            list1, list2 = list2, list1  # keep the smaller node in list1
        tail.next = list1
        tail = list1
        list1 = list1.next
    tail.next = list1 or list2  # splice on whatever remains
    return dummy.next
# @end
