// @start
export function uniquePaths(m: number, n: number): number {
	const row: number[] = new Array(n).fill(1); // first row: one way to reach each cell
	for (let i = 1; i < m; i++) {
		for (let j = 1; j < n; j++) {
			row[j] += row[j - 1]; // row[j] is "from above", row[j-1] is "from left"
		}
	}
	return row[n - 1];
}
// @end
