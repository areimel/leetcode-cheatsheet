import java.util.List;

public class Test {
    static List<Integer> merge(int[]... arrays) {
        ListNode[] lists = new ListNode[arrays.length];
        for (int i = 0; i < arrays.length; i++) lists[i] = DS.buildList(arrays[i]);
        return DS.listToArray(new Solution().mergeKLists(lists));
    }

    public static void main(String[] args) {
        Check.eq(List.of(1, 1, 2, 3, 4, 4, 5, 6), merge(new int[] {1, 4, 5}, new int[] {1, 3, 4}, new int[] {2, 6}));
        Check.eq(List.of(), merge()); // no lists at all
        Check.eq(List.of(), merge(new int[] {})); // one empty list
        Check.eq(List.of(), merge(new int[] {}, new int[] {}, new int[] {}));
        Check.eq(List.of(0, 1, 2), merge(new int[] {}, new int[] {1}, new int[] {}, new int[] {0, 2})); // empty lists mixed in
        Check.eq(List.of(-3, -3, -2, -2, -1, 5), merge(new int[] {-3, -1}, new int[] {-2, -2, 5}, new int[] {-3})); // negatives, duplicates
        Check.eq(List.of(2, 2, 2, 2, 2), merge(new int[] {2, 2, 2}, new int[] {2, 2})); // all equal values
        Check.eq(List.of(1, 2, 3), merge(new int[] {1, 2, 3})); // single list
        Check.eq(List.of(1, 2, 3, 4, 5), merge(new int[] {5}, new int[] {1}, new int[] {4}, new int[] {2}, new int[] {3}));
        System.out.println("ok");
    }
}
