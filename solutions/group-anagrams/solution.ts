// @start
export function groupAnagrams(strs: string[]): string[][] {
	const groups = new Map<string, string[]>();
	for (const word of strs) {
		const counts = new Array<number>(26).fill(0); // same for all anagrams
		for (const ch of word) counts[ch.charCodeAt(0) - 97]++;
		const key = counts.join(',');
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key)!.push(word);
	}
	return [...groups.values()];
}
// @end
