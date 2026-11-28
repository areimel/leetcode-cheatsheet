// @start
export function trap(height: number[]): number {
	let left = 0;
	let right = height.length - 1;
	let leftMax = 0;
	let rightMax = 0;
	let water = 0;
	while (left < right) {
		// The side with the smaller wall is bounded by its own running max.
		if (height[left] < height[right]) {
			leftMax = Math.max(leftMax, height[left]);
			water += leftMax - height[left];
			left++;
		} else {
			rightMax = Math.max(rightMax, height[right]);
			water += rightMax - height[right];
			right--;
		}
	}
	return water;
}
// @end
