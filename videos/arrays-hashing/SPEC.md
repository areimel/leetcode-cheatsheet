# Arrays & Hashing: spec

```text
GOAL:    The viewer can name the three steps of the hash-map loop (choose the key, ask the past,
         record the present) and why you ask before you record.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 52 s (estimate); narration is the clock (cues.json), no beat grid. Poster = the
         "Done" moment of record line 3 (about 41 s; reset `poster` from cues.json).
LOOK:    the kit (videos/_kit/css), as linked-list: paper, ink 5 px lines, vermilion rationed to the
         seal, the brute-force tag, strikes and the answer stamp. Specific to this film: an array row
         of cells instead of a chain, and the small key -> value map `seen` (num | index).
OBJECTS: nums = LC.cells values [3, 2, 4], size 120, y 540, index numbers on, label "nums · target 6"
         wants = LC.cells values [3, 4, 2], size 120, y 740, index off, label "6 − num", same x as nums
                 (so wants[i] sits under nums[i])
         seen  = LC.map, title "seen", rows 2, keyWidth 170, valWidth 170, x 560, y 910 (num | index)
         i     = LC.tag on nums, text "i", indigo, dir up
         plaques (lc-code) sit in the left column: question plaque top-left at (70, 940),
         answer stamp at (110, 1070)
MOTION:  the kit's defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops 0.42 s
         with a 40 px arc, map put = blur-in 0.25 s, map hit = ochre flash. Scene change = LC.screen:
         key from 'left', ask from 'down', record from 'right', recap from 'up'.
         Grounds: hook paper, key dawn, ask dusk, record night, recap paper.
SHOTS:   (one entry per narration line; "L3" = line 3 of that scene)
  hook (paper; frame 0 already shows nums [3, 2, 4] with its label and index numbers, and the seal 鍵
        top-right as in linked-list)
    L1 "Brute force forgets every number it passes."
       tag "i" (indigo, up) pops on nums cell 0, then hops to 1, then 2, evenly across the line.
       Each cell it leaves gets no mark: nothing is remembered. End: i on cell 2.
    L2 "Each number rescans the row for its partner."
       tag "j" (red, dir down) pops on nums cell 0, hops to cell 1. Cells 0 and 1 ink ochre as j
       touches them (rescanned). End: i on 2, j on 1, cells 0-1 ochre.
    L3 "Every pair, checked again: O(n²)."
       red stamp "O(n²)" pressed at centre, y 860. End: same plus stamp.
    L4 "Three steps let a map remember instead."
       j, the stamp and the ochre leave (0.16 s out); empty map `seen` (2 rows) pops at (560, 910);
       then chips I II III (#d9776a, #6fb0a2, #d7a03a) stamped in a row in the left column, y 960,
       0.28 s apart. End: nums, i on 2, empty seen, three chips.
  key (dawn; start: nums row only)
    L1 "One: choose the key that defines a match."
       plaque `key = 6 − num` (em on `6 − num`) pops centred at y 940.
    L2 "In Two Sum, each number wants target minus itself."
       the wants row [3, 4, 2] drops in one cell at a time under nums 0, 1, 2 (0.3 s stagger, LC.pop),
       each cell inked teal as it lands. End: nums, wants (teal), key plaque.
  ask (dusk; start: nums, wants [3, 4, 2] teal, empty seen at (560, 910))
    L1 "Two: before storing anything, ask the map."
       tag i (indigo, up) pops on nums cell 0; wants cell 0 inks ochre; plaque `3 in seen?`
       (em on `3`) pops at (70, 940).
    L2 "Is the partner there? For 3, not yet."
       red stamp "not yet" pressed across the two empty seen rows. End: i on 0, wants[0] ochre,
       plaque, stamp.
  record (night; start: nums, wants teal, empty seen, tag i on nums cell 0)
    L1 "Three: record the number and its index."
       seen.put(3, 0): row 0 reads "3 | 0"; nums cell 0 inks teal at the same moment.
    L2 "2 wants 4. Not seen, so record it."
       i hops to cell 1; wants cell 1 inks ochre; plaque `4 in seen?` pops at (70, 940) (no hit);
       0.8 s later seen.put(2, 1): row 1 reads "2 | 1"; nums cell 1 inks teal.
    L3 "4 wants 2, seen at index 1. Done."
       i hops to cell 2; plaque swaps to `2 in seen?`; seen.hit('2') (ochre flash, row 1);
       nums cells 1 and 2 ink ochre; red stamp "[1, 2]" pressed at (110, 1070).
       End: seen 3|0, 2|1; cells 1-2 ochre; answer stamp.
    L4 "Ask first, or 3 matches itself."
       question plaque and answer stamp leave; plaque `3 + 3 → [0, 0]` pops at (70, 940), nums
       cell 0 flashes red, then LC.strike (red) through the plaque. Hold to scene end.
  recap (paper; start: empty stage, seal 鍵 waiting unpressed)
    L1 "Choose the key."     row r0 slides in at y 590: chip I + "Choose the key" + mini plaque
                             `6 − num` at x 700.
    L2 "Ask the past."       row r1 at y 770: chip II + "Ask the past" + mini plaque `in seen?`.
    L3 "Record the present." row r2 at y 950: chip III + "Record the present" + one mini map row
                             "3 | 0" (LC.map rows 1, keyWidth 90, valWidth 90) at x 700.
    L4 "Trade memory for speed."
       title "Trade memory<br/>for speed" blurs in at top (108, 300); full nums row [3, 2, 4]
       pops at y 1130 with cells 1-2 ochre; seal 鍵 stamped onto the sun at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; the map
         filled before put() is named; any key other than 6 − num on screen
QA:      0.3 nums [3, 2, 4] visible with label (thumbnail) · end of hook L2: i on 2, j on 1, cells
         0-1 ochre · end of key L2: wants [3, 4, 2] under nums, teal · end of ask L2: "not yet" on
         empty map · end of record L3: seen 3|0, 2|1, row 1 flashed, "[1, 2]" stamped ·
         end of record L4: `3 + 3 → [0, 0]` struck · last frame: title + seal + nums row
```

## Worked example (checked by hand)

`nums = [3, 2, 4]`, `target = 6`, key = `6 − num`, map `seen` = num -> index, ask before record.

| i | num | wants (6 − num) | in seen? | then | seen after |
|---|---|---|---|---|---|
| 0 | 3 | 3 | no (empty) | record 3 -> 0 | {3: 0} |
| 1 | 2 | 4 | no | record 2 -> 1 | {3: 0, 2: 1} |
| 2 | 4 | 2 | yes, index 1 | return [1, 2] | — |

Trap (from the Two Sum article): record first and i = 0 stores 3 -> 0, then asks for 3 and
finds itself: `[0, 0]`, wrong.
