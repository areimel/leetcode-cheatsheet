// @start
export function permute(nums: number[]): number[][] {
	const res: number[][] = [];
	const path: number[] = [];
	const used: boolean[] = new Array(nums.length).fill(false);

	function backtrack(): void {
		if (path.length === nums.length) {
			res.push([...path]);
			return;
		}
		for (let i = 0; i < nums.length; i++) { // every unused number can go next
			if (used[i]) continue;
			used[i] = true;
			path.push(nums[i]); // choose
			backtrack(); // explore
			path.pop(); // un-choose
			used[i] = false;
		}
	}

	backtrack();
	return res;
}
// @end
