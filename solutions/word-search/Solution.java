// @start
class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (backtrack(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    private boolean backtrack(char[][] board, String word, int r, int c, int k) {
        if (k == word.length()) return true; // matched every letter
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length || board[r][c] != word.charAt(k)) {
            return false; // off the grid, wrong letter, or already used ('#')
        }
        board[r][c] = '#'; // choose: mark visited in place
        boolean found = backtrack(board, word, r + 1, c, k + 1)
                || backtrack(board, word, r - 1, c, k + 1)
                || backtrack(board, word, r, c + 1, k + 1)
                || backtrack(board, word, r, c - 1, k + 1); // explore
        board[r][c] = word.charAt(k); // un-choose: restore on the way out
        return found;
    }
}
// @end
