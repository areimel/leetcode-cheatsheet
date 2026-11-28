import java.util.Arrays;

public class Test {
    static int[] top(Solution s, int[] nums, int k) {
        int[] r = s.topKFrequent(nums, k);
        Arrays.sort(r);
        return r;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(new int[] {1, 2}, top(s, new int[] {1, 1, 1, 2, 2, 3}, 2));
        Check.eq(new int[] {1}, top(s, new int[] {1}, 1)); // single element
        Check.eq(new int[] {-2}, top(s, new int[] {-1, -1, -2, -2, -2, 3}, 1)); // negatives
        Check.eq(new int[] {4, 5, 6}, top(s, new int[] {4, 4, 4, 5, 5, 6}, 3)); // k equals distinct count
        Check.eq(new int[] {3, 4}, top(s, new int[] {1, 2, 2, 3, 3, 3, 4, 4, 4, 4}, 2)); // varied frequencies
        Check.eq(new int[] {7}, top(s, new int[] {7, 7, 7, 7}, 1)); // all same
        Check.eq(new int[] {3, 5}, top(s, new int[] {5, 3, 5, 3, 5, 1}, 2)); // tied lower bucket skipped
        System.out.println("ok");
    }
}
