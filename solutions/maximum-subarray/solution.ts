// @start
export function maxSubArray(nums: number[]): number {
	let best = nums[0];
	let cur = nums[0]; // best sum of a subarray ending at i
	for (let i = 1; i < nums.length; i++) {
		cur = Math.max(nums[i], cur + nums[i]); // extend the previous subarray, or restart here
		best = Math.max(best, cur);
	}
	return best;
}
// @end
