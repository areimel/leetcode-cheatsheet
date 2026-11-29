# Product of Array Except Self: review

- **Calls made:** followed SPEC.md with the layout of arrays-hashing: rows are size 190 at x 260 (nums y 470, result y 735), code plaques in the left column (x 54, 100 px tall, 46 px mono). Shared setup and the plaque builder are in `lib.js` (`LC.productExceptSelf`). Split scene has no result row, so its three plaques sit at y 810-1050. Order scene uses a one-cell `result[1]` row plus a `prefix = ...` plaque on the right; the wrong lines and the right lines are separate plaques (wrong ones struck and removed).
- **Script:** only `after` values trimmed (59.2 s -> 57.5 s); no words changed; walk L4 was not split (four hops fit in its 2.7 s line plus 0.8 s pause; the last write lands about 0.4 s after the line ends, before L5). `poster` = 35 (answer stamp of walk L5 at about 34.8 s).
- **Measured:** `check` 0 errors; safe-zone warnings kept (this plays on the docs site). One `line_unread` warning on the hook's last brute-force plaque (`1 × 2 × 3 = 6`, shown about 1.1 s before the "O(n²)" stamp and the division plaque replace it); kept, it is a quick brute-force montage on purpose.
- **Looked at:** beats sheet and phone sheet capture, plus frames at 11, 18, 25.3, 32.6, 35, 37, 46.5, 56.5 s. Values checked on screen: result [1,1,2,6] after pass one, [24,12,8,6] after pass two, red 2 then teal 1 in scene III.
- **Not done:** not watched at full speed; not rendered.
- **Weakest shot:** hook tag `i` on slot 3 touches the sun scenery at the right edge; the recap leaves the right third empty beside the row names. Hook runs 57.5 s total, above the 55 s target (voice pace).

## Polish pass
- Rows enlarged to 200 px (x 226-1026), nums y 500 (tag clear of the sun), result y 760; plaques y 790-1110. Shared setup stays in `lib.js` (33 lines); scenes total 224 lines (unchanged).
- Walk plaques now follow the code order (pre-write value, write, then update); verified in frames at 24.0, 25.2, 29.8, 32.2 s.
- Order scene: wrong order is one struck block, the right order a second block beside it. After the last snap I fixed a layout bug (the right block's text sat in separate flex items and overflowed) by wrapping both blocks in a `<span>`, and shortened the recap's middle mini plaque (it ran past the right edge). Those two fixes were checked with `check` only (0 errors); no snap after them, because the snap budget was used up. Weakest shot: the order scene's two blocks.
- Duration 54.9 s (was 57.5): lead and pause trims only, no words changed. Poster 33.
