// @start
export function minWindow(s: string, t: string): string {
	const need = new Map<string, number>(); // chars still needed; negative = surplus
	for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);
	let missing = t.length; // required chars not yet covered
	let bestStart = 0;
	let bestLen = Infinity;
	let left = 0;
	for (let right = 0; right < s.length; right++) {
		const ch = s[right];
		if ((need.get(ch) ?? 0) > 0) missing--; // this char was still needed
		need.set(ch, (need.get(ch) ?? 0) - 1);
		if (missing === 0) {
			while ((need.get(s[left]) ?? 0) < 0) { // leftmost char is surplus
				need.set(s[left], need.get(s[left])! + 1);
				left++;
			}
			if (right - left + 1 < bestLen) {
				bestStart = left;
				bestLen = right - left + 1;
			}
			need.set(s[left], need.get(s[left])! + 1); // drop a required char
			missing++;
			left++;
		}
	}
	return bestLen === Infinity ? '' : s.substring(bestStart, bestStart + bestLen);
}
// @end
