# Minimum Window Substring: spec

Example `s = "ABDOBAC"`, `t = "ABC"` (answer BAC); trap `s = "ABA"`, `t = "AA"` (answer ABA). Seal 含.
Look: the kit plus `lib.js` (`LC.minWindow`: row, window, left/right tags, inks, plaques). Grounds: hook paper, I dawn, II dusk, III night, recap paper.
Colours: teal = counted letters / best, ochre = needed letters, red = dropped or wrong, coral window, lavender brute scan.
Shots (scene lines in order; built from `compositions/*.html`):
- hook: t plaque and row at frame 0. L1 A, B, C flash ochre. L2 lavender scan 0..6, restarts at 1, "too slow" stamp. L3 scan clears, coral window grows to [0,2].
- missing: L1 `missing 3` pops. L2 A, B, C ink ochre, count 2, 1, 0... shows 2, 1, 0.
- walk: L1 right walks 0..6, A, B, C teal, count 2, 1, 0. L2 left steps to 4, cells 0-3 fade, 4-5 teal. L3 `6 - 4 + 1 = 3`, `best 3`. L4 B inks red and leaves, left on 5, missing 1, stamp BAC.
- count: L1 set plaque, window on first A. L2 set struck, missing 2 to 1 to 0 as window grows to ABA, stamp ABA.
- recap: three rows, then time/space plaque, seal.
