// @start
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head); // so removing the head is not a special case
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next; // open a gap of n nodes
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next; // slow stops just before the target
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}
// @end
