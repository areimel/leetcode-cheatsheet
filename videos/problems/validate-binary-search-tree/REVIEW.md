# Validate BST: QA review (read-only pass)

Checks run: `npm run video -- check` (0 errors, 22 outside_safe_zone warnings, expected), `snap` at 0, 2.5, 8.5, 13.1, 13.5, 16.5, 24, 26.3, 29, 31.3, 33.5, 36.5, 39.4, 40.8, 41.6, 42.5, 45.5, 52.3.
Facts re-traced: `[5,1,4,null,null,3,6]` gives false at node 4 (5 < 4 fails), `[10,5,15,null,null,6,20]` gives false at node 6 (10 < 6 fails); all four parent pairs pass. solution.py matches the article and the walk.
Script: 16 lines, 102 words, cues total 52.524 s, every line ≤ 12 words, recap lines `caption: false`, `say` only on the last recap line and it speaks the same words.
Scene contract, banned code, timing and font-size checks: all pass. Scene files 33-45 lines.

## Findings

P1 | 27.99-31.36 s (walk, line 3) | `script.json` walk line 3 and `compositions/walk.html` line 29 | "Four goes right, above five." reads as if 4 is above 5. It is the reverse: the right side must be above 5, and 4 is not. | Say "Four goes right, but must be above five. It fails: false." (11 words). Update script.json and re-run `voice`.

P1 | 15.4-20.9 s (range, plaques r1 and r2) | `compositions/range.html` lines 15-16 | The bound `5` is coloured red (`#b3362b`). Red means wrong in the problem colour roles, and nothing is wrong here. | Colour the bound in ochre or ink, keep red for failures.

P1 | 43.8 s (recap row 2) | `script.json` recap line 2, `compositions/recap.html` line 17 | "Tighten it going down" restates chapter I and does not name chapter II's idea (each node is checked against its range). | Change row and line to "Check each range." (3 words). Re-run `voice`.

P2 | 33.5-41 s (III, the strike on 6) | `compositions/parent.html` lines 29 and 37 | The red ink on 6 (line 37) hides the red strike (line 29). The final frame at 40.8 s shows 6 red with no strike, so "shown failing (red strike)" is not visible. | Keep the strike on top of the ink (raise its z-index or re-stroke it after the ink), or drop the ink and leave the strike.

P2 | 12.6-14 s (I, root plaque) | `compositions/range.html` line 14 | The `(low, high)` plaque sits tight against the root ring. Snapshot at 13.5 s shows it touching. | Move the plaque 20 px right (`V.spot` for i=0, `lib.js`).

P2 | all scenes | `compositions/hook.html` 17-19, `range.html` 17-19, `walk.html` 16-18, `parent.html` 18-20 | The same three-line root-token block in four scenes. Under the 8-line rule, but worth one helper. | Add `V.rootToken(stage, id, T)` to `lib.js`.

Recap pictures show only correct states (no strike). Row I echoes chapter I ("Carry the range").

## Polish pass
- P1 fixed: walk line 3 now "Four goes right, so it must be above five. False." (stamp moved to the end of the line); bound 5 in range plaques is ochre and underlined; recap row II is "Check each node's range." (row font 54 px so it clears the tag).
- P2 fixed: strike on 6 turns paper-coloured when 6 inks red, so it stays visible; root range plaque 25 px further right; `V.rootToken` in `lib.js` replaces the repeated block in hook, range, walk, parent.
- Measured: check 0 errors, 22 safe-zone warnings; narration 52.694 s, 104 words. Looked at: 14, 19, 31.2, 31.6, 41.3, 46.5, 47, 52.4 s, and the beats/phone sheets (generated, beats sheet read before the final edits only).
- Poster 31.2 s (31.6 caught the scene-change blur).
