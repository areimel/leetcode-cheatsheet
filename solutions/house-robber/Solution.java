// @start
class Solution {
    public int rob(int[] nums) {
        int twoBack = 0, oneBack = 0; // best loot up to i-2 and up to i-1
        for (int money : nums) {
            int best = Math.max(oneBack, twoBack + money);
            twoBack = oneBack;
            oneBack = best;
        }
        return oneBack;
    }
}
// @end
