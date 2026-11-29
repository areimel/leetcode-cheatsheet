# 2-D Dynamic Programming: spec

Source: `src/content/docs/patterns/dp-2d/index.md` (two strings → `(i, j)` prefix pairs; extra
row/column = empty-prefix base case; each cell from above, left, diagonal) and
`longest-common-subsequence.mdx` (`"abcde"` vs `"ace"` → 3; match = diagonal + 1, mismatch =
max(above, left); row 0 and column 0 are 0; walk back from `dp[m][n]` to reconstruct).

Worked table (rows = prefixes of `abcde`, columns = prefixes of `ace`; matches marked *):

```text
      ""  a  c  e
""     0  0  0  0
a      0  1* 1  1
b      0  1  1  1
c      0  1  2* 2
d      0  1  2  2
e      0  1  2  3*
```

Walk back from (e, e) = 3: match → diagonal to (d, c) = 2; mismatch, above (c, c) = 2 ≥ left
(d, a) = 1 → up to (c, c); match → diagonal to (b, a) = 1; mismatch, above (a, a) = 1 ≥ left
(b, "") = 0 → up to (a, a); match → diagonal to ("", "") = 0, stop. Matched letters in walk
order e, c, a → read forward "ace".

```text
GOAL:    The viewer can fill a 2-D DP table (zero edge, match or drop) and read the answer back out.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~52 s (estimate; narration is the clock, cues.json), no beat grid. 16 lines, 104 words
LOOK:    the kit (videos/_kit/css), as linked-list. Specific: the kit's 2-D grid with row and column
         labels as letter tiles (EB Garamond 600, 44 px); values in the grid IBM Plex Mono. Matches teal,
         the zero edge sky (light ink), cursors and "comes from" arrows coral, the walk-back path ochre.
         Vermilion only for the seal and the h1 strike.
OBJECTS: text1 = LC.cells ['a','b','c','d','e'], y 600, label "text1", index off;
         text2 = LC.cells ['a','c','e'], y 860, label "text2", index off;
         grid = kit grid, rows ['""','a','b','c','d','e'] down the left, cols ['""','a','c','e'] on top,
         cell 96 px, column labels at y 450, first grid row at y 500 (last row ends y 1076), grid's left
         edge (row labels) at x 150 so x 660-1026 stays free for the answer; cursor = kit cell cursor;
         arrows = kit "comes from" arrows; word = 3 small letter tiles (72 px) at x 700-920, y 640.
MOTION:  as the kit: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s, hops power2.inOut
         0.42 s, value changes cross-fade (setCell-style); scene change = LC.screen 0.55 s. Grounds and
         entrances: hook paper, edge dusk from 'right', match night from 'left', walk dawn from 'up',
         recap paper from 'left'.
SHOTS:   (one entry per narration line; "->" = end state)
  hook (paper). Frame 0: text1 tiles a b c d e (y 600) and text2 tiles a c e (y 860) with labels.
    h0 "What's the longest sequence two strings share, in order?"
         three teal ink threads drawn one after another: text1 a -> text2 a, c -> c, e -> e
         (LC.draw); the six joined tiles ink teal lightly. -> threads hold.
    h1 "Trying every subsequence explodes."
         threads and teal leave. Eight small candidate chips pop fast (0.12 s apart) in two staggered
         lines at y 1010-1160: "ab" "bd" "cde" "ace" "be" "abd" "ce" "bcd"; then one red LC.strike
         across the whole cluster. -> chips + strike.
    h2 "Give each prefix pair a cell, and you get a table."
         chips and strike leave. text1 tiles hop down the left to become row labels a-e; text2 tiles
         hop to the top to become column labels a, c, e; the two `""` labels pop; then the 6 x 4 grid
         cells land row by row (0.04 s stagger), all blank. -> empty labelled table.
    h3 "Three steps fill it."
         chips I II III stamp in a row at x 700-1000, y 700 (right of the grid).
  edge (dusk, card I "The Empty Edge"). Start: empty labelled grid, no chips.
    e0 "One: an empty prefix shares nothing."
         the row label `""` and column label `""` ink sky.
    e1 "So the top row and left column are zero."
         0s write along the top row left to right (4 cells), then down the left column (5 more),
         each cell tinted sky. -> L-shaped zero edge, rest blank.
  match (night, card II "Match or Drop"). Start: grid with the zero edge filled.
    m0 "Two: compare the last letter of each prefix."
         cursor lands on cell (a, a); row label a and column label a ink coral; a small plaque
         `a = a` at x 700, y 560.
    m1 "A match takes the diagonal, plus one."
         coral arrow from ("", "") into (a, a); plaque becomes `0 + 1`; (a, a) takes 1 and inks teal.
    m2 "A mismatch takes the better of above and left."
         cursor hops to (a, c); labels a and c ink; plaque `a ≠ c`; two arrows: above ("", c) = 0
         and left (a, a) = 1; plaque becomes `max(0, 1)`; (a, c) takes 1.
    m3 "Row by row, the table fills."
         plaque leaves. Cursor runs the remaining cells in row order, ~0.2 s each, writing
         (a,e)=1; b: 1 1 1; c: 1 2 2; d: 1 2 2; e: 1 2 3. At the two matches (c, c)=2 and (e, e)=3 a
         diagonal arrow flashes and the cell inks teal. The `after` 2.0 s covers the run.
         -> full table as in the worked table above, matches (a,a) (c,c) (e,e) teal.
  walk (dawn, card III "Walk Back"). Start: full table, three teal matches.
    w0 "Three: the answer waits in the bottom-right corner."
         ring on (e, e); a red stamp "3" presses at x 760, y 1010.
    w1 "Walk back through the matches, and it spells ace."
         ochre path arrows drawn step by step: (e,e) ↖ (d,c), ↑ (c,c), ↖ (b,a), ↑ (a,a), ↖ ("","").
         On each diagonal step out of a match, that column letter lifts from the header into the word
         slot, filling right to left: e, then c, then a. -> word tiles "a c e" at y 640, path held.
  recap (paper). Rows appear one per line, a name in EB Garamond 600 with a mini picture to its right.
    p0 "Empty edge."     row 1: name + a tiny L of 0 cells.
    p1 "Match or drop."  row 2: name + one cell with three arrows in (above, left, diagonal).
    p2 "Walk back."      row 3: name + three ochre path arrows.
    p3 "Each cell reads above, left and diagonal."
         title "2-D Dynamic Programming" lands above the rows; the filled table (56 px cells) lays in
         under them; seal 表 pressed last.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         a value in a cell before its line names it, a two-rolling-rows shot (that is 1-D's chapter III)
QA:      (times by line; convert with cues.json)
         start of h0: the two words as tiles, readable as a thumbnail
         end of h2: empty 6 x 4 table, abcde down the side, ace across the top
         end of e1: zero edge only
         end of m2: (a,a)=1 teal, (a,c)=1 with above/left arrows
         end of m3 + after: full table, bottom-right 3
         end of w1 + after: ochre path and the word "a c e"
         end of p3: title + rows + table + seal 表
```
