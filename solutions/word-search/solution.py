# @start
def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def backtrack(r: int, c: int, k: int) -> bool:
        if k == len(word):
            return True  # matched every letter
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[k]:
            return False  # off the grid, wrong letter, or already used ('#')
        board[r][c] = "#"  # choose: mark visited in place
        found = (
            backtrack(r + 1, c, k + 1)
            or backtrack(r - 1, c, k + 1)
            or backtrack(r, c + 1, k + 1)
            or backtrack(r, c - 1, k + 1)
        )  # explore
        board[r][c] = word[k]  # un-choose: restore on the way out
        return found

    return any(backtrack(r, c, 0) for r in range(rows) for c in range(cols))
# @end
