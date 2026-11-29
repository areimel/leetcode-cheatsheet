# Min Stack: QA review

Checked by reading files plus `check` and `snap`. `check`: 0 errors, 18 warnings (all `outside_safe_zone`, expected per KIT). Snapshots looked at: 0 s and 39.9 s (contact sheet), 6.5, 15.2, 21.5, 36.9 and 26.8 s (full frames). Not viewed individually: 40.5 and 51.4 s, which were checked through the contact sheet and the script timings.

## Results
- Facts: pass. Walk re-traced against solution.py: pairs (-2,-2), (0,-2), (-3,-3); getMin -3; pop; top 0; getMin -2. Trap: single `mn` stays -3 after pop, real min -2. Recap matches the article frontmatter (O(1) time, O(n) space).
- Script limits: pass. 16 lines, 94 words, max 8 words per line, total 53.2 s (≤ 55 s). Recap lines have `caption: false`. No banned words, no "Introducing".
- Captions vs speech: pass. Every `say` matches `text` after respelling.
- Scene contract: pass. Root id, `LC.scene` and `__timelines` match the file id in all five scenes. Element ids prefixed. `LC.screen(` in all but hook.
- Banned code: pass. No Math.random, Date.now, timers, repeat -1, `.from(`, fetch, or tweens of width/height/left/top.
- Timing: pass. Moves use `c.t()`/`c.end()` with small offsets only.
- Sizes: pass. Smallest text is 30 px (recap mini cells). No scene over 150 lines.
- Duplication: pass. Shared plaque helper lives in lib.js.
- Colour roles and grounds: pass except finding 1.
- On-screen values vs narration: in sync (checked at 6.5, 21.5, 26.8, 36.9, 39.9, 51.4 s).

## Findings

**P2-1. 36.9 s, `compositions/trap.html` lines 20 and 22.** The "real min: -2" plaque is red. Red means wrong in the colour roles, but -2 is the correct answer. Fix: change `bad.style.color = LC.C.red` on line 22 to the ink colour, and give the correct value a teal or ink treatment. Keep red only on the struck "min = -3".

**P2-2. 27-29 s, `compositions/walk.html` line 20.** The "top() = 0" plaque (`walk-r2`) is never removed. It stays on screen beside "getMin() = -2" during line 3. Fix: add `LC.out(tl, r2, c.t(3) - 0.1);` before the `r3` pop on line 44.

**P2-3. 44 s, `compositions/recap.html` line 19.** The mini picture under row I "Pair with minimum" is a plain pair `(0,-2)` in a white cell. It does not show a pair with its minimum as clearly as the teal cell in row II does. Fix: show a value-and-minimum pair with the minimum visibly stated, such as `(-3,-3)`, or drop the mini picture for row I.

**P2-4. 13-16 s, `compositions/below.html` line 19.** The arc from the middle pair to the pair below is thin and small next to the tray (already noted in the earlier review). Fix: raise `width` above 6 and `height` above 46, or move `cx` closer to the tray edge.

No P0 or P1 findings.

## Polish pass
- P2-1 fixed: "real min: -2" now ink text with a teal border (red stays on the struck `min = -3`).
- P2-2 skipped on purpose: the article shows `top() -> 0, getMin() -> -2` together.
- P2-3 fixed: recap row I shows a two-tone `0 | -2` pair labelled "value" and "min".
- P2-4 fixed: scene I arc is width 11, height 90, closer to the tray.
- Looked at: 13.5, 15, 16.5, 36.3, 37.2, 45.5, 51.4 s. check: 0 errors, 19 warnings (outside_safe_zone).
