// @start
export function numIslands(grid: string[][]): number {
	const rows = grid.length;
	const cols = rows ? grid[0].length : 0;

	function sink(r: number, c: number): void {
		if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== '1') return;
		grid[r][c] = '0'; // mark visited by sinking the land
		sink(r + 1, c);
		sink(r - 1, c);
		sink(r, c + 1);
		sink(r, c - 1);
	}

	let count = 0;
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (grid[r][c] === '1') {
				count++; // found a new island; erase all of it
				sink(r, c);
			}
		}
	}
	return count;
}
// @end
