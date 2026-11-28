// @start
export function topKFrequent(nums: number[], k: number): number[] {
	const count = new Map<number, number>();
	for (const num of nums) count.set(num, (count.get(num) ?? 0) + 1);

	// buckets[f] holds the numbers that appear exactly f times
	const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
	for (const [num, freq] of count) buckets[freq].push(num);

	const result: number[] = [];
	for (let freq = nums.length; freq > 0; freq--) { // most frequent first
		for (const num of buckets[freq]) {
			result.push(num);
			if (result.length === k) return result;
		}
	}
	return result;
}
// @end
