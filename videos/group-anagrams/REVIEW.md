# Group Anagrams: review

- **Calls made:** followed SPEC.md. Words row is size 160 (3-letter words fit with the kit's own text shrink, no override); `groups` map is 380+560 px at x 72, y 815. Map values grow through stacked overlay texts (`LC.groupAnagrams.vals/grow`), not `LC.swap`, because the kit's map CSS hides every span in a map cell. Key plaque in walk uses `LC.swap` on a fixed-size plaque. Trap shows a 5-slot excerpt `[1, 0, 0, 0, 1, …]` of the 26-slot count (true for eat), not the spec's `[1, 1, 0]`. The `words` label is moved to x 420 so the `i` tag on cell 0 does not cover it. Hook chips sit centred at y 700 (map is full width). Key note under the counts plaque says the other 23 letters count 0.
- **Script:** unchanged; voice gives 105 words, 56.68 s (above the 55 s target; `after` pauses could be trimmed if wanted).
- **Measured:** `check` 0 errors, 44 safe-zone warnings kept on purpose. 5 command runs (voice, check x2, snap x2).
- **Looked at:** contact sheets at 0.3, 6.9, 21.5, 24, 30.5, 38, 42, 46, 56.4 s. Not looked at: `snap --review` beats/seam/phone sheets, full-speed playback.
- **Weakest shot:** hook after L1 has a big empty lower half until the map arrives; trap strikes are static presses.

## Polish pass
- **Script:** hook L4 is now "One shared key groups them in one pass." (grounded in the article's key insight); `after` pauses trimmed and `tail` 0.5 on key, walk and trap. Voice re-run once: 107 words, 16 lines, **54.36 s**.
- **Colours:** group hues are teal, lavender, sky. Ochre is only for compare/lookup (hook sweep, map hit flash).
- **Hook fill:** a pair plaque (`eat vs tea` ... `eat vs bat`, then `tea vs tan`) sits under the row while j sweeps, swapping on each hop with `LC.swap`; it leaves with the stamp when the map arrives. The stamp moved to y 960. The empty map still arrives only on the line that names it.
- **trap.html:** `P` wrapper and `G.css()` removed (`G.plaque` and `G.label` inject the CSS themselves). The fix plaque now lands at line 2 + 2.2 s (pop ends about 0.3 s before the line ends); the other trap moves were pulled earlier to match.
- **Measured:** `check` 0 errors, 45 safe-zone warnings (kept). Voice 1, check 1, snap 1 this pass.
- **Looked at:** beats sheet and phone sheet (both read): nothing overlapping or early, groups map and key plaque clear of each other, trap picture inside the frame. Beats frames are mid-line, so the last states of walk L4 and trap L2 (answer stamp, fixed pair) were not re-viewed after the timing changes; the earlier pass showed them correct.
- **Weakest shot:** frame 0 of the hook still has an empty lower half (by design: nothing before it is named); trap strikes remain static presses.
