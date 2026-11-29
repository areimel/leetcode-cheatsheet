# 2-D Dynamic Programming: storylines

Picked: **A**. All three use the kit's woodblock look and one input, Longest Common
Subsequence `"abcde"` vs `"ace"` → 3, from the longest-common-subsequence article. Seal: 表
"table, chart": the whole pattern is filling one table.

- **A. Two strings make a table** (picked). Hook: the two words as tile rows, threads between the shared letters, a burst of struck-out candidate subsequences, then `abcde` swings down the side and `ace` across the top to frame an empty table. Cards: the empty edge (zeros), match or drop (diagonal + 1, or the better of above and left), walk back (from the corner, the matches spell "ace"). Different from 1-D: the picture is a grid, and chapter III reads the answer back out instead of shrinking space.
- **B. The robot's grid.** Unique Paths on a 3 x 3 grid: a robot token walks right and down while each cell becomes the sum of above and left, ending on 6. Cleaner arithmetic, but it only shows one of the two "when to reach" signals (grid, not two strings), and the add-two-neighbours step looks too much like 1-D's Climbing Stairs.
- **C. One row is enough.** The same LCS table, but chapter III shows the space trick: the table collapses to two rolling rows. True to the overview page, but it would echo 1-D's "Two Numbers" chapter beat for beat when the videos play back to back.
