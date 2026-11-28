// @start
export function lengthOfLIS(nums: number[]): number {
	const tails: number[] = []; // tails[k] = smallest tail of any increasing subsequence of length k + 1
	for (const num of nums) {
		let lo = 0;
		let hi = tails.length;
		while (lo < hi) { // first index with tails[i] >= num (strict increase)
			const mid = (lo + hi) >> 1;
			if (tails[mid] < num) lo = mid + 1;
			else hi = mid;
		}
		tails[lo] = num; // lo === tails.length appends
	}
	return tails.length;
}
// @end
