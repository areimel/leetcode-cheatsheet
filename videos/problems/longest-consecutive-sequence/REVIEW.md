# Longest Consecutive Sequence: review

- **Calls made:** followed SPEC.md with the lead's approved example `[100, 4, 200, 1, 3, 2]`. Instead of non-adjacent hops for the walk, the run is a separate growing row `run` ([1], then 1-4) under the `set` row, with the matching set cells inking teal as each run cell pops; the `x` tag only visits the loop order (cells 0, 1, 2, 3, 4, 5). Rows are size 135 at x 210 (nums y 450, set y 760, run y 940); the hook's nums row sits lower (y 620) to fill the frame. A status plaque (`199 in set? no → start`, swapped with LC.swap) sits at y 1110 and the "best 4" stamp beside it. Recap mini rows use 80 px cells. Shared setup in `lib.js` (`LC.longestConsecutive`).
- **Script:** unchanged from the story (97 spoken words, 16 lines, 54.57 s). `poster` 32 (end of walk line 3: run 1-2-3-4, "5 in set? no → stop").
- **Fix made during review:** `LC.out` leaves a blur filter that survives a later `LC.pop`, so the run cell popped in blurry the second time; replaced by `LC.longestConsecutive.drop` (plain opacity fade). Kit candidate: `LC.out` could reset its filter.
- **Measured:** `check` 0 errors, 50 `outside_safe_zone` warnings kept on purpose.
- **Looked at:** the beats sheet, then frames at 3.6, 6.8, 9.0, 19.0, 28.4, 32.4, 35.4, 40.2, 43, 54.3 s. Not looked at: the phone sheet and seam sheets individually, the walk's second `1 in set?` flash at full speed, any re-snap after the blur fix beyond those frames.
- **Weakest shot:** hook, lower half is empty until the last line's plaque; watch, the walk tag and second red cell land at the very end of line 1 (cell 4 red at 40.2 s, cell 1 only at about 41 s).
- **Facts:** set order is array order, not Python's iteration order (result identical).

## Polish pass
- **Duration:** 54.654 s (recap lines reworded, no other scene changed). `poster` stays 32.
- **Recap:** rows now match the chapters: I Find the start (`x − 1 ∉ set` plaque), II Walk the run (teal 1-4 cells, 80 px), III Keep the check (`x − 1 in set?` plaque), chip colours #d9776a, #6fb0a2, #d7a03a, then the time/space title. The spoken recap lines changed to "Find the start. Walk the run. Keep the check." (voice re-run once); "Hash set" is gone from the recap but still the first chapter's idea.
- **Tag on the set row:** the `x` tag in start, walk and watch was already on the **set** row, visiting it in the set row's order (which here is array order, not Python's hash order). The hook has no set row yet, so it shows no tag; its pictures are now two walks.
- **Run row:** its first cell shows the run's real first value: 100, then 200, then 1 (LC.setCell while hidden), then 2, 3, 4 pop in. It never shows a bare "1" for the 100 and 200 runs.
- **Watch L1:** the second red hop now lands at about 2.4 s of a 2.7 s line; dead `Math.max` removed.
- **lib.js:** `A.Q` (the repeated plaque text) and `A.len(c, i)` (line length) moved there; `drop` removed, scenes use `LC.out` + `LC.pop` again (kit now resets the filter).
- **Hook fill:** frame 0 still shows only `nums` (subject). Line 2 now pops two rows, "from 1" (teal 1-4) and "from 2" (red 2-4) under it, so the re-walk is visible and the zone down to y 1100 is used; the O(n²) stamp sits beside the second row, and the rows leave on line 4 for the `x − 1 in set?` plaque.
- **Seen:** `check` 0 errors (53 safe-zone warnings); beats and phone sheets read. **Not seen:** the walk-line-3 frames after this pass (unchanged code except run values), full-speed playback.
- **Weakest shot:** hook frame 0 and the first 4 s, where the lower two thirds are still empty (frame 0 must show only the subject).
