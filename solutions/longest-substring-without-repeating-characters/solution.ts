// @start
export function lengthOfLongestSubstring(s: string): number {
	const lastSeen = new Map<string, number>(); // char -> index of its latest occurrence
	let left = 0;
	let best = 0;
	for (let right = 0; right < s.length; right++) {
		const prev = lastSeen.get(s[right]);
		if (prev !== undefined && prev >= left) left = prev + 1; // jump just past the duplicate
		lastSeen.set(s[right], right);
		best = Math.max(best, right - left + 1);
	}
	return best;
}
// @end
