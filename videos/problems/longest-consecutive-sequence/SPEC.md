# Longest Consecutive Sequence: spec

```text
GOAL:    The viewer can say why you only start counting at a run's first number (x - 1 not in the
         set), and how that keeps the whole thing O(n).
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 48 s (estimate); narration is the clock (cues.json). Poster = end of walk line 3
         (run 1-2-3-4 inked); reset `poster` from cues.json after `voice`.
LOOK:    the kit, as arrays-hashing (paper hook/recap, ink lines, vermilion rationed to the seal,
         strikes and the answer stamp). Colour roles: indigo = pointer / current number, ochre =
         looked up / skipped, teal = in the run (kept), red = wrong, the O(n²) stamp and the answer.
         Specific: two rows of cells, `nums` and `set`, and a run-length plaque.
OBJECTS: nums = LC.cells values [100, 4, 200, 1, 3, 2], size 120, gap 0, y 540, index on,
                label "nums" (above cell 0 if no room left of the row); row x = centred (180..900)
         set  = LC.cells values [100, 4, 200, 1, 3, 2], size 120, y 780, index off, label "set",
                same x (set[i] sits under nums[i]). Array order, not Python's hash order (see doubts).
         i    = LC.tag on `set`, text "x", indigo, dir up (current number)
         e    = LC.tag on `set`, text "end", teal, dir down (the run's tip, only in walk L3)
         plaque (lc-code) `x − 1 in set?` at (70, 960); run plaque `run = 1` (lc-code, em on the
         number) at (70, 1060); answer stamp (red) "4" at (110, 1090)
         Cell indices: 100->0, 4->1, 200->2, 1->3, 3->4, 2->5.
MOTION:  the kit's defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops
         0.42 s with a 40 px arc, LC.swap for plaque text changes. Scene change = LC.screen: start
         from 'left', walk from 'down', watch from 'right', recap from 'up'.
         Grounds: hook paper, start dawn, walk dusk, watch night, recap paper.
SHOTS:   (one entry per narration line; "L3" = line 3 of that scene)
  hook (paper; frame 0 already shows nums [100, 4, 200, 1, 3, 2] with label and index numbers, and
        the seal 連 top-right as in linked-list)
    L1 "Find the longest run of consecutive numbers."
       cells 3, 5, 4, 1 (values 1, 2, 3, 4) ink teal one after another, in value order
       (1, 2, 3, 4), 0.35 s apart, so the run lights up across the scattered row. Cells 0 and 2 stay
       plain. End: four teal cells.
    L2 "Counting from every number re-walks runs."
       tag "x" (indigo, up) pops on nums cell 3 (value 1) and hops to cell 5, 4, 1 (2, 3, 4);
       then a second tag "x" (red, dir down) pops on cell 5 (value 2) and hops to 4, 1 (3, 4):
       the same cells walked again. Each cell the second tag lands on flashes ochre. End: indigo
       x on cell 1, red x on cell 1, ochre flashes fading.
    L3 "That drifts to n squared."
       both tags leave (0.16 s); red stamp "O(n²)" pressed at centre, y 900. End: stamp.
    L4 "One check removes the waste."
       stamp leaves; plaque `x − 1 in set?` pops at (70, 960) with the em on `x − 1`; the teal inks
       stay. End: nums with teal run, plaque.
  start (dawn; start: nums row only, all plain)
    L1 "Put every number in a set."
       the `set` row drops in one cell at a time under nums 0..5 (0.25 s stagger, LC.pop), each
       value fading in as it lands. End: nums and set, both plain.
    L2 "Start a run only if x − 1 is missing."
       tag "x" (indigo, up) pops on set cell 3 (value 1); plaque `x − 1 in set?` pops at (70, 960);
       0.5 s later a small ochre text "0: missing" appears beside the plaque and set cell 3 inks
       indigo with a stamp-sized "start" chip (#d9776a) above it. End: x on 3, plaque, "0: missing",
       cell 3 indigo.
  walk (dusk; start: nums and set plain, tag x on set cell 0 (value 100), plaque `x − 1 in set?`
        at (70, 960), run plaque `run = 0` at (70, 1060); nothing inked)
    L1 "100 starts: no 99. A run of one."
       small ochre text "99: missing" swaps into the plaque line; set cell 0 inks teal; run plaque
       swaps to `run = 1`. End: cell 0 teal, run = 1.
    L2 "4 has a 3, skip. 200 starts."
       x hops to cell 1 (value 4); plaque text "3: found"; cell 1 inks ochre, a red "skip" tag-text
       (not a strike) above it; 0.8 s later x hops to cell 2 (value 200), "199: missing", cell 2
       inks teal, run swaps `run = 1`. Cell 1 stays ochre. End: x on 2, cells 0 and 2 teal,
       cell 1 ochre.
    L3 "1 starts. Walk 2, 3, 4. Stop at 5."
       x hops to cell 3 (value 1), "0: missing", cell 3 inks teal, `run = 1`; then tag "end"
       (teal, down) pops on cell 3 and hops to cell 5 (value 2), cell 4 (value 3), cell 1 (value 4),
       one hop per word, each landing cell inking teal and run swapping 2, 3, 4; last, plaque text
       "5: missing" swaps in. Cell 1 goes ochre -> teal. End: end on cell 1, cells 3, 5, 4, 1 teal,
       run = 4, "5: missing".
    L4 "Best is 4. Skip 3 and 2."
       red stamp "4" pressed at (110, 1090) (best = 4). Then end tag leaves; x hops to cell 4
       (value 3), ochre, then cell 5 (value 2), ochre, with a small "skip" each; stamp stays.
       End: x on cell 5, stamp, cells 4 and 5 ochre (skipped), cells 3 and 1 teal.
  watch (night; start: nums and set, set cells 3, 5, 4, 1 teal, tag x on set cell 5 (value 2))
    L1 "Skip the check, and 2 re-walks 3 and 4."
       plaque `x − 1 in set?` pops at (70, 960), then a red LC.strike goes through it; tag "end"
       (red, down) pops on cell 5 and hops to cell 4 (3) then cell 1 (4); each cell it lands on
       flashes red. End: plaque struck, end on cell 1.
    L2 "On 1 to n, that is n squared."
       strike and tags stay; red stamp "O(n²)" pressed at (110, 1090); under the stamp a one-line
       lc-code `1, 2, ..., n` pops at (70, 1010). End: stamp.
  recap (paper; start: empty stage, seal 連 waiting unpressed)
    L1 "Hash set."      row r0 slides in at y 590: chip I (#d9776a) + "Hash set" + a mini cell row
                        [1, 2, 3] (size 60) at x 700.
    L2 "Find the start." row r1 at y 770: chip II + "Find the start" + mini plaque `x − 1 ∉ set`.
    L3 "Walk the run."  row r2 at y 950: chip III + "Walk the run" + mini teal cell row [1, 2, 3, 4].
    L4 "O(n) time, O(n) space."
       title "O(n) time<br/>O(n) space" blurs in at top (108, 300); full nums row
       [100, 4, 200, 1, 3, 2] pops at y 1130, cells 3, 5, 4, 1 teal; seal 連 stamped onto the sun
       at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; the set row
         filled before it is named; any array other than [100, 4, 200, 1, 3, 2]; sorted order
QA:      0.3 nums visible with label (thumbnail) · end of hook L1: cells 3, 5, 4, 1 teal ·
         end of hook L3: "O(n²)" stamp · end of start L2: x on value 1, "0: missing", start chip ·
         end of walk L2: 100 and 200 teal, 4 ochre · end of walk L3: run = 4, "5: missing", four
         teal cells · end of walk L4: "4" stamp, x on value 2 · end of watch L1: plaque struck, red
         end on value 4 · last frame: title + seal + nums row
```

