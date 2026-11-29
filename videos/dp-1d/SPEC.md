# 1-D Dynamic Programming: spec

Source: `src/content/docs/patterns/dp-1d/index.md` (template recipe: state, recurrence, base
case, order, two variables) and `house-robber.mdx` (input `[2, 7, 9, 3, 1]` → 12, rob 2 + 9 + 1;
`best[i] = max(best[i-1], best[i-2] + house)`; `two_back`, `one_back` in the solution).

Worked values (`best[i]` = most from the first i houses, best[0] = 0):

| i | house added | skip = best[i-1] | rob = best[i-2] + house | best[i] |
|---|---|---|---|---|
| 1 | 2 | 0 | 0 + 2 = 2 | 2 |
| 2 | 7 | 2 | 0 + 7 = 7 | 7 |
| 3 | 9 | 7 | 2 + 9 = 11 | 11 |
| 4 | 3 | 11 | 7 + 3 = 10 | 11 |
| 5 | 1 | 11 | 11 + 1 = 12 | 12 |

```text
GOAL:    The viewer can name the three steps of 1-D DP (state, choice, two numbers) and run them on a row.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~53 s (estimate; narration is the clock, cues.json), no beat grid. 16 lines, 107 words
LOOK:    the kit (videos/_kit/css), as linked-list. Specific: two LC.cells rows stacked, `houses` on
         top and `best` below, offset one pitch left so best[i] sits under house i-1 (the last house
         it includes) and best[0] hangs out to the left. Skip arrows teal, rob arrows coral, the
         answer ochre. Vermilion only for the seal, the "neighbours" strike and the 12 stamp.
OBJECTS: houses = LC.cells values [2,7,9,3,1], y 560, label "houses", index on;
         best = LC.cells 6 cells (i 0-5), y 820, x = houses.lx(0) - houses.pitch, label "best", index on,
         values start blank; recursion tree = LC.tree level-order [5,4,3,3,2,2,1] (node k = "best of the
         first k houses"; left child k-1 = skip, right child k-2 = rob), top node y 760;
         "comes from" arrows = short curved ink arrows from a best cell into another (local if the kit's
         grid arrow does not fit a row); window = LC.window on the best row; tags via LC.tag.
MOTION:  as the kit: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s, hops power2.inOut 0.42 s,
         LC.setCell for every value change; scene change = LC.screen 0.55 s. Grounds and entrances:
         hook paper, state dawn from 'left', choice dusk from 'up', roll night from 'right',
         recap paper from 'down'.
SHOTS:   (one entry per narration line; "->" = end state)
  hook (paper). Frame 0: houses row [2,7,9,3,1] with label and index, nothing else.
    h0 "Rob houses in a row, never two side by side."
         houses 1 and 2 (values 7, 9) ink coral together; a red LC.strike through both.
         -> strike holds 0.4 s after the line, then both un-ink and the strike leaves (LC.out).
    h1 "Brute force asks the same question again and again."
         recursion tree [5,4,3,3,2,2,1] grows level by level under the row (5, then 4 3, then 3 2 2 1).
         Then the two "3" nodes ink ochre together, then the two "2" nodes ink lavender together.
         -> full tree, duplicates inked.
    h2 "Answer each once, in three steps."
         tree nodes fly into the best row: node 5 -> cell 5, 4 -> cell 4, both 3s -> cell 3 (they merge),
         both 2s -> cell 2, 1 -> cell 1; edges fade; the best row (blank values, indices 0-5) is left.
         Then chips I II III stamp in a row at y 1100.
         -> houses + blank best row + three chips.
  state (dawn, card I "The State"). Start: houses row, blank best row (no label yet).
    s0 "One: say what a cell means."
         label "best" pops on the best row and a code plaque `best[i] = ?` pops at y 1020.
    s1 "Best of i: the most from the first i houses."
         a sky LC.window frames house 0; best[1] takes 2. The window grows to houses 0-1; best[2] takes 7.
         Plaque changes to `best[i] = most from first i`.
         -> best = [_, 2, 7, _, _, _].
    s2 "With no houses, it's zero."
         best[0] takes 0 and a small ochre stamp "base" presses under cell 0. Window leaves.
         -> best = [0, 2, 7, _, _, _], plaque stays.
  choice (dusk, card II "The Choice"). Start: houses, best = [0, 2, 7, _, _, _]; no plaque.
    c0 "Two: at each house, skip it or rob it."
         ring token on house 2 (value 9). Two arrows are drawn into best[3]: teal from best[2] tagged
         "skip", coral from best[1] tagged "rob".
    c1 "Robbing adds it to the best from two back."
         house 2 inks coral; plaque `2 + 9 = 11` pops beside the rob arrow, and `7` beside the skip arrow.
    c2 "Keep the bigger, and fill left to right."
         best[3] takes 11 (inks coral briefly). Then the ring hops to house 3: arrows flash, plaque
         `max(11, 7 + 3)`, best[4] takes 11; ring hops to house 4: plaque `max(11, 11 + 1)`, best[5]
         takes 12. About 0.8 s per house; the `after` 1.6 s covers it.
         -> best = [0, 2, 7, 11, 11, 12], arrows and plaques gone.
  roll (night, card III "Two Numbers"). Start: houses, best = [0, 2, 7, 11, 11, 12].
    r0 "Three: each cell reads just the two before."
         an ochre two-cell LC.window starts on best[0-1] with an arrow into best[2], then steps to
         [1-2] -> 3, [2-3] -> 4, [3-4] -> 5 (LC.windowTo, ~0.4 s a step).
    r1 "So two numbers replace the row."
         best cells 0-3 struck lightly and faded to 25%; tags `two_back` on best[4] and `one_back` on
         best[5] (LC.tag, dir down). -> two tagged cells: two_back 11, one_back 12.
    r2 "The answer is twelve: two, nine and one."
         houses 0, 2, 4 (values 2, 9, 1) ink ochre one after another; a red stamp "12" presses
         beside best[5]. -> final picture of the scene.
  recap (paper). Rows appear one per line, each a name in EB Garamond 600 with a mini picture to its right.
    p0 "The state."    row 1: name + mini plaque `best[i]`.
    p1 "The choice."   row 2: name + one cell with a teal and a coral arrow into it.
    p2 "Two numbers."  row 3: name + two small cells tagged two_back / one_back.
    p3 "Name the cell, then fill it once."
         title "1-D Dynamic Programming" lands above the rows; the filled best row
         [0, 2, 7, 11, 11, 12] lays in under them; seal 記 pressed last.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         a value in a cell before its line names it, the full recursion tree ever reappearing after h2
QA:      (times by line; convert with cues.json)
         start of h0: houses row alone, readable as a thumbnail
         end of h1: tree with two ochre 3s and two lavender 2s
         end of s2: best = [0, 2, 7, _, _, _], "base" stamp, plaque `best[i] = most from first i`
         end of c1: ring on house 9, skip arrow 7 and rob arrow 2 + 9 = 11 into best[3]
         end of c2 + after: best = [0, 2, 7, 11, 11, 12]
         end of p3: title + rows + filled best row + seal 記
```
