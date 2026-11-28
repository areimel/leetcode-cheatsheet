// @start
class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1; // search the inclusive range [lo, hi]
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = mid + 1; // target is strictly right of mid
            else hi = mid - 1; // target is strictly left of mid
        }
        return -1;
    }
}
// @end
