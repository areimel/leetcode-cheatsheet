# 1-D Dynamic Programming: review

- **Calls made:** storyline A (STORYLINES.md); seal 記; voice unchanged. House Robber `[2,7,9,3,1]`, best = 0,2,7,11,11,12. Polish pass: cells 140 px, houses row y 424, best row y 820 (spec 560/820; the tree and the arcs need the room), shared setup in `lib.js` (`LC.dp`), best offset one pitch left so best[i] sits under house i-1. No spoken line or fact changed.
- **Kit pieces:** the local arc helper is gone; `LC.arc`/`LC.arcDraw` draw every "comes from" arrow. **Local:** (2) recursion tree folding into a row: the `LC.tree` nodes are tweened by x/y onto the best cells and faded, edges faded; (3) centred label plaque (choice).
- **Deviations from SPEC:** `two_back` / `one_back` tags sit one up, one down in `roll` (two `down` tags 105 px apart overlap); in recap they sit 190 px apart. Skip/rob tags are small plaques at the arc peaks (not `LC.tag` flags, which would collide with the arcs). Recap best row sits at y 1250 (bottom safe-zone warnings).
- **Measured:** `check` 0 errors, 34 warnings: `outside_safe_zone` (expected) plus one `content_overlap` (`hook-b-i2` at 9.4 s: a tree node flying over the best index; transient, on purpose). Contrast warnings fixed (tag text, coral ink).
- **Looked at:** beats sheet and phone sheet (polish pass), QA frames at 29.9, 33 and 56.3 s after the last fix; earlier pass: 0.5-54.2 s frames. Not looked at: the seam sheets; nothing watched at full speed. The 4 contrast warnings are the deliberately faded (25%) dead cells in `roll`.
- **Weakest shot:** the tree-into-row flight (9.1-10 s) was only checked at one mid frame; the c2 walk (three houses in 4 s) is fast. The `max(...)` plaque in choice sits right under the house index.
- **Poster:** 30 s (choice, ring on 9, arrows into best[3]).
