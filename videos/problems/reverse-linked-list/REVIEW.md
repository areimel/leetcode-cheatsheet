# Reverse Linked List: QA review (read-only pass)

Checks run: `npm run video -- check problems/reverse-linked-list` (0 errors, 24 warnings, all outside_safe_zone, expected); `snap` at 0, 12.69, 25.38, 38.07, 50.5 s plus contact sheet.

## Brief checks

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Every line traces to the article: "copying values into an array and back costs O(n) extra space" (mdx l.26); "every next arrow point the other way" (l.27-28); "prev ... starting as None" (l.30); "save its next first" (l.31-32); "prev is the new head" (l.32-33); "lost the rest of the list" (l.45); "Return prev, not head" (l.46-47); O(n)/O(1) (l.40-41). Worked example re-traced in STORYLINES.md hand trace: prev/head after steps 1-5 match the walk tags. "Node 1 points at None. Then 2 points at 1." is arithmetic on the example. |
| 2 | Script limits | PASS | 14 lines, max 11 words ("Point the node at prev first, and the rest is lost."). Total 101 spoken words (within 90-110). cues total 50.758 s (≤ 58). Recap lines all `caption: false` (script.json l.47-50). No "Introducing", no banned words. |
| 3 | Captions vs speech | PASS | Only two `say` lines: "O(n)" -> "O of n" (l.12) and "O(n) time, O(1) space." -> "O of n time, O of one space." (l.50). Same words. |
| 4 | Scene contract | PASS | hook, flip, walk, trap, recap each have `data-composition-id`, `LC.scene('<id>')`, `__timelines['<id>']` matching. Element ids prefixed. Every scene but hook calls `LC.screen(`; hook does not. |
| 5 | Banned code | PASS | grep for Math.random, Date.now, setTimeout, setInterval, requestAnimationFrame, repeat: -1, .from(, fetch( returns nothing. No width/height/left/top tweens. |
| 6 | Timing | PASS | All moves use `c.t(i)`, `c.end(i)` plus offsets. Hook draw at 0.05 and flip t0 = c.t(0)+1.2 are inside the allowed window or cue offsets. |
| 7 | Sizes | PASS | Smallest readable text: code plaque 44px mono (kit pieces.css l.35), chips 38px, tags/plaques 40px. Largest scene file walk.html 57 lines (limit 150). |
| 8 | Duplication | PASS | No helper or block of 8+ similar lines across scene files. Setup lives in lib.js. |

## Findings

**P1**
- **recap (47.9 s), `compositions/recap.html` l.16-18 and `script.json` recap lines.** Recap rows do not match the chapter cards. Card II is "Walk and Flip" (script.json l.27), card III is "Save Next First" (l.37). Recap row II says "Save next first", which is the title of chapter III, and row III says "Return prev", which has no chapter card. Chapter II's idea (walk and flip) is missing from the recap. Fix: make recap row II "Walk and flip" and row III "Save next, return prev" (or retitle card II/III so each row echoes its chapter). Keep row I as is, since it already echoes chapter I.

**P2**
- **hook frame 0 (0 s), `compositions/hook.html` l.22.** The list values and head tag show at frame 0, but the arrows are drawn from 0.05 s, so frame 0 shows nodes with no arrows. Snapshot frame-00 confirms. Fix: draw the arrows at 0 or use `LC.show` for arrows at 0 so the whole input, arrows included, is visible on frame 0.
- **walk code plaque (25-31 s), `compositions/walk.html` l.11-12; trap good plaque, `compositions/trap.html` l.11-12.** The plaque shows `nxt = head.next` / `head.next = prev`, but `solution.py` l.9 is one tuple assignment. The article says the Python version "avoids this with one tuple assignment" (mdx l.45-46). Fix: label the plaque as the two-step idea, e.g. add a caption "same two moves as solution.py", or show the tuple line `head.next, prev, head = prev, head, head.next`.
- **trap III (32-40 s), `compositions/trap.html` l.10.** Plaque says `head.next = prev`, but no `prev` tag is on screen in scene III. Fix: optional; add the prev tag to the list in trap, or leave as is since the code is the lesson.
- **recap title (47.9 s), `compositions/recap.html` l.14.** "Reverse in place" is not a phrase in the article. It is supported only by O(1) space (mdx l.40-41). Fix: change to "Reverse, O(1) space" or keep if the author accepts the gloss.
- **hook line 3 (8.0 s), `compositions/hook.html` l.33-34.** Narration says "point every arrow the other way" but only one arrow turns. REVIEW (author) already calls this a demo. Fix: no change needed, or say "Just point the arrow the other way."
- **recap time line (47.9 s), `compositions/recap.html` l.9.** "O(n) time · O(1) space" is about 924 px wide and flagged for left and right safe-zone edges. Fix: drop font to 64px.
- **24 outside_safe_zone warnings** are expected per KIT.md and need no action.

Colour roles: prev indigo, next ochre, head red, struck or wrong items red. These match the linked-list overview (`linked-list/compositions/flip.html` l.21-24). Head is red there too, so no change is needed.

## Polish pass
Fixed: recap rows echo chapters (Flip the arrows / Walk, flip, return prev / Save next first, re-voiced, 51.3 s); arrows visible at frame 0; tuple note under both code plaques; prev tag in trap; recap title 'Reverse Linked List' (no 'in place'); time line 58 px inside the safe zone. Poster 31.
