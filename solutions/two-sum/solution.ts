// @start
export function twoSum(nums: number[], target: number): number[] {
	const seen = new Map<number, number>(); // value -> index where we saw it
	for (let i = 0; i < nums.length; i++) {
		const partner = seen.get(target - nums[i]);
		if (partner !== undefined) return [partner, i];
		seen.set(nums[i], i);
	}
	return [];
}
// @end
