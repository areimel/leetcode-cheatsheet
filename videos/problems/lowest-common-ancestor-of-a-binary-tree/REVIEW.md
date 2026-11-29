# LCA: QA review (read-only pass)

Checks run: `npm run video -- check` (0 errors, 22 outside_safe_zone warnings, expected), `snap` at 0.3, 5, 12, 20, 25, 28, 32, 38, 42, 47, 48.2, 53.7 s.
Facts re-traced: tree `[3,5,1,6,2,0,8,null,null,7,4]`, p=7, q=1 gives 3 (2 returns 7, 5 returns 7, 1 returns 1, 3 splits). p=5, q=4 gives 5 (5 returns at once). Both match solution.py and the article.
Script: 16 lines, 106 words, cues total 53.96 s, every line ≤ 12 words, recap lines `caption: false`, all `say` lines speak the same words as `text`.
Scene contract, banned code, timing and font-size checks: all pass. Scene files 38-55 lines.

## Findings

No P0 or P1 found.

P2 | 25.8-27.5 s (walk, line 2) | `script.json` walk line 2, caption wraps as "...return / it." | Widow word on the caption plaque. | Accept, or shorten the line so it fits one line (re-run `voice` if the text changes).

P2 | 28.1-28.8 s (walk, line 3) | `compositions/walk.html` line 'LC.pop(tl, r1, t + 2.95)' | Narration says "1 returns itself" while the badge "1" appears about 0.5 s after the token reaches 1. | Move the pop to `t + 2.5`.

P2 | report (red edges near 11 s and 21 s) and walk (near 26-31 s) | `compositions/walk.html` and `report.html`: `redEdge` climb paths | Red edges are used for ordinary report climbing. The roles reserve red for wrong or the final answer. | Use ink or teal for passing edges, keep red for the answer path (3 to 5 and 3 to 1 in walk; the split in report).

P2 | 25-32 s and 38-43 s | `compositions/walk.html` lines 25-26 and `stop.html` lines 23-24 | Same four-line L0 block (ink p and q, pop their badges) in two scenes, plus the `n`/`at` helpers in three. Under the 8-line rule, but worth one helper. | Add `LC.lca.marks(tl, T, p, q, t)` to `lib.js`.

Checked and OK: frame 0 shows the whole tree with "p = 7, q = 1" and both targets marked. Hook strike of "left < root < right" is correct. Recap rows show the right idea with no struck state (row 1: 7 under 2; row 2: 3 red over 7 and 1; row 3: lone 5). Row I "Report what you found" echoes chapter I. Stamps read "answer: 3" and "answer: 5" at the right times.

## Polish pass
- Walk line 2 now "Six: nothing. Seven is a target: return it." (no widow). Re-voiced: 53.46 s.
- "1" badge pops at t + 2.5, with the token arrival.
- Passing edges (7 to 2, 2 to 5) are teal; red is kept for the split and answer edges.
- `LC.lca.marks` moved the p/q marking into lib.js (walk and stop use it); `redEdge` takes a colour.
