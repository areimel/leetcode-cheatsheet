// @start
export function exist(board: string[][], word: string): boolean {
	const rows = board.length;
	const cols = board[0].length;

	function backtrack(r: number, c: number, k: number): boolean {
		if (k === word.length) return true; // matched every letter
		if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[k]) {
			return false; // off the grid, wrong letter, or already used ('#')
		}
		board[r][c] = '#'; // choose: mark visited in place
		const found =
			backtrack(r + 1, c, k + 1) ||
			backtrack(r - 1, c, k + 1) ||
			backtrack(r, c + 1, k + 1) ||
			backtrack(r, c - 1, k + 1); // explore
		board[r][c] = word[k]; // un-choose: restore on the way out
		return found;
	}

	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (backtrack(r, c, 0)) return true;
		}
	}
	return false;
}
// @end
