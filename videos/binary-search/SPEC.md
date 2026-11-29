# Binary Search: spec

```text
GOAL:    The viewer can run inclusive binary search by hand and knows it also finds a "first true".
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 52 s estimated (106 spoken words, 15 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper ground, ink lines, vermilion rationed to the
         seal, the `mid` tag and strikes. Specific to this video: the live range [lo, hi] is the kit's
         window frame; ruled-out cells dim to 35% opacity; the found cell inks green; in chapter III
         false cells ink coral and true cells ink green
OBJECTS: nums    = LC.cells, values [-1, 0, 3, 5, 9, 12], y 640, size 120, index numbers on, no label
         target  = plaque "target 9", top right of the diagram zone (x ~ 720, y ~ 450)
         range   = LC.window on nums (the [lo, hi] frame)
         lo, hi  = LC.tag on nums, teal "lo" and ochre "hi", BELOW the row (under the index numbers)
         mid     = LC.tag on nums, red "mid", ABOVE the row
         code    = .lc-code plaque, y ~ 1040, centred
         test    = LC.cells, values ["F","F","F","F","T","T"], y 920, size 120, index:false, with a
                   LC.label "nums[i] ≥ 9 ?" at y ~ 860 over its left end (the row's own label would sit off-frame)
MOTION:  as linked-list: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops
         power2.inOut 0.42 s with a 40-90 px arc; window moves with LC.windowTo 0.5 s; scene change =
         sliding screen 0.55 s, vary `from` (middle: left, half: right, first: top)
GROUNDS: hook paper · middle night · half dawn · first dusk · recap paper
```

## SHOTS (one entry per narration line)

### hook (paper)
Frame 0: `nums` row with index numbers 0-5. Nothing else.
1. "A scan for 9 checks cell after cell." — `target` plaque pops. A ring token lands on cell 0
   and hops 1 → 2 → 3 → 4 (0.35 s each), leaving a small ink tick under each cell it leaves; on
   cell 4 the cell inks green. End: ticks under 0-3, ring on 4, cell 4 green.
2. "That ignores that the row is sorted." — ring fades; one red strike through the ticks; then an
   ink staircase line is drawn under the index numbers, low at cell 0 rising to cell 5, with the
   word "sorted" at its right end. End: strike, staircase, "sorted".
3. "Three ideas halve the range every step." — strike and ticks fade, cell 4 un-inks. `range`
   frame lands around cells 0-5 and chip I presses above its centre; frame shrinks to 3-5, chip II
   presses above it; frame shrinks to cell 4, chip III presses above it (0.6 s per step; these are
   the real ranges the search will take). End: frame on 4, chips I, II, III stepping right.

### middle (night), card I
Start: `nums`, `target` plaque. No tags, no frame.
1. "One: lo and hi mark where 9 could be." — `lo` drops onto cell 0, `hi` onto cell 5, then the
   `range` frame is drawn around 0-5. End: lo 0, hi 5, frame 0-5.
2. "Check the middle: lo plus half the gap." — `code` plaque `mid = lo + (hi - lo) // 2` lands; a
   second line `0 + 5 // 2 = 2` types in under it; `mid` drops onto cell 2 (value 3).
   End: lo 0, hi 5, mid 2, both plaque lines.

### half (dawn), card II
Start: lo 0, hi 5, mid 2, frame 0-5, `target`. No code plaque.
1. "Two: 3 < 9, so drop the left half." — plaque "3 < 9" pops beside `mid`; one red strike across
   cells 0-2, which then dim to 35%. End: cells 0-2 dim, plaque fades.
2. "Mid is out too: lo = mid + 1." — `lo` hops 0 → 3; frame slides to 3-5; `code` plaque
   `lo = mid + 1` lands with `+ 1` highlighted. End: lo 3, hi 5, mid still on 2, frame 3-5.
3. "New middle: 9. Found at index 4." — `code` becomes `mid = 3 + (5 - 3) // 2 = 4`; `mid` hops
   2 → 4; cell 4 inks green; stamp "return 4" presses under the dimmed cells 0-2 (x ~ 300, y ~ 940),
   clear of the lo/hi tags.
   End: lo 3, hi 5, mid 4, cell 4 green, stamp.

### first (dusk), card III
Start: `nums` all paper and full opacity, `target` plaque. No tags, no frame.
1. "Three: any test that flips once works too." — label "nums[i] ≥ 9 ?" blurs in, then the `test`
   row lands left to right under `nums`: F F F F T T. End: both rows.
2. "False, false, false, then true stays true." — test cells 0-3 ink coral one by one, then 4-5 ink
   green; an ink vertical rule is drawn between columns 3 and 4 through both rows.
   End: coral/green test row, rule.
3. "Minimum speed, first bad version: find the first true." — two small plaques "minimum speed"
   and "first bad version" land at the right, y ~ 1080. Then a ring token hops along the `test`
   row through the "first true" template's mids, 3 → 5 → 4 (lo 0, hi 6: mid 3 is F so lo = 4;
   mid 5 is T so hi = 5; mid 4 is T so hi = 4; stop, answer 4), and settles on cell 4; stamp "4".
   End: ring on test cell 4, stamp, plaques.

### recap (paper)
Three rows, each printed (title 64 px, left at x 120) on its line with a mini picture at the right:
1. "Look in the middle." — row at y 480; mini 5-cell row with a red mid tag on the centre cell.
2. "Drop the half." — row at y 660; the same mini row with its left half struck and dimmed.
3. "Find the first true." — row at y 840; mini F F T T with a ring on the first T.
4. "Each look throws half away." — the `nums` row (size 80) with cell 4 green lands at y ~ 980, the
   line prints under it (serif 56 px), then seal 半 presses.

```text
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         lo/hi/mid tags stacked on the same side of the row
QA:      0.3   nums row with index numbers visible (thumbnail)
         end of hook line 3      frame on cell 4, chips I II III stepping right
         end of middle line 2    lo 0, hi 5, mid 2, code plaque with "= 2"
         end of half line 1      cells 0-2 struck and dim
         end of half line 3      lo 3, hi 5, mid 4, cell 4 green, "return 4"
         end of first line 3     test row F F F F T T coral/green, ring + "4" on cell 4
```
