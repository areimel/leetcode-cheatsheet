// @start
export function merge(intervals: number[][]): number[][] {
	const sorted = [...intervals].sort((a, b) => a[0] - b[0]); // sort by start (on a copy)
	const merged: number[][] = [];
	for (const [start, end] of sorted) {
		const last = merged[merged.length - 1];
		if (last && start <= last[1]) {
			last[1] = Math.max(last[1], end); // overlaps or touches: extend; it may be contained
		} else {
			merged.push([start, end]);
		}
	}
	return merged;
}
// @end
