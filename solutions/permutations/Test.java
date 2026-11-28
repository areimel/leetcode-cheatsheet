import java.util.*;

public class Test {
    static List<String> exact(List<List<Integer>> lists) {
        List<String> out = new ArrayList<>();
        for (List<Integer> l : lists) out.add(l.toString());
        Collections.sort(out);
        return out;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(List.of("[1, 2, 3]", "[1, 3, 2]", "[2, 1, 3]", "[2, 3, 1]", "[3, 1, 2]", "[3, 2, 1]"),
                exact(s.permute(new int[] {1, 2, 3})));
        Check.eq(List.of("[0, 1]", "[1, 0]"), exact(s.permute(new int[] {0, 1})));
        Check.eq(List.of("[1]"), exact(s.permute(new int[] {1}))); // single element
        Check.eq(List.of("[-1, 0]", "[0, -1]"), exact(s.permute(new int[] {-1, 0}))); // negatives
        List<String> five = exact(s.permute(new int[] {1, 2, 3, 4, 5}));
        Check.eq(120, five.size()); // n!
        Check.eq(120, new HashSet<>(five).size()); // no duplicates
        System.out.println("ok");
    }
}
