// @start
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        int[] nums = candidates.clone();
        Arrays.sort(nums); // sorted lets us stop early
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, int start, int remaining, List<Integer> path, List<List<Integer>> res) {
        if (remaining == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < nums.length; i++) {
            if (nums[i] > remaining) break; // prune: this and every later number is too big
            path.add(nums[i]); // choose
            backtrack(nums, i, remaining - nums[i], path, res); // explore: i, not i + 1, allows reuse
            path.remove(path.size() - 1); // un-choose
        }
    }
}
// @end
