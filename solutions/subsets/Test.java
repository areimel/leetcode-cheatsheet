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
        Check.eq(norm(lists(new int[] {}, new int[] {1}, new int[] {2}, new int[] {1, 2}, new int[] {3},
                new int[] {1, 3}, new int[] {2, 3}, new int[] {1, 2, 3})), norm(s.subsets(new int[] {1, 2, 3})));
        Check.eq(norm(lists(new int[] {}, new int[] {0})), norm(s.subsets(new int[] {0}))); // single element
        Check.eq(norm(lists(new int[] {})), norm(s.subsets(new int[] {}))); // empty input
        Check.eq(norm(lists(new int[] {}, new int[] {-1}, new int[] {5}, new int[] {-1, 5})),
                norm(s.subsets(new int[] {-1, 5}))); // negatives
        List<List<Integer>> big = s.subsets(new int[] {0, 1, 2, 3, 4, 5, 6, 7, 8, 9});
        Check.eq(1024, big.size()); // 2^n
        Check.eq(1024, new HashSet<>(big).size()); // no duplicates
        System.out.println("ok");
    }
}
