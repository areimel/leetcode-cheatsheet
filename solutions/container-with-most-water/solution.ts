// @start
export function maxArea(height: number[]): number {
	let left = 0;
	let right = height.length - 1;
	let best = 0;
	while (left < right) {
		best = Math.max(best, Math.min(height[left], height[right]) * (right - left));
		// The shorter wall limits the area, so only moving it can help.
		if (height[left] < height[right]) left++;
		else right--;
	}
	return best;
}
// @end
