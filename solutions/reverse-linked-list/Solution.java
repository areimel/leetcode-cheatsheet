// @start
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        while (head != null) {
            ListNode next = head.next; // save before overwriting
            head.next = prev; // flip the arrow
            prev = head;
            head = next;
        }
        return prev;
    }
}
// @end
