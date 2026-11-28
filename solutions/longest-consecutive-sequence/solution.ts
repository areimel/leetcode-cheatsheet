// @start
export function longestConsecutive(nums: number[]): number {
	const values = new Set(nums);
	let best = 0;
	for (const num of values) {
		if (values.has(num - 1)) continue; // not the start of a run; skip it
		let end = num;
		while (values.has(end + 1)) end++;
		best = Math.max(best, end - num + 1);
	}
	return best;
}
// @end