## Worked example (checked by hand against solution.py)

`nums = [100, 4, 200, 1, 3, 2]`, `values = {100, 4, 200, 1, 3, 2}`, `best = 0`.
Loop in array order (Python's set order differs, the result does not):

| num | num-1 in set? | start? | walk | run length | best |
|---|---|---|---|---|---|
| 100 | 99 no | yes | 101 not in set | 1 | 1 |
| 4 | 3 yes | no, skip | - | - | 1 |
| 200 | 199 no | yes | 201 not in set | 1 | 1 |
| 1 | 0 no | yes | 2, 3, 4 in set, 5 not | 4 | 4 |
| 3 | 2 yes | no, skip | - | - | 4 |
| 2 | 1 yes | no, skip | - | - | 4 |

Answer 4. Total work: outer loop visits 6 numbers, the only inner walk steps over 2, 3, 4 once.
Trap (article "Watch out for"): without the start check, 2 would walk 3, 4 again and 3 would
walk 4 again, O(n²) on `[1, 2, ..., n]`.

Doubts for the lead: (1) `set` order in the diagram is array order; real Python iterates a set
of small ints in roughly sorted-by-hash order (1, 2, 3, 4, 100, 200 here), but the article's
framing is "the outer loop", so array order is simplest and the result is the same. (2) The walk
hops between non-adjacent cells (1 -> 2 -> 3 -> 4 sit at indices 3, 5, 4, 1); the arc hop reads
fine but the builder should check the end tag does not collide with the index numbers.
(3) Recap mini rows use LC.cells at size 60; the kit says min 80 px for rows, so use size 80 if
60 looks too small.

## Drift after polish (REVIEW.md has the reasons)
- Rows: nums y 450 (hook: y 500), set y 760, run y 940, all size 135 at x 210. Run row is a separate row of cells, first cell shows the real run start (100, 200, 1), then 2, 3, 4; the x tag only visits the set row.
- Hook L2: rows "from 1" [1,2,3,4] (teal, y 770) and "from 2" [2,3,4] (red, y 930) replace the two tags; stamp O(n²) at (650, 960); L4 plaque at y 1050.
- Walk: status plaque at y 1110 swaps text per step; "best 4" stamp at (760, 1090). Watch: plaque `x − 1 in set?` at y 1050, struck; red `walk` tag hops 3 then 4; `1, 2, 3, ..., n` plaque and O(n²) stamp at y 1090.
- Recap: rows I Find the start, II Walk the run, III Keep the check (script lines changed to match); mini pictures at x 620; final title "O(n) time / O(n) space".
