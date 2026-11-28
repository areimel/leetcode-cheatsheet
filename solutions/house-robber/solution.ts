// @start
export function rob(nums: number[]): number {
	let twoBack = 0, oneBack = 0; // best loot up to i-2 and up to i-1
	for (const money of nums) {
		[twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + money)];
	}
	return oneBack;
}
// @end
