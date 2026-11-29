# Daily Temperatures: QA review (read-only)

Checked: `check` (0 errors, 26 warnings, all outside_safe_zone), `snap` at 0-53 s, `snap --at 38,39`,
the scene files, `script.json`, `cues.json`, the article and `solution.py`.

## Brief checklist

| # | Item | Result |
|---|------|--------|
| 1 | Facts | FAIL (hook cost missing, see P1-1). Walk re-traced: matches `solution.py` and the trace in STORYLINES.md. Answer `[1,1,4,2,1,1,0,0]`, trap correct `[0,0]`, wrong `<=` gives `[1,0]`. |
| 2 | Script limits | PASS. 15 lines, 95 spoken words, no line over 12 words, total 53.5 s (<= 55 s Medium), recap lines `caption: false`, no banned words. |
| 3 | Captions vs speech | PASS. Every `say` matches `text` (digits respelled only). |
| 4 | Scene contract | PASS. Five scene files, ids match. Hook has no `LC.screen`, other four do. |
| 5 | Banned code | PASS. Grep finds no `Math.random`, `Date.now`, timers, `repeat: -1`, `.from(`, `fetch(`, or width/height/left/top tweens. |
| 6 | Timing discipline | PASS. Moves use `c.t()` / `c.end()` plus small offsets. |
| 7 | Sizes | PASS. Smallest readable text 28 px (stamp, `.dt-sub`). Largest scene file 82 lines. |
| 8 | Duplication | P2-3 (trap rebuilds the setup that `LC.dailyTemps.setup` provides). |

## Trap wrong-pop moment (38-39 s): PASS

- Snap 38.0 s: day 0 still in the tray, `wait` both `?`, no plaque yet. Matches the timeline
  (plaque at 38.14, tray pop at 38.54, wait write at 38.74, strike at 39.09 in `trap.html` lines 33-37).
- Snap 39.0 s: tray empty, wait[0] shows coral `1`, plaque `70 <= 70` visible, strike not yet drawn. Correct.
- Colours: wrong = coral, today = red (same as the stack overview), ochre = being compared. Consistent.

## Findings

**P0**: none.

**P1**

1. **Hook, 3.3-6.3 s (`hook.html` line 1-2, `script.json` hook line 2).** The brief asks for the brute-force cost
   to be named ("n squared"). The line "Brute force rescans right from every day." gives no cost, and the
   on-screen rescans have no stamp. Fix: change the line to "Brute force rescans from every day: n squared on falling temps."
   (9 words). The article supports O(n²) for a falling sequence such as `[90, 80, 70, ...]`, so this is safe.
   Adjust `cues.json` and `assets/narration.mp3` (re-run `voice`) after the edit.

**P2**

2. **Safe-zone warnings (check output).** Text the viewer must read sits in the platform UI zones:
   - `walk.html` `#walk-temps-label` and `#walk-wait-label` (left edge, 20.8 s) and `#walk-code` at `left: 54px` (26.8 s). Fix: move to `left >= 90px`.
   - `recap.html` `#recap-two` (`left: 930px`), `#recap-code` (`left: 700px`), and `#recap-line` at the bottom (50.6 s). Fix: pull `#recap-two` and `#recap-code` left by about 40 px.
   - Kit cards `compositions/kit/card-*.html` `top: 118px` (14.9, 20.8, 38.7 s). This is a kit file, so it is out of scope for this video. Flag to the lead: the top 118 px row sits in the top UI band on TikTok, Reels and Shorts.
3. **Duplicated setup (`trap.html` lines 21-24).** The trap rebuilds the cells, tray and `today` tag by hand, while `walk.html` line 24 and `waiting.html` line 20 use `LC.dailyTemps.setup`. Fix: let `setup` accept `values` and `capacity` overrides, then call it from the trap. Low priority because it is only about 4 lines.

## Polish pass

- **P1 fixed:** hook line 2 is now "Brute force rescans from every day: n squared when temps fall." with an O(n^2) stamp at its end. Re-voiced: 95 words, 15 lines, 54.864 s. Poster 36 s (answer stamp settled).
- **P2 safe zone:** walk code plaque and answer stamp moved to left 110 px; recap teal cell and code plaque pulled left, recap line moved up to y 1170. The row labels and cell 7 still warn (tried shifting rows right; it added warnings, so reverted). Kit cards at top 118 are a kit matter.
- **P2 duplication fixed:** `LC.dailyTemps.setup` takes `values`, `size`, `x`, `y`, `tray` overrides; `trap.html` calls it.
- **Not looked at:** the recap after the last two x nudges (cell at 905, code at 670) was not re-snapped.
