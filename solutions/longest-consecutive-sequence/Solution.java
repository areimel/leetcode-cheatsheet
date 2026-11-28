// @start
import java.util.HashSet;
import java.util.Set;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> values = new HashSet<>();
        for (int num : nums) values.add(num);

        int best = 0;
        for (int num : values) {
            if (values.contains(num - 1)) continue; // not the start of a run; skip it
            int end = num;
            while (values.contains(end + 1)) end++;
            best = Math.max(best, end - num + 1);
        }
        return best;
    }
}
// @end
