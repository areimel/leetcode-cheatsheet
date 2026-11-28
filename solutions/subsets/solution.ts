// @start
export function subsets(nums: number[]): number[][] {
	const res: number[][] = [];
	const path: number[] = [];

	function backtrack(start: number): void {
		res.push([...path]); // every path is a valid subset
		for (let i = start; i < nums.length; i++) {
			path.push(nums[i]); // choose
			backtrack(i + 1); // explore: only look right, so no repeats
			path.pop(); // un-choose
		}
	}

	backtrack(0);
	return res;
}
// @end
