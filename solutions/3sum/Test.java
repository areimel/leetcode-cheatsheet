import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Test {
    // Sort each triplet, then sort the list of triplets, so answer order doesn't matter.
    static List<String> norm(List<List<Integer>> triplets) {
        List<String> out = new ArrayList<>();
        for (List<Integer> t : triplets) {
            List<Integer> copy = new ArrayList<>(t);
            Collections.sort(copy);
            out.add(copy.toString());
        }
        Collections.sort(out);
        return out;
    }

    static List<String> exp(String... triplets) {
        List<String> out = new ArrayList<>(List.of(triplets));
        Collections.sort(out);
        return out;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(exp("[-1, -1, 2]", "[-1, 0, 1]"), norm(s.threeSum(new int[] {-1, 0, 1, 2, -1, -4})));
        Check.eq(exp(), norm(s.threeSum(new int[] {0, 1, 1})));
        Check.eq(exp("[0, 0, 0]"), norm(s.threeSum(new int[] {0, 0, 0})));
        Check.eq(exp("[0, 0, 0]"), norm(s.threeSum(new int[] {0, 0, 0, 0, 0}))); // many duplicates, one triplet
        Check.eq(exp(), norm(s.threeSum(new int[] {})));
        Check.eq(exp(), norm(s.threeSum(new int[] {1, 2})));
        Check.eq(exp("[-2, 0, 2]", "[-2, 1, 1]"), norm(s.threeSum(new int[] {-2, 0, 1, 1, 2})));
        Check.eq(exp("[-2, 0, 2]"), norm(s.threeSum(new int[] {-2, -2, 0, 0, 2, 2}))); // no repeated triplets
        Check.eq(exp(), norm(s.threeSum(new int[] {1, 2, 3}))); // all positive
        Check.eq(
            exp("[-4, -2, 6]", "[-4, 0, 4]", "[-4, 1, 3]", "[-4, 2, 2]", "[-2, -2, 4]", "[-2, 0, 2]"),
            norm(s.threeSum(new int[] {-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6})));
        int[] nums = {3, -1, 0, 1};
        s.threeSum(nums);
        Check.eq(new int[] {3, -1, 0, 1}, nums); // input not mutated
        System.out.println("ok");
    }
}
