# Stack: spec

```text
GOAL:    The viewer can run the monotonic stack on a small input and say why it is one pass.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 52 s estimated (103 spoken words, 15 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper ground, ink lines, vermilion rationed to the
         seal, the "today" tag and strikes. Specific to this video: waiting days are inked ochre,
         resolved waits are inked teal; the stack holds INDICES (the article's stack of indices),
         with each index's temperature as a small mono label beside its stack cell
OBJECTS: temps   = LC.cells, values [75, 71, 69, 72, 76], y 470, size 110, index numbers on, label "temp"
         wait    = LC.cells, values ["?","?","?","?","?"], y 670, size 110, index:false, label "wait"
         tray    = LC.stack, y 830, size 100, capacity 3, centred; floor ~1126; label "waiting"
                   (stack cell tops: slot 0 y 1020, slot 1 y 925, slot 2 y 830)
         today   = LC.tag on temps, text "today", colour red, above the row
         tlabel  = LC.label, mono 34 px, ink, 30 px right of the tray, centred on a stack cell
MOTION:  as linked-list: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s, hops power2.inOut
         0.42 s; stack push = the kit's drop (bounce 0.55 s), pop = the kit's lift-and-fade 0.4 s;
         scene change = sliding screen 0.55 s, vary `from` (waiting: right, beaten: bottom, once: left)
GROUNDS: hook paper · waiting dawn · beaten night · once dusk · recap paper
```

## SHOTS (one entry per narration line)

Any scene that starts mid-story rebuilds the previous end state at t = 0 (stack cells pushed at
t = 0 so the screen entrance hides the drop).

### hook (paper)
Frame 0: `temps` row (with index numbers 0-4 and its "temp" label) and the empty `tray` with no label.
1. "For each day, how long until it gets warmer?" — `wait` row of five "?" cells lands under
   `temps`, left to right, 0.08 s apart, with its "wait" label. End: two rows + empty tray.
2. "Brute force rescans right from every day." — a ring token starts on temps cell 0 and hops
   1 → 2 → 3 → 4 (0.3 s each), an ink trail drawn under the cells it passes; it stops on 4 (76).
   Then it jumps back to cell 1 and hops 2 → 3 (stops on 72) with a second trail. Stamp "O(n²)"
   lands right of the tray (x ~ 840, y ~ 960). End: two trails, stamp, ring on cell 3.
3. "Three stack steps do it in one pass." — ring and trails fade (0.16 s); chapter chips I, II, III
   (card colours) drop into the tray as three stack pushes, I at the bottom, III on top.
   End: tray holds I, II, III; stamp still there.

### waiting (dawn), card I
Start: `temps` (all paper), `wait` all "?", empty `tray`. No `today` tag yet.
1. "One: push each day's index while it waits." — tray label "waiting" pops. `today` lands on
   temps cell 0; push "0" into the tray and ink temps cell 0 ochre. Hop to cell 1, push "1", ink
   ochre. Hop to cell 2, push "2", ink ochre (0.9 s per day). End: stack bottom → top 0, 1, 2;
   temps cells 0-2 ochre; `today` on cell 2.
2. "Bottom to top, the temperatures never go up." — tlabels "75", "71", "69" appear beside stack
   slots 0, 1, 2 in that order (blurIn, 0.25 s apart); then an ink arrow is drawn down the right
   of the labels from "75" to "69" (pointing down). End: labels + arrow.

### beaten (night), card II
Start: end of waiting (stack 0, 1, 2 with tlabels 75 / 71 / 69, temps 0-2 ochre, `today` on 2,
wait all "?"). No arrow.
1. "Two: a warmer day pops what it beats." — `today` hops to cell 3 (72). Plaque "72 > 69" beside
   the stack top; stack slot 2 ("2") pops with its tlabel; temps cell 2 un-inks to paper.
   End: stack 0, 1; plaque gone.
2. "Each pop writes its wait: i − j." — code plaque `answer[j] = i - j` lands left of the tray (x ~ 80,
   y ~ 1000). wait cell 2 becomes "1" and inks teal, with a small label "3 − 2" above it. Then plaque
   "72 > 71", stack slot 1 ("1") pops, temps cell 1 un-inks, wait cell 1 becomes "2" (teal, "3 − 1").
   End: stack 0; wait = ? 2 1 ? ?.
3. "72 stops at 75 and waits." — plaque "72 < 75" beside stack slot 0, ink-ruled (no pop); then
   push "3" (temps cell 3 inks ochre, tlabel "72"). End: stack 0, 3 with tlabels 75 / 72;
   `today` on 3; wait = ? 2 1 ? ?.

### once (dusk), card III
Start: end of beaten (no plaques except the code plaque, which is gone).
1. "Three: 76 clears the rest of the stack." — `today` hops to cell 4 (76). Stack slot 1 ("3")
   pops: wait cell 3 → "1" (teal, "4 − 3"). Stack slot 0 ("0") pops: wait cell 0 → "4" (teal,
   "4 − 0") and an ink arc is drawn over `temps` from cell 0 to cell 4. Then push "4" (temps cell 4
   ochre, tlabel "76"). End: stack 4; wait = 4 2 1 1 ?.
2. "Day 4 is left over: zero." — wait cell 4 becomes "0" (stays paper, not teal); arc fades.
   End: wait = 4 2 1 1 0; "4" still on the stack.
3. "Pushed once, popped at most once: O(n)." — tally plaque "5 in · 4 out" lands right of the
   tray, then stamp "O(n)" presses under it. End: tally + stamp.

### recap (paper)
Three rows, each printed (title 64 px, left at x 120) on its line with a mini picture at the right:
1. "The waiting stack." — row at y 480; mini tray holding 0, 1, 2 (size 60).
2. "Pop when beaten." — row at y 660; mini cell lifting out of a mini tray with a teal "1" beside it.
3. "Once in, once out." — row at y 840; a down arrow and an up arrow beside one mini cell.
4. "The newest unfinished thing is always on top." — a small `wait` row 4 2 1 1 0 (size 70,
   teal except the 0) lands at y ~ 960, the line prints under it at y ~ 1060 (serif 56 px, two
   lines), then seal 積 presses.

```text
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         the stack holding temperatures instead of indices
QA:      0.3   temps row + empty tray visible (thumbnail)
         end of hook line 2      two scan trails and "O(n²)" stamp
         end of waiting line 1   stack 0,1,2; temps 0-2 ochre; today on 2
         end of beaten line 2    stack holds only 0; wait = ? 2 1 ? ?
         end of once line 1      stack holds only 4; wait = 4 2 1 1 ?; arc from cell 0 to 4
         end of recap line 4     three rows, final line, seal
```
