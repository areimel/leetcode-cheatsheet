// @start
export function threeSum(nums: number[]): number[][] {
	const sorted = [...nums].sort((a, b) => a - b);
	const result: number[][] = [];
	for (let i = 0; i < sorted.length - 2; i++) {
		if (sorted[i] > 0) break; // smallest is positive, so no triplet can sum to 0
		if (i > 0 && sorted[i] === sorted[i - 1]) continue; // same first number as last time
		let left = i + 1;
		let right = sorted.length - 1;
		while (left < right) {
			const total = sorted[i] + sorted[left] + sorted[right];
			if (total < 0) left++;
			else if (total > 0) right--;
			else {
				result.push([sorted[i], sorted[left], sorted[right]]);
				left++;
				right--;
				while (left < right && sorted[left] === sorted[left - 1]) left++; // skip duplicate second numbers
			}
		}
	}
	return result;
}
// @end
