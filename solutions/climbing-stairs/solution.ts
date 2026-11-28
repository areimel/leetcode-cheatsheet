// @start
export function climbStairs(n: number): number {
	let prev = 1, cur = 1; // ways to reach step 0 and step 1
	for (let i = 2; i <= n; i++) {
		[prev, cur] = [cur, prev + cur];
	}
	return cur;
}
// @end
