// @start
class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length]; // tails[k] = smallest tail of any increasing subsequence of length k + 1
        int size = 0;
        for (int num : nums) {
            int lo = 0, hi = size;
            while (lo < hi) { // first index with tails[i] >= num (strict increase)
                int mid = (lo + hi) >>> 1;
                if (tails[mid] < num) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = num;
            if (lo == size) size++;
        }
        return size;
    }
}
// @end
