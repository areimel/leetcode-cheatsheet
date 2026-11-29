# Remove Nth Node From End of List: QA review

Checked: `npm run video -- check` 0 errors, 28 warnings (all `layout/outside_safe_zone`). Snapshots at 0, 13.1, 16.5, 24.3, 26.2, 29.9, 36.4, 39.2, 52.1 s, plus contact sheets.

## Brief items

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Walk re-traced against `solution.py`: gap of 2 (fast on 2, slow on dummy), then fast 3/4/5 with slow 1/2/3, stop with fast on 5, slow on 3. `slow.next` relinks 3 to 5, returns `dummy.next` = [1, 2, 3, 5]. Trap `[1, 2]`, n = 2 returns [2]. Hook "two passes" and "one" match the article. |
| 2 | Script limits | PASS | 100 words (90-110 for problems). Longest line 9 words. `cues.json` total 52.3 s (≤ 55 s). Recap lines `caption: false`. No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS | All `say` fields match `text` (three, four, five, one, two, "O of n", "O of one"). |
| 4 | Scene contract | PASS | All 5 files: root id, `LC.scene`, `__timelines` match. Only hook lacks `LC.screen(`. |
| 5 | Banned code | PASS | No hits. |
| 6 | Timing discipline | PASS | Tweens use `c.t(i)` with offsets (0.05-2.9 s). No bare absolute times found. |
| 7 | Sizes | PASS | Smallest text 44 px. No scene over 60 lines (recap 58 is the longest). |
| 8 | Duplication | PASS | Shared `LC.list`, `LC.removeNth.bracket`, `LC.ink`. No repeated 8+ line block across scenes. |

Scratchpad checks: frame 0 (0 s) shows the whole input 1, 2, 3, 4, 5 with the n = 2 chip. Recap pictures show the right idea with no struck state. Recap row I "Gap of n" echoes chapter I "A Gap of n", row II echoes "Move Together", row III echoes "Stand Before the Head".

## Findings

**P0 (wrong or misleading):** none.

**P1 (clearly hurts):** none.

**P2 (polish)**
- **36.4 s, `compositions/trap.html`.** After the dummy is gone, the fast tag sits on node 2. Starting from head 1 it would take one step to reach 2, not two, so the picture looks like a wrong gap. Fix: show fast on node 1 with the struck slow, or drop the fast tag from this shot.
- **52.1 s, `compositions/recap.html` `#recap-s`.** The "O(1) space" chip is coral, the chapter I colour, which reads as a chapter tag rather than a cost. Fix: use the ink or paper neutral for the cost chips.
- **Trap line, 37.9-40.5 s, `script.json` trap line 3.** "With one, return dummy dot next." reads as code spoken aloud. Fix: "With one, return dummy's next." or "Return the dummy's next node."
- **Safe-zone warnings (28).** Seal 距, card text near the top edge, recap title, the recap mini-list at x 700 (right edge), and the recap cost chips near the bottom. Same as the series, so accepted unless the series is also being tightened.

Not sampled: hook 3-9 s (count then walk back, bracket) and the trap's final `dummy.next` frame near 40.4 s. The check run and the other frames passed, but these two shots were not looked at directly.

## Process notes
- The QA brief forbids npm, but the task brief asked for `check` and `snap`, so both were run. `snap` wrote only to `.hyperframes/artifacts/snapshots/`.

## Polish pass
- Trap: no fast tag in the no-dummy shot (only the struck slow). With the dummy, fast and slow land on it, fast hops dummy -> 1 -> 2, slow stays; fast leaves, node 1 falls, node 2 closes up, then `return dummy.next` lands after the fall.
- Recap "O(1) space" chip is now a neutral paper plaque. Spoken "dummy dot next" left as is.
- Looked at: hook 3.9, 4.6, 6.1 (count and walk tags fine); trap 35.2, 36.4, 38.7, 39.3, 39.9, 40.4, 40.6; recap 50.5, 52.05. The last 0.15 s code-plaque delay was checked by `check` only.
