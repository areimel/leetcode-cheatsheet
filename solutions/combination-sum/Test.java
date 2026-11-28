import java.util.*;

public class Test {
    static List<List<Integer>> norm(List<List<Integer>> lists) {
        List<List<Integer>> out = new ArrayList<>();
        for (List<Integer> l : lists) {
            List<Integer> c = new ArrayList<>(l);
            Collections.sort(c);
            out.add(c);
        }
        out.sort(Comparator.comparing(List::toString));
        return out;
    }

    static List<List<Integer>> lists(int[]... rows) {
        List<List<Integer>> out = new ArrayList<>();
        for (int[] r : rows) {
            List<Integer> l = new ArrayList<>();
            for (int x : r) l.add(x);
            out.add(l);
        }
        return out;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(norm(lists(new int[] {2, 2, 3}, new int[] {7})), norm(s.combinationSum(new int[] {2, 3, 6, 7}, 7)));
        Check.eq(norm(lists(new int[] {2, 2, 2, 2}, new int[] {2, 3, 3}, new int[] {3, 5})),
                norm(s.combinationSum(new int[] {2, 3, 5}, 8)));
        Check.eq(lists(), s.combinationSum(new int[] {2}, 1)); // no way to reach target
        Check.eq(lists(new int[] {2, 2}), norm(s.combinationSum(new int[] {2}, 4))); // reuse the same number
        Check.eq(lists(new int[] {1, 1, 1}), norm(s.combinationSum(new int[] {1}, 3))); // deep recursion
        Check.eq(norm(lists(new int[] {2, 2, 3}, new int[] {7})), norm(s.combinationSum(new int[] {7, 3, 2}, 7))); // unsorted
        // [2,3] and [3,2] must not both appear
        Check.eq(4, s.combinationSum(new int[] {2, 3, 5}, 10).size());
        Check.eq(norm(lists(new int[] {2, 2, 2, 2, 2}, new int[] {2, 2, 3, 3}, new int[] {2, 3, 5}, new int[] {5, 5})),
                norm(s.combinationSum(new int[] {2, 3, 5}, 10)));
        System.out.println("ok");
    }
}
