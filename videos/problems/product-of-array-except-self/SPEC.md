# Product of Array Except Self: spec

```text
GOAL:    The viewer can say why "left product times right product" gives each answer, how two passes
         build it with no division, and why the slot is written before the running product updates.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 48 s (estimate); narration is the clock (cues.json), no beat grid. Poster = the answer
         stamp of walk L5 (about 33 s; reset `poster` from cues.json).
LOOK:    the kit, as arrays-hashing: paper, ink 5 px lines, vermilion rationed to seal 積, strikes and
         the answer stamp. Colour roles: indigo = the pointer i, teal = left product / written slot,
         ochre = right product / rest being multiplied, red = wrong or the answer stamp.
OBJECTS: nums   = LC.cells values [1, 2, 3, 4], size 130, y 540, index on, label "nums"
         result = LC.cells values [1, 1, 1, 1], size 130, y 740, index off, label "result", same x as nums
                  (result[i] sits under nums[i])
         i      = LC.tag on nums, text "i", indigo, dir up
         plaques (lc-code) in the left column at (70, 940); second plaque (70, 1030); answer stamp (110, 1090)
         chips I II III: #d9776a, #6fb0a2, #d7a03a
MOTION:  kit defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops 0.42 s with a
         40 px arc, values change with LC.setCell / LC.swap. LC.screen: split from 'left', walk from
         'down', order from 'right', recap from 'up'. Grounds: hook paper, split dawn, walk dusk,
         order night, recap paper.
SHOTS:   ("L3" = line 3 of that scene)
  hook (paper; frame 0 already shows nums [1, 2, 3, 4] with label and index numbers, seal 積 top-right)
    L1 "Each slot wants the product of all the others."
       tag i pops on cell 0; cells 1, 2, 3 ink ochre; plaque `2 × 3 × 4 = 24` (em on 24) pops at (70, 940).
    L2 "Brute force multiplies the rest, slot by slot: O(n²)."
       i hops 0 -> 1 -> 2 -> 3 evenly across the line. At each stop the ochre moves to the other three
       cells (the cell under i clears) and the plaque swaps: i=1 `1 × 3 × 4 = 12`, i=2 `1 × 2 × 4 = 8`,
       i=3 `1 × 2 × 3 = 6`. Red stamp "O(n²)" pressed at centre, y 860, on the last word. End: i on 3.
    L3 "No division allowed. Two passes do it."
       plaque and ochre leave (0.16 s out). Plaque `24 ÷ nums[i]` pops at (70, 940) (24 = total product
       1*2*3*4), red LC.strike through it on "No division". Then chips I II III stamped in a row in the
       left column at y 1030, 0.28 s apart, on "Two passes do it". End: nums, i on 3, struck plaque, chips.
  split (dawn; start: nums row only, no tag)
    L1 "Each slot is its left product times its right."
       tag i pops on cell 2 (value 3). Cells 0-1 ink teal (left), cell 3 inks ochre (right), in that order,
       0.3 s apart. Plaque `answer = left × right` (em on `left`, `right`) pops at (70, 940).
    L2 "Both are running products."
       plaque `left = 1 × 2 = 2` (teal) pops at (70, 1030); 0.5 s later plaque `right = 4` (ochre) pops at
       (70, 1120). End: i on 2, teal cells 0-1, ochre cell 3, three plaques. (2 × 4 = 8 is the answer for
       slot 2; do not print it, the walk reaches it.)
  walk (dusk; start: nums row only, no tag)
    L1 "Pass one, left to right: store the left product."
       result row [1, 1, 1, 1] pops under nums (label "result"); tag i pops on nums cell 0; plaque
       `prefix = 1` (em on 1) pops at (70, 940).
    L2 "One, one, two, six."
       Cell by cell, in step with the words. Cell 0: result[0] inks teal (stays 1). i hops to 1: result[1]
       inks teal (stays 1); plaque swaps to `prefix = 2`. i hops to 2: result[2] setCell 2, teal; plaque
       `prefix = 6`. i hops to 3: result[3] setCell 6, teal; plaque `prefix = 24`. End: result [1, 1, 2, 6]
       all teal, i on 3.
       (Rule: write result[i] = prefix, then prefix *= nums[i]. Writes 1, 1, 2, 6; prefix after each: 1, 2, 6, 24.)
    L3 "Pass two, right to left, keeps a running right product."
       plaque swaps to `suffix = 1` (em on 1), colour ochre; result cells go from teal to plain paper
       (0.3 s) so the new pass reads fresh, values kept [1, 1, 2, 6]. i stays on 3.
    L4 "Multiply each slot by it as you go."
       Right to left, one stop per ~0.7 s, writing result[i] *= suffix then suffix *= nums[i]:
       i on 3: cell 3 inks ochre (6 × 1 = 6, no text change); plaque `suffix = 4`.
       i hops to 2: setCell 2 -> 8 (2 × 4), ochre; plaque `suffix = 12`.
       i hops to 1: setCell 1 -> 12 (1 × 12), ochre; plaque `suffix = 24`.
       i hops to 0: setCell 0 -> 24 (1 × 24), ochre; plaque `suffix = 24` (24 × 1). End: result
       [24, 12, 8, 6] all ochre.
    L5 "Out come 24, 12, 8, 6."
       i and plaque leave; result cells stay ochre; red stamp "[24, 12, 8, 6]" pressed at (110, 1090).
       End: result row + answer stamp.
  order (night; start: nums row only)
    L1 "Swap the two lines and a number counts itself."
       tag i pops on nums cell 1 (value 2). A one-cell row `result[1]` (LC.cells values [1], size 130,
       x under nums cell 1, y 740, index off, label "result[1]") pops. Plaques at (70, 940) and (70, 1030):
       wrong order, `prefix *= nums[i]` first (line 1) then `result[i] = prefix` (line 2). A chip "prefix = 1"
       sits beside the row. On the swap, the one-cell value setCell -> 2 and inks red (1 × 2 = 2, the slot
       counted nums[1] itself); red LC.strike through the two plaques. End: red 2, struck plaques.
    L2 "Write the slot first, then update the running product."
       struck plaques leave; correct plaques pop in order, 0.5 s apart, `result[i] = prefix` (em, teal)
       then `prefix *= nums[i]`; the cell setCell -> 1 and inks teal. Hold to scene end.
  recap (paper; start: empty stage, seal 積 waiting unpressed)
    L1 "Left times right."   row r0 slides in at y 590: chip I + "Left times right" + mini plaque `L × R` at x 700.
    L2 "Two passes."         row r1 at y 770: chip II + "Two passes" + mini plaque `→   ←`.
    L3 "Write, then update." row r2 at y 950: chip III + "Write, then update" + mini plaque `result[i] = prefix`
                             (shortened font, x 640).
    L4 "O of n time, O of one space."
       title "O(n) time<br/>O(1) space" blurs in at top (108, 300); full result row [24, 12, 8, 6] pops at
       y 1130; seal 積 stamped onto the sun at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up, three
         cards in a row, bullet slides, a diagram dropped on screen all at once; any input other than
         [1, 2, 3, 4]; a value on screen before the line that computes it
QA:      0.3 nums [1, 2, 3, 4] visible with label (thumbnail) · end of hook L2: i on 3, "O(n²)" stamp ·
         end of split L2: teal 0-1, ochre 3, three plaques · end of walk L2: result [1, 1, 2, 6] teal,
         prefix = 24 · end of walk L4: result [24, 12, 8, 6], suffix = 24 · end of walk L5: stamp ·
         end of order L1: red 2, struck · last frame: title + seal + result row
```

