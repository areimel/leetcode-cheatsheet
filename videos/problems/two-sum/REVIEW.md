# Two Sum: review

Calls made
- Hook nums at y 560 (size 190) so the six arcs (60/130/200) clear the frame and the 3-row map sits below the index numbers; no fewer-arcs fallback needed.
- Partner shows only the partner cell `7` (`wants: 'one'` in LC.twoSum.setup). A full wants row with hidden cells left a grey band.
- Trap: the same-cell self-loop arc looks right, so the "3 = 3" fallback was not used. Two maps (bad, good) share one spot; the bad one clears first.
- Polish: all setup now goes through `LC.twoSum.setup` (hook, partner, walk, trap); trap uses the shared `ts-ans` class.
- Length 59.1 s -> 54.2 s: pauses cut (trap L3 `after` 1.8 -> 0.3, others 0.1-0.2), `tail` 0.4 on partner, walk, trap. The fixed trap run (put 3 at +0.45, put 5 at +0.9, hit +1.4, stamp +1.6) now sits inside its 1.7 s line.
- Poster 32 s (walk answer stamp).

Measured: `check` 0 errors (37 warnings). Beats and phone sheets read in full: nothing overlaps or is clipped, no piece before its line, text reads at phone width.
Only looked at: sheets sample settled and mid-transition frames, so the walk L3/L4 beats, the trap answer stamp and the recap end card were checked only in the earlier targeted snaps (before the retime).
Weakest shot: hook frame 0 (one row, lots of empty paper), kept on purpose.
Warnings kept: outside_safe_zone (docs-site video).
