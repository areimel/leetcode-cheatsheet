# Heap: review

- **Calls made:** storyline A (SPEC.md); seal 山; Kokoro `bm_george`. Four `after` pauses trimmed (hook line 2 0.7 to 0.5, cap line 1 0.6 to 0.4, cap line 3 1.8 to 1.4, root line 4 0.4 to 0.2) because the first voice pass ran 57.9 s; no words changed. Film is 56.9 s. Poster set to 41 s (tree, answer stamp).
- **Heap technique (kit need):** the same ~45-line local helper sits at the top of `top`, `cap` and `root`: an `LC.tree` of five placeholder slots, all hidden; nodes never move. A fill pops the node and fades its edge; a value change cross-fades stacked number spans (built at build time, only opacity tweens, seek-safe); a swap is two cross-fades plus a brief sky ink on both; a pop empties the last slot. A flying copy (`fly`) carries a number from the row into a slot. This should become a kit piece (`LC.heap`) if a second video needs it.
- **Deviations from SPEC:** root scene row order is stamp, `O(n log k)`, struck `O(n log n)` side by side under the loop (not code left of the stamp) so three plaques fit in 54-930 px; "top four" is ink, not ochre (contrast 1.2:1 failed); recap pictures are drawn smaller and the final heap sits at y 910 with the seal beneath the line.
- **Measured:** `check` 0 errors; 43 warnings, all `outside_safe_zone` (kept on purpose, plays on the docs site).
- **Looked at:** beat sheet, QA frames (0.3, 6.6, 14.5, 18.7, 23, 26.3, 31.2, 38.9, 41.5, 45.5, 49.5, 54.5 s) and the final two re-snaps. Not looked at: the seam sheets and phone sheet individually, the last hook strike angle change (-2 degrees), and nothing was watched at speed or listened to.
- **Weakest shot:** the cap fast-forward (four rounds in about 4.5 s): the flyer, the out cell and the cross-fades overlap, so it reads as quick churn, which is the intent but is hard to follow frame by frame. Out-pile numbers are partly covered by their strike.

## Polish pass
- Shared setup moved to `lib.js` (`LC.heap.setup`, `LC.heap.outPile`, shared plaque CSS). Slot number changes now use the kit's `LC.swap`. Scene code before: about 413 lines in five scenes; after: five scenes plus a 62-line `lib.js`.
- Cap fast-forward slowed to one beat per round (1.35 s: number flies in, smallest hops to the pile, heap settles); line 3 `after` raised to 2.3 s, other pauses trimmed; film is 57.1 s.
- Hook strike re-snapped: it now runs level across the five struck cells.
- Phone sheet read: tree numbers, plaques and captions stay legible at 360 px; the out-pile cells are small and their strikes cover the numbers there.
