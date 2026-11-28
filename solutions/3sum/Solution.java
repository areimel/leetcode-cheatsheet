// @start
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<List<Integer>> result = new ArrayList<>();
        for (int i = 0; i < sorted.length - 2; i++) {
            if (sorted[i] > 0) break; // smallest is positive, so no triplet can sum to 0
            if (i > 0 && sorted[i] == sorted[i - 1]) continue; // same first number as last time
            int left = i + 1, right = sorted.length - 1;
            while (left < right) {
                int total = sorted[i] + sorted[left] + sorted[right];
                if (total < 0) {
                    left++;
                } else if (total > 0) {
                    right--;
                } else {
                    result.add(Arrays.asList(sorted[i], sorted[left], sorted[right]));
                    left++;
                    right--;
                    while (left < right && sorted[left] == sorted[left - 1]) left++; // skip duplicate second numbers
                }
            }
        }
        return result;
    }
}
// @end
