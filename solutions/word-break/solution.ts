// @start
export function wordBreak(s: string, wordDict: string[]): boolean {
	const words = new Set(wordDict);
	const n = s.length;
	const dp: boolean[] = new Array(n + 1).fill(false); // dp[i] = s[0..i) can be split into dictionary words
	dp[0] = true;
	for (let i = 1; i <= n; i++) {
		for (let j = 0; j < i; j++) {
			if (dp[j] && words.has(s.slice(j, i))) {
				dp[i] = true;
				break;
			}
		}
	}
	return dp[n];
}
// @end
