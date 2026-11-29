# Two Pointers: spec

```text
GOAL:    The viewer can name the three parts of the two-pointer loop (start at both ends, move the
         pointer that can't help, repeat until they meet) and why discarding the shorter wall is safe.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 53 s (estimate); narration is the clock (cues.json), no beat grid. Poster = the "49"
         moment of rule line 3 (about 33 s; reset `poster` from cues.json).
LOOK:    the kit (videos/_kit/css), as linked-list: paper, ink 5 px lines, vermilion rationed to the
         seal, the left tag, strikes and the final stamp. Specific to this film: one long row of nine
         height cells, two tags that close in from opposite sides, an area plaque that changes value.
OBJECTS: row   = LC.cells values [1, 8, 6, 2, 5, 4, 8, 3, 7], size 100, y 700, index numbers on,
                 label "height" (9 cells x 95 px pitch = 860 px wide, x 110-970)
         left  = LC.tag on row, text "left", red, dir up
         right = LC.tag on row, text "right", indigo, dir down
         area  = lc-code plaque centred at y 1040, e.g. `min(1, 7) × 8 = 8` (em on the result);
                 a new value = a new plaque cross-faded in (no runtime text edits)
         best  = lc-code plaque `best 49`, teal background, top-right at (700, 440)
         "discarded" cell = opacity 0.35
MOTION:  the kit's defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops 0.42 s
         with a 40 px arc (0.3 s, 30 px in the fast march). Scene change = LC.screen:
         ends from 'up', rule from 'right', meet from 'down', recap from 'left'.
         Grounds: hook paper, ends dusk, rule night, meet dawn, recap paper.
SHOTS:   (one entry per narration line; "L3" = line 3 of that scene)
  hook (paper; frame 0 already shows the row of nine heights with label and index numbers, seal 両
        top-right as in linked-list)
    L1 "Nine walls. Which two hold the most water?"
       the nine cells ripple left to right (each lifts 18 px and settles, 0.06 s stagger).
    L2 "Water is gap times the shorter wall."
       plaque `gap × shorter wall` pops centred at y 1040.
    L3 "Brute force tries every pair, one by one."
       plaque leaves; tag "a" (lavender, up) pops on cell 0, tag "b" (ochre, down) on cell 1, then b
       hops 2, 3, ... 8 (0.22 s each); then a hops to cell 1 and b snaps back to cell 2 and hops to 3,
       4 as the line ends: the restart is the cost. End: a on 1, b on 4.
    L4 "Two pointers need one pass and three moves."
       a and b leave; chips I II III (#d9776a, #6fb0a2, #d7a03a) stamped in a row centred at y 1010,
       0.28 s apart. End: row + three chips.
  ends (dusk; start: row only)
    L1 "One: start wide, at both ends."
       tag left pops on cell 0, tag right on cell 8 (0.2 s later); cells 0 and 8 ink coral.
    L2 "Walls 1 and 7, eight apart: area 8."
       area plaque `min(1, 7) × 8 = 8` pops at y 1040. End: tags on 0 and 8, cells 0 and 8 coral,
       area 8.
  rule (night; start: row, left on 0, right on 8, cells 0 and 8 coral, area plaque `min(1, 7) × 8 = 8`)
    L1 "Two: move the shorter wall inward."
       cell 0 (height 1) re-inks red: it is the shorter wall. Area plaque swaps to `1 < 7`.
    L2 "Any pair with it is narrower, no deeper."
       LC.strike (red) through cell 0; then cell 0 drops to opacity 0.35. Plaque swaps to
       `capped at 1`.
    L3 "Left moves to the 8. Seven apart, height 7: 49."
       tag left hops 0 -> 1; cell 1 inks coral; area plaque swaps to `min(8, 7) × 7 = 49`.
       End: left on 1, right on 8, cells 1 and 8 coral, cell 0 faded, area 49.
  meet (dawn; start: row with cell 0 faded, left on 1, right on 8, cells 1 and 8 coral,
        area plaque `min(8, 7) × 7 = 49`)
    L1 "Three: keep the best, repeat until they meet."
       best plaque `best 49` (teal) stamped at (700, 440).
    L2 "Now 7 is shorter, so right moves in."
       cell 8 re-inks red, then fades to 0.35 as tag right hops 8 -> 7; cell 7 inks coral; area plaque
       swaps to `min(8, 3) × 6 = 18`. Best stays 49.
    L3 "Nothing beats 49. That's the answer."
       right marches 7 -> 6 -> 5 -> 4 -> 3 -> 2 -> 1, 0.3 s per hop, each cell it leaves fading to
       0.35; the area plaque shows each new pair as right lands:
         r=6 `min(8, 8) × 5 = 40` (a tie: right moves, the solution's `<` test)
         r=5 `min(8, 4) × 4 = 16` · r=4 `min(8, 5) × 3 = 15` · r=3 `min(8, 2) × 2 = 4` ·
         r=2 `min(8, 6) × 1 = 6` · r=1: pointers meet, area plaque leaves.
       Then cells 1 and 8 restore to full opacity and ink ochre, and a red stamp "49" is pressed on
       the best plaque. End: left and right both on cell 1, cells 1 and 8 ochre, "best 49" stamped.
  recap (paper; start: empty stage, seal 両 waiting unpressed)
    L1 "Both ends."         row r0 at y 590: chip I + "Both ends" + mini row of 5 cells (size 62) at
                            x 700 with its two end cells coral.
    L2 "The move rule."     row r1 at y 770: chip II + "The move rule" + mini row with cell 0 struck.
    L3 "Until they meet."   row r2 at y 950: chip III + "Until they meet" + mini row with the middle
                            cell ochre.
    L4 "Each step discards what can't win."
       title "Each step discards<br/>what can't win" blurs in at top (108, 300); full height row pops
       at y 1130 (size 90) with cells 1 and 8 ochre; seal 両 stamped onto the sun at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; moving the
         taller wall; an area value that is not min(height[l], height[r]) × (r − l)
QA:      0.3 nine-height row visible (thumbnail) · end of hook L3: a on 1, b on 4 (the restart) ·
         end of ends L2: tags on 0 and 8, `= 8` · end of rule L3: left on 1, cell 0 faded and struck,
         `= 49` · mid meet L3: right on 4, plaque `= 15`, best 49 · last frame: title + seal + row
```

## Worked example (checked by hand against `solutions/container-with-most-water/solution.py`)

`height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`. Area = `min(h[l], h[r]) × (r − l)`. Move `left` if
`h[l] < h[r]`, else `right` (so ties move `right`).

| step | l | r | h[l], h[r] | area | best | move |
|---|---|---|---|---|---|---|
| 1 | 0 | 8 | 1, 7 | 1 × 8 = 8 | 8 | left (1 < 7) |
| 2 | 1 | 8 | 8, 7 | 7 × 7 = 49 | 49 | right |
| 3 | 1 | 7 | 8, 3 | 3 × 6 = 18 | 49 | right |
| 4 | 1 | 6 | 8, 8 | 8 × 5 = 40 | 49 | right (tie) |
| 5 | 1 | 5 | 8, 4 | 4 × 4 = 16 | 49 | right |
| 6 | 1 | 4 | 8, 5 | 5 × 3 = 15 | 49 | right |
| 7 | 1 | 3 | 8, 2 | 2 × 2 = 4 | 49 | right |
| 8 | 1 | 2 | 8, 6 | 6 × 1 = 6 | 49 | right |
| — | 1 | 1 | pointers meet, loop ends | | **49** | |
