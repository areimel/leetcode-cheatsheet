import java.util.ArrayList;
import java.util.List;

public class Test {
    /** Build a list, then point the tail at index pos (-1 = no cycle). */
    static ListNode withCycle(int[] values, int pos) {
        ListNode head = DS.buildList(values);
        if (pos >= 0) {
            List<ListNode> nodes = new ArrayList<>();
            for (ListNode node = head; node != null; node = node.next) nodes.add(node);
            nodes.get(nodes.size() - 1).next = nodes.get(pos);
        }
        return head;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.hasCycle(withCycle(new int[] {3, 2, 0, -4}, 1)));
        Check.eq(true, s.hasCycle(withCycle(new int[] {1, 2}, 0))); // tail points at head
        Check.eq(true, s.hasCycle(withCycle(new int[] {1}, 0))); // single node pointing at itself
        Check.eq(false, s.hasCycle(withCycle(new int[] {1}, -1))); // single node, no cycle
        Check.eq(false, s.hasCycle(null)); // empty list
        Check.eq(false, s.hasCycle(withCycle(new int[] {1, 2, 3, 4, 5}, -1)));
        Check.eq(false, s.hasCycle(withCycle(new int[] {1, 1, 1, 1}, -1))); // equal values are not a cycle
        Check.eq(true, s.hasCycle(withCycle(new int[] {1, 1, 1, 1}, 3))); // cycle of length 1 at the end
        System.out.println("ok");
    }
}
