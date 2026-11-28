// @start
import java.util.Arrays;

class Solution {
    public int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1); // first row: one way to reach each cell
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                row[j] += row[j - 1]; // row[j] is "from above", row[j-1] is "from left"
            }
        }
        return row[n - 1];
    }
}
// @end
