// @start
export function productExceptSelf(nums: number[]): number[] {
	const n = nums.length;
	const result: number[] = new Array(n).fill(1);

	let prefix = 1; // product of everything left of i
	for (let i = 0; i < n; i++) {
		result[i] = prefix;
		prefix *= nums[i];
	}

	let suffix = 1; // product of everything right of i
	for (let i = n - 1; i >= 0; i--) {
		result[i] *= suffix;
		suffix *= nums[i];
	}
	return result;
}
// @end
