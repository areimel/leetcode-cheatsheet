# Review: problems/container-with-most-water (QA, read-only)

Measured: `npm run video -- check` 0 errors, 38 warnings (all `layout/outside_safe_zone`). Build 53.504 s, 5 scenes, 16 captions. `snap` frames at 0, 13.4, 26.8, 40.1, 53.3 s looked at (contact sheet). Walk re-traced against `solution.py`: matches (areas 6, 40, then 16, 15, 4, 6; best stays 40; ties move right).

## Checklist

| # | Item | Result |
|---|---|---|
| 1 | Facts | PASS. Every number re-worked (see below). Article supports every claim. |
| 2 | Script limits | PASS. 16 lines, 104 words, max line 9 words, total 53.504 s (limit 55). Recap lines `caption: false`. No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS. All 5 `say` lines match `text`. |
| 4 | Scene contract | PASS. ids hook/widest/walk/trap/recap match files, `data-composition-id`, `LC.scene`, `__timelines`. `LC.screen(` in widest, walk, trap, recap; not in hook. Element ids prefixed. |
| 5 | Banned code | PASS. No Math.random, Date.now, setTimeout, setInterval, rAF, repeat:-1, `.from(`, fetch. `height: -30` is an option to `LC.hop` (not a tween of height; kit internals not read). |
| 6 | Timing discipline | PASS. Every move uses `c.t(i)` / `c.end(i)` plus small offsets. No absolute seconds. |
| 7 | Sizes | PASS. Smallest text 40px (best plaque), plaques 48px, title 76px. Largest file walk.html 71 lines. |
| 8 | Duplication | Minor. No block of 8+ identical lines. See P2-2. |

## Facts re-worked

- `[1,8,6,2,5,4,8]`, l=0, r=6: min(1,8)x6=6 (move left, 1<8). l=1, r=6: min(8,8)x5=40 (tie, move right). r=5: min(8,4)x4=16. r=4: min(8,5)x3=15. r=3: min(8,2)x2=4. r=2: min(8,6)x1=6. r=1, loop ends. Answer 40. Matches STORYLINES.md, walk.html, and the on-screen plaques.
- Recap "O(n) time, O(1) space" matches the article frontmatter. "Never move the taller wall" and "height limit stays" match the article's Watch out and Key insight.

## Findings

**P1-1. trap, 39.5 s (`compositions/trap.html` lines 32 and 35).** The red strike from `LC.strike(tl, area.code, c.t(0)+1.65)` is never cleared. At line 35 the plaque is swapped to `width ↓, limit 1` and the strike stays across it. Visible in snap frame 4 (40.1 s). Crossed-out text reads as negating the narration "It loses width, and the height limit stays". Fix: fade out the strike element in the same timeline at `c.t(1) + 0.05` (check what `LC.strike` returns in `videos/_kit/kit/`), or give the undo text its own plaque.

**P1-2. walk, 22.5 to 32 s (`script.json` walk lines; `compositions/walk.html` comment on line 27).** "Walls 1 and 8, six apart", "Now 8 and 8", "The 1 is shorter" use heights, but the film has seven walls and the viewer has just heard "Seven walls". "Wall 8" reads as a ninth wall. Fix (text and `say` together, both ≤12 words): "Heights 1 and 8, six apart: area 6." / "The 1 is shorter. Move left." / "Now two 8s, five apart: area 40." Keep `say` in sync.

**P2-1. Safe-zone warnings (38).** Right-edge bar labels (`4`, `8`) in hook, widest, walk, trap; top-edge card numerals and seal in every card; recap title left edge; recap bottom labels. All are readable in the snapshots. Accepted as in the earlier REVIEW. If you want them gone, shift the stage left by about 40 px in `lib.js` `walls()` and move the recap rows and mini-walls in from the right.

**P2-2. Repeated opener (`widest.html` 22-26, `walk.html` 28-32, `trap.html` 23-27).** Same pop-left, pop-right, ink-ends, water-0..6 block in three scenes. Also `tl.to([B.bars[i], B.labelEls[i]], { opacity: 0.35 ... })` in widest:41, walk:41, trap:39. Each block is under 8 lines, so this is below the bar, but a `cw.openEnds(tl, B, ...)` and `cw.dim(tl, B, i, t)` in `lib.js` would remove it.

**P2-3. Colour note (no change needed).** Red is the left tag and also the discarded wall, not only "wrong". This matches the two-pointers overview (`videos/two-pointers/lib.js` line 32), so leave it.

## Verdict

No P0. One P1 visual (strike left on the undo plaque) and one P1 wording fix (wall numbers vs heights). Fix both, then re-run `check` and `snap`.

## Polish pass (builder)

- P1-1 FIXED. `trap.html` fades the strike out (`autoAlpha 0`, 0.2 s) at `c.t(1) + 0.02`, before the plaque swaps to `width ↓, limit 1`. Seen clean at 39.3, 40.5 and 41 s.
- P1-2 FIXED. Walk lines now "Heights 1 and 8, six apart: area 6." and "Now two 8s, five apart: area 40.", with `say` in sync ("Heights one and eight", "Now two eights"). Comments in `walk.html` updated.
- P2-2 FIXED (last walk line). "Ties are fine. Nothing beats 40." is one caption line; the walk march was re-timed (0.42 s per hop) to fit the shorter line, and the 40 stamp lands before the scene ends.
- P2-2 FIXED (repeated opener). `cw.openEnds` and `cw.dim` added to `lib.js`, used in widest, walk and trap.
- P2-1 KEPT. Safe-zone warnings are expected for these plays on the docs site.
- P2-3 KEPT. Red for the left tag and discarded wall matches the overview.
- Result: voice 52.581 s, 101 words, 16 lines; `check` 0 errors. Poster 33.3 s (right on index 4, `min(8, 5) × 3 = 15`).
