import java.util.List;

public class Test {
    static List<Integer> removed(int[] values, int n) {
        return DS.listToArray(new Solution().removeNthFromEnd(DS.buildList(values), n));
    }

    public static void main(String[] args) {
        Check.eq(List.of(1, 2, 3, 5), removed(new int[] {1, 2, 3, 4, 5}, 2));
        Check.eq(List.of(), removed(new int[] {1}, 1)); // only node
        Check.eq(List.of(1), removed(new int[] {1, 2}, 1)); // remove tail
        Check.eq(List.of(2), removed(new int[] {1, 2}, 2)); // remove head
        Check.eq(List.of(2, 3, 4, 5), removed(new int[] {1, 2, 3, 4, 5}, 5)); // n == length
        Check.eq(List.of(1, 2, 3, 4), removed(new int[] {1, 2, 3, 4, 5}, 1));
        Check.eq(List.of(7, 7), removed(new int[] {7, 7, 7}, 2)); // duplicates
        System.out.println("ok");
    }
}
