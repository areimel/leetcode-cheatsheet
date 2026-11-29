# Trapping Rain Water: spec (as built)

```text
GOAL:    Viewer can say how two pointers trap water in O(1) space: a bar holds the lower of its tallest
         walls minus itself; move the shorter side; update the max before adding.
OUTPUT:  HyperFrames 1080 x 1920, 30 fps, 54.0 s (cues.json), 15 lines, 109 words. Poster 32 s (answer stamp).
LOOK:    the kit. Seal 雨 (rain). Indigo = plaques and the right tag; red = the left tag (as the two-pointers overview), wrong values and the answer
         stamp; coral = the bar being measured; ochre = the walls compared; teal = water.
OBJECTS: bars [2, 0, 4, 0, 3] via LC.rain.bars (700 px wide, 72 px per unit, baseY 860); pools = teal rectangles
         (LC.rain.pool); plaques via LC.rain.plaque; tags left (red, up) / right (indigo, down). See lib.js.
SHOTS:   hook (paper): ripple; prefix-array plaques left_max [2,2,4,4,4], right_max [4,4,4,3,3]; struck; chips I-III.
         limit (dawn): bars 0, 2 ochre, pool on bar 1, `min(2, 4) - 0 = 2`; tags left 0 / right 4, `2 < 3: limit 2`.
         walk (dusk): left 0 -> 1 (+2), left -> 2, `4 >= 3: right moves`, right max 3, right 4 -> 3 (+3), right -> 2, stamp 5.
         trap (night): left max 0, `0 - 2 = -2` red stamp; struck; left max 2, `2 - 2 = 0` teal.
         recap (paper): three rows with mini bars; title O(n) time, O(1) space; full bars with both pools; seal.
BANNED:  any value not in the hand trace in STORYLINES.md.
QA:      end of walk L2: left on 2, `4 >= 3` · end of walk L4: water 5 + stamp 5 · mid trap L2: `0 - 2 = -2`
```
