// @start
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) { // every unused number can go next
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]); // choose
            backtrack(nums, used, path, res); // explore
            path.remove(path.size() - 1); // un-choose
            used[i] = false;
        }
    }
}
// @end
