// @start
class Solution {
    public int maxSubArray(int[] nums) {
        int best = nums[0];
        int cur = nums[0]; // best sum of a subarray ending at i
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]); // extend the previous subarray, or restart here
            best = Math.max(best, cur);
        }
        return best;
    }
}
// @end
