// @start
export function search(nums: number[], target: number): number {
	let lo = 0;
	let hi = nums.length - 1; // search the inclusive range [lo, hi]
	while (lo <= hi) {
		const mid = lo + Math.floor((hi - lo) / 2);
		if (nums[mid] === target) return mid;
		if (nums[mid] < target) lo = mid + 1; // target is strictly right of mid
		else hi = mid - 1; // target is strictly left of mid
	}
	return -1;
}
// @end