## Worked example (checked by hand against solution.py)

`nums = [1, 2, 3, 4]`, `result = [1, 1, 1, 1]`.

Pass 1, `prefix = 1`; per i: `result[i] = prefix`, then `prefix *= nums[i]`:

| i | nums[i] | result[i] written | prefix after |
|---|---|---|---|
| 0 | 1 | 1 | 1 |
| 1 | 2 | 1 | 2 |
| 2 | 3 | 2 | 6 |
| 3 | 4 | 6 | 24 |

Result after pass 1: `[1, 1, 2, 6]`.

Pass 2, `suffix = 1`; per i from 3 down: `result[i] *= suffix`, then `suffix *= nums[i]`:

| i | nums[i] | result[i] after | suffix after |
|---|---|---|---|
| 3 | 4 | 6 × 1 = 6 | 4 |
| 2 | 3 | 2 × 4 = 8 | 12 |
| 1 | 2 | 1 × 12 = 12 | 24 |
| 0 | 1 | 1 × 24 = 24 | 24 |

Final: `[24, 12, 8, 6]`, matching the article. Brute-force plaques in the hook: slot 0 = 2×3×4 = 24,
slot 1 = 1×3×4 = 12, slot 2 = 1×2×4 = 8, slot 3 = 1×2×3 = 6. Total product 24.
Trap (article, bullet 2): at i = 1, prefix = 1; wrong order makes prefix 2 first, then result[1] = 2,
which includes nums[1]. Correct order writes 1.

## As built (polish pass; overrides the numbers above where they differ)

- Duration 54.9 s (cues.json). Poster 33. Rows: size 200, x 226, nums y 500, result y 760 (`LC.productExceptSelf` in `lib.js`).
- Walk plaque follows the code: at each stop it shows the value BEFORE the write, the slot is written, then the plaque swaps to the updated value. Pass one: prefix 1, 1, 2, 6 written; plaque after each update 1, 2, 6, 24. Pass two: suffix 1, 4, 12, 24 used (slots 6, 8, 12, 24); plaque after each update 4, 12, 24, 24.
- Order scene: the wrong order is ONE two-line block (`prefix *= nums[i]` / `result[i] = prefix`) with one red strike, and the right order is a second block beside it, unstruck. Cell result[1] goes red 2 -> teal 1; the `prefix` plaque goes 1 -> 2 -> 1 -> 2.
- Recap: rows at x 70 with minis at x 660 (`left × right`, `→ · ←`, `slot = prefix`), title + result row `[24, 12, 8, 6]` + seal 積 pressed on the sun at the end of L4.
