# Binary Tree Level Order Traversal: QA review (read-only pass)

Checks run: `npm run video -- check problems/binary-tree-level-order-traversal` (0 errors, 23 warnings, all outside_safe_zone, expected); `snap` at 0, 13.26, 26.52, 39.78, 52.79 s plus contact sheet.

## Brief checks

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Hook, queue and freeze lines match the article: "Recursion (DFS) dives to the bottom ... wrong order" (mdx l.27-28); "take a node from the front, push its children onto the back" (l.29); "read len(queue) once" (l.32-33); "Freeze the level size" (l.45-47); O(n)/O(n) (l.40-41). Walk re-traced against solution.py and STORYLINES.md hand trace: pass 1 [3], pass 2 [9, 20] with queue [15, 7], pass 3 [15, 7]. Matches the scene numbers and chips. |
| 2 | Script limits | PASS | 15 lines, max 9 words. Total 103 spoken words (in 90-110). cues total 53.041 s (≤ 55 for Medium). Recap lines `caption: false` (script.json l.96-115). No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS | `say` on walk line 1 (l.59) equals text. Recap `say` "O of n time, O of n space." (l.113) matches text. |
| 4 | Scene contract | PASS | hook, queue, walk, freeze, recap: root `data-composition-id`, `LC.scene`, `__timelines` keys all match the file id. Element ids prefixed. queue, walk, freeze, recap call `LC.screen(`; hook does not. |
| 5 | Banned code | PASS | grep for Math.random, Date.now, setTimeout, setInterval, requestAnimationFrame, repeat: -1, .from(, fetch( returns nothing. |
| 6 | Timing | PASS | Moves use `c.t(i)` / `c.end(i)` with offsets. Window offsets are -0.4 / -0.1 (queue, walk, freeze) and +0.05 / +0.1 (hook, freeze), all inside the allowed 0-0.6 scene-start window. |
| 7 | Sizes | PASS | Smallest readable text: `.lc-code` 44px (lib.js), recap-mini 32px, freeze-code 42px. Largest file freeze.html / recap.html 44 and 50 lines. |
| 8 | Duplication | PASS | Shared setup in lib.js; no repeated block of 8+ lines across scenes. |

Frame 0 (0 s) shows the whole tree 3, 9, 20, 15, 7 with edges and the seal. PASS.

## Findings

**P1**
- **Recap rows vs chapters (52.8 s), `compositions/recap.html` l.18 and `script.json` l.96-99.** Row I says "Queue, front to back", which does not echo chapter I ("One Level per Pass", script.json l.28). Row II "One level per pass" echoes chapter I's idea, not chapter II ("Pass by Pass", l.52). Chapter II has no recap row at all. Fix: make row I "One level per pass" (move recap line 2 up to line 1) and row II "Pass by pass" with the bands picture, so each row echoes its chapter. This also needs a new recap line, which is fine (15 to 16 lines, still within the limit).
- **Hook ring path (7.9 to 12.1 s), `compositions/hook.html` l.29-30.** The red ring goes 3 to 20 to 15, skipping 9. Depth-first order from this tree is 3, 9, 20, 15, 7, so the on-screen path is not a real traversal order and could mislead the reader about what recursion does. Fix: route the ring 3, then 9, then 20, then 15 (`LC.tokenTo(tl, tok, p(1), ...)` before p(2)), or narrate "dives down the right side" to match the path shown. The author's REVIEW already calls this the weakest shot.

**P2**
- **Unverified node indices (walk pass 3 and freeze), `lib.js` l.18 and `walk.html` l.40-41.** NODE_LEVEL maps 5 and 6 to 15 and 7. The five snapshots do not show the inks for 15 and 7, so the mapping is not confirmed by a frame. Fix: add a snap around 33 s (walk line 2) and check 15 and 7 turn ochre.
- **Recap time line (52.8 s), `compositions/recap.html` l.11.** "O(n) time, O(n) space" is 52px mono, centred, and flagged for edges. Fix: optional, drop to 46px.
- **23 outside_safe_zone warnings** are expected per KIT.md and need no action.

## Polish pass
Fixed: recap rows now echo chapters I / II / III ("One level per pass", "Pass by pass", "Freeze the size"); hook ring now goes 3 -> 9 -> 20 -> 15; 15 and 7 confirmed ochre at 34 s; recap time line 46 px; hook seal id prefixed `hook-`. Re-voiced: 52.83 s. check: 0 errors, 23 warnings (outside_safe_zone).
