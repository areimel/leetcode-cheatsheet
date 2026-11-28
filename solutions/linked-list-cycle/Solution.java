// @start
class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next; // fast moves two steps per slow step
            if (slow == fast) return true; // compare nodes, not values
        }
        return false;
    }
}
// @end
