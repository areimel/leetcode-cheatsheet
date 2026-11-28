public class Test {
    static char[][] g(String... rows) {
        char[][] out = new char[rows.length][];
        for (int i = 0; i < rows.length; i++) out[i] = rows[i].toCharArray();
        return out;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        char[][] grid = g("ABCE", "SFCS", "ADEE");
        Check.eq(true, s.exist(grid, "ABCCED"));
        Check.eq(true, s.exist(grid, "SEE"));
        Check.eq(false, s.exist(grid, "ABCB")); // would need to reuse the B
        Check.eq(g("ABCE", "SFCS", "ADEE"), grid); // board restored
        Check.eq(true, s.exist(g("A"), "A")); // single cell
        Check.eq(false, s.exist(g("A"), "AA")); // word longer than board
        Check.eq(true, s.exist(g("AB"), "BA")); // single row, backwards
        Check.eq(false, s.exist(g("AAAA"), "AAAAA")); // all same letter, too long
        // first branch from the A fails and must be undone before the second succeeds
        Check.eq(true, s.exist(g("ABA", "DCB"), "ABCD"));
        Check.eq(true, s.exist(g("CAA", "AAA", "BCD"), "AAB"));
        Check.eq(true, s.exist(g("ab", "cd"), "acdb")); // a loop around the 2x2
        Check.eq(true, s.exist(g("ab", "cd"), "abdc"));
        Check.eq(false, s.exist(g("ab", "cd"), "adbc")); // diagonal moves are not allowed
        System.out.println("ok");
    }
}
