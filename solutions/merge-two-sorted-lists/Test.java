import java.util.List;

public class Test {
    static List<Integer> merged(int[] a, int[] b) {
        return DS.listToArray(new Solution().mergeTwoLists(DS.buildList(a), DS.buildList(b)));
    }

    public static void main(String[] args) {
        Check.eq(List.of(1, 1, 2, 3, 4, 4), merged(new int[] {1, 2, 4}, new int[] {1, 3, 4}));
        Check.eq(List.of(), merged(new int[] {}, new int[] {})); // both empty
        Check.eq(List.of(0), merged(new int[] {}, new int[] {0})); // one empty
        Check.eq(List.of(5), merged(new int[] {5}, new int[] {}));
        Check.eq(List.of(1, 2, 3, 4, 5, 6), merged(new int[] {1, 2, 3}, new int[] {4, 5, 6})); // one list exhausted first
        Check.eq(List.of(1, 2, 3, 4, 5, 6), merged(new int[] {4, 5, 6}, new int[] {1, 2, 3}));
        Check.eq(List.of(-3, -2, -1, 2, 2, 2), merged(new int[] {-3, -1, 2}, new int[] {-2, 2, 2})); // negatives, duplicates
        System.out.println("ok");
    }
}
