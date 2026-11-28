public class Test {
    // Fresh grid from strings, since the solution mutates its input.
    static char[][] g(String... rows) {
        char[][] grid = new char[rows.length][];
        for (int i = 0; i < rows.length; i++) grid[i] = rows[i].toCharArray();
        return grid;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(1, s.numIslands(g("11110", "11010", "11000", "00000")));
        Check.eq(3, s.numIslands(g("11000", "11000", "00100", "00011")));
        Check.eq(0, s.numIslands(g())); // empty grid
        Check.eq(0, s.numIslands(g(""))); // one empty row
        Check.eq(0, s.numIslands(g("0"))); // all water
        Check.eq(1, s.numIslands(g("1"))); // single land cell
        Check.eq(1, s.numIslands(g("111", "111", "111"))); // all land
        Check.eq(5, s.numIslands(g("101", "010", "101"))); // diagonals do not connect
        Check.eq(3, s.numIslands(g("10101"))); // single row
        Check.eq(2, s.numIslands(g("1", "0", "1"))); // single column
        Check.eq(1, s.numIslands(g("111", "010", "111"))); // joined through the middle
        System.out.println("ok");
    }
}
