// @start
export function orangesRotting(grid: number[][]): number {
	const rows = grid.length;
	const cols = grid[0].length;
	// Array + head index: shift() is O(n) per call, so we never remove from the front.
	const queue: [number, number][] = [];
	let head = 0;
	let fresh = 0;
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (grid[r][c] === 2) queue.push([r, c]); // every rotten orange starts at minute 0
			else if (grid[r][c] === 1) fresh++;
		}
	}

	let minutes = 0;
	while (head < queue.length && fresh > 0) {
		minutes++; // one BFS level = one minute
		const levelEnd = queue.length;
		while (head < levelEnd) {
			const [r, c] = queue[head++];
			for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
				if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
					grid[nr][nc] = 2; // rot it now so it is never queued twice
					fresh--;
					queue.push([nr, nc]);
				}
			}
		}
	}
	return fresh === 0 ? minutes : -1;
}
// @end
