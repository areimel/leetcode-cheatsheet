# Sliding Window: spec

```text
GOAL:    The viewer can name the three steps of the window loop (grow the right, shrink the left
         until the rule holds, record the length) and why the whole thing is one pass.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 51 s (estimate); narration is the clock (cues.json), no beat grid. Poster = end of
         shrink line 2, window on "bca" (about 30 s; reset `poster` from cues.json).
LOOK:    the kit (videos/_kit/css), as linked-list: paper, ink 5 px lines, vermilion rationed to the
         seal, the left tag, the duplicate letter, strikes and stamps. Specific to this film: a row of
         letter cells and the kit's sliding window frame, which is the hero object of every chapter.
OBJECTS: row    = LC.cells values ['a','b','c','a','b','c','b','b'], size 110, y 700, index numbers
                  on, label `s = "abcabcbb"` (8 cells x 105 px pitch = 845 px wide, x 118-963)
         win    = LC.window on row, id "<scene>-win", coral; reveal with LC.show, move with LC.windowTo
         brute  = LC.window on row, lavender (hook only)
         left   = LC.tag on row, text "left", red, dir up
         right  = LC.tag on row, text "right", indigo, dir down
         length = lc-code plaque centred at y 1040, e.g. `3 − 1 + 1 = 3` (em on the result);
                  a new value = a new plaque cross-faded in
         best   = lc-code plaque `best 3`, teal background, top-right at (700, 440)
         "left behind" cell = opacity 0.35
MOTION:  the kit's defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops 0.42 s
         with a 40 px arc, windowTo power2.inOut 0.45 s (0.3 s in the hook's brute scan). Scene change
         = LC.screen: grow from 'down', shrink from 'left', record from 'up', recap from 'right'.
         Grounds: hook paper, grow night, shrink dawn, record dusk, recap paper.
SHOTS:   (one entry per narration line; "L3" = line 3 of that scene)
  hook (paper; frame 0 already shows the eight letter cells with label and index numbers, seal 窓
        top-right as in linked-list)
    L1 "Find the longest substring with no repeated letter."
       cells 0 and 3 (the two a's) ink red together, hold 0.6 s, and ink back to paper.
    L2 "The slow way restarts at every letter."
       brute (lavender) shows on [0,0] and grows [0,1], [0,2], [0,3] (0.3 s each); on reaching 3,
       cell 3 inks red; then brute snaps back (0.2 s) to [1,1], cell 3 back to paper, and grows to
       [1,2] again. End: brute on [1,2].
    L3 "Most of that work was already done."
       cells 1 and 2 ink ochre; red stamp "again" pressed just below them at y 880.
    L4 "A window slides instead, in three steps."
       brute, stamp and ochre leave (0.16 s); chips I II III (#d9776a, #6fb0a2, #d7a03a) stamped in a
       row centred at y 1010, 0.28 s apart. End: row + three chips.
  grow (night; start: row only)
    L1 "One: grow. Move the right edge one letter."
       tag right pops on cell 0 and win (coral) shows on [0,0]; cell 0 inks teal; then right hops to
       1, windowTo [0,1], cell 1 inks teal.
    L2 "A, B, C: three letters, all different."
       right hops to 2, windowTo [0,2], cell 2 inks teal. End: win [0,2], right on 2, cells 0-2 teal.
  shrink (dawn; start: row, win [0,2] shown, right on 2, cells 0-2 teal)
    L1 "Two: the next A breaks the rule."
       right hops to 3, windowTo [0,3]; cells 0 and 3 ink red together. End: win [0,3], a...a red.
    L2 "Shrink from the left until it holds again."
       tag left pops on cell 0, hops to 1; windowTo [1,3]; cell 0 fades to 0.35; cell 3 re-inks teal.
       End: win [1,3] on "bca", left on 1, right on 3, cells 1-3 teal, cell 0 faded.
  record (dusk; start: cell 0 faded, win [1,3], left on 1, right on 3, cells 1-3 teal)
    L1 "Three: record the length once the rule holds."
       best plaque `best 3` (teal) stamped at (700, 440).
    L2 "Right minus left plus one: three."
       length plaque `3 − 1 + 1 = 3` pops at y 1040.
    L3 "The window slides on, and never beats three."
       four steps, 0.6 s apart. Each step: right hops one cell, left hops to its new cell, windowTo the
       new span, cells now outside the window fade to 0.35, and the length plaque swaps:
         right 4, left 2: [2,4] "cab"  `4 − 2 + 1 = 3`
         right 5, left 3: [3,5] "abc"  `5 − 3 + 1 = 3`
         right 6, left 5: [5,6] "cb"   `6 − 5 + 1 = 2`
         right 7, left 7: [7,7] "b"    `7 − 7 + 1 = 1`
       Best stays `best 3`; at the end a red stamp "3" is pressed on it. End: win [7,7], both tags
       on 7, cells 0-6 faded, best 3 stamped.
  recap (paper; start: empty stage, seal 窓 waiting unpressed)
    L1 "Grow the right."   row r0 at y 590: chip I + "Grow the right" + mini row of 4 letter cells
                           (size 62) at x 700 with a coral window on cells 0-2.
    L2 "Shrink the left."  row r1 at y 770: chip II + "Shrink the left" + mini row, window on 1-3,
                           cell 0 faded.
    L3 "Record the best."  row r2 at y 950: chip III + "Record the best" + mini plaque `best 3`.
    L4 "Each letter enters once and leaves at most once."
       title "Each letter enters once,<br/>leaves at most once" blurs in at top (108, 300); full row
       "abcabcbb" pops at y 1130 (size 90) with the window on [0,2]; seal 窓 stamped onto the sun
       at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; the left
         edge ever moving backwards; a window containing a repeated letter after a shrink
QA:      0.3 eight letter cells visible (thumbnail) · end of hook L2: brute back on [1,2] ·
         end of grow L2: win [0,2], cells 0-2 teal · end of shrink L1: win [0,3], cells 0 and 3 red ·
         end of shrink L2: win [1,3], cell 0 faded · end of record L3: win [7,7], best 3 stamped
```

## Worked example (checked by hand, template version: shrink one step at a time)

`s = "abcabcbb"`. Rule: no repeated letter in `[left, right]`. Record `right − left + 1` after shrinking.

| right | letter | window before shrink | shrink | window after | length | best |
|---|---|---|---|---|---|---|
| 0 | a | [0,0] "a" | — | [0,0] | 1 | 1 |
| 1 | b | [0,1] "ab" | — | [0,1] | 2 | 2 |
| 2 | c | [0,2] "abc" | — | [0,2] | 3 | 3 |
| 3 | a | [0,3] "abca" | drop a (left 1) | [1,3] "bca" | 3 | 3 |
| 4 | b | [1,4] "bcab" | drop b (left 2) | [2,4] "cab" | 3 | 3 |
| 5 | c | [2,5] "cabc" | drop c (left 3) | [3,5] "abc" | 3 | 3 |
| 6 | b | [3,6] "abcb" | drop a, b (left 5) | [5,6] "cb" | 2 | 3 |
| 7 | b | [5,7] "cbb" | drop c, b (left 7) | [7,7] "b" | 1 | 3 |

Answer 3. The problem article's last-seen-index jump gives the same `left` at every step.
