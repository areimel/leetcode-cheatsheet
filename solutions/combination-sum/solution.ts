// @start
export function combinationSum(candidates: number[], target: number): number[][] {
	const nums = [...candidates].sort((a, b) => a - b); // sorted lets us stop early
	const res: number[][] = [];
	const path: number[] = [];

	function backtrack(start: number, remaining: number): void {
		if (remaining === 0) {
			res.push([...path]);
			return;
		}
		for (let i = start; i < nums.length; i++) {
			if (nums[i] > remaining) break; // prune: this and every later number is too big
			path.push(nums[i]); // choose
			backtrack(i, remaining - nums[i]); // explore: i, not i + 1, allows reuse
			path.pop(); // un-choose
		}
	}

	backtrack(0, target);
	return res;
}
// @end
