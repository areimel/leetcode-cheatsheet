# QA review: Longest Substring Without Repeating Characters (problems/longest-substring-without-repeating-characters)

Checked: `npm run video -- check` (0 errors, 45 warnings), `snap` contact sheet, script/cues/scenes against
the article and `solution.py`. Re-traced `abcabcbb` and `abba` by hand; both match the code.

## Pass
- Facts: every spoken line and number is in the article (O(n²) brute, O(n) time, O(k) space, answer 3, `abba` answer 2).
- Trace: `abcabcbb` gives right 0..7, left 0,0,0,1,2,3,5,7, best 3. Map values a3 b1 c2 at 27 s and b7 at the end match. `abba` gives len 2 then len 3 when the check is skipped, then 2.
- Script: 106 words, 14 lines, longest line 10 words, cues total 54.2 s (≤ 55 s). Recap lines have `caption: false`. No banned words, no "Introducing".
- `say` respellings match `text`.
- Scene contract: all 5 files exist; root ids, `LC.scene`, `__timelines` keys and element id prefixes match. `LC.screen` is in every scene except hook.
- Banned code: no `Math.random`, `Date.now`, timers, `repeat: -1`, gsap `.from(`, `fetch(`, or width/height/left/top tweens (the `left` hits are tag and label positions, not tweens).
- Timing: all moves use `c.t()` / `c.end()` with small offsets.
- Sizes: smallest text is the 28 px index labels. No scene file is over 150 lines.
- Duplication: no block of 8+ lines repeated across scene files.
- Seal 唯 is unique among the problem videos and differs from the pattern seal 窓.
- Recap rows match the three chapters. The title matches the frontmatter (O(n) time, O(k) space).

## Findings

### P1
1. **32.9-33.4 s, `compositions/inside.html`.** The `tl.to([row.cells[0], row.cells[1]], { opacity: 0.35 }, c.t(0) + 0.5)` dim ends at 33.16 s. The `LC.pop(tl, row.all(), c.t(0) + 0.2, ...)` tween on the same cells ends at 33.40 s, so the cells are left bright for about 0.24 s after the window has moved past them. The check reports `runtime/gsap_tween_tail` for `#inside-row-c0` and `#inside-row-c1`. Fix: start the dim after the pop ends (about 33.4 s, so `c.t(0) + 1.0`), or add `overwrite: 'auto'` to the dim tween.
2. **About 39-41 s, `compositions/inside.html`, `inside-bad` plaque ("len 3").** Background `#8a2f24` sits on the night backdrop. In the contact sheet frame at 40.66 s it is nearly invisible, and the strike-through is the only readable part. The spoken line "skip that check... three, not two" carries this, so the wrong length needs to be legible. Fix: lighten the plaque (for example `background: LC.C.red` with paper text, or a paper plaque with a red border). Check at full size, since the contact sheet is small.

### P2
3. **4.1-6.1 s, `compositions/hook.html`, `hook-brute` window.** The brute scan is lavender. The PROBLEM-BRIEF colour role says red = brute force. Fix: use `LC.C.red` for the brute window, or record lavender as a deliberate deviation in STORYLINES.md. Note that red is also used for the duplicate flash, so the two would share a colour.
4. **Index numbers under the letters, `lib.js` line 12.** `opacity: 0.55` gives contrast 2.45:1 (hook, 3.0 s) and 2.93:1 (inside, 39.2 s). Both are under WCAG AA 3:1. Fix: raise the opacity to about 0.8. The 28 px size is fine.
5. **Card sub, all three `script.json` cards.** The sub reads "Longest Substring, idea one/two/three". The brief asks for the problem title. Fix: use the full title if it fits the card, or keep the short form and note it as a deliberate choice.
6. **`SPEC.md` line 5 (LOOK).** It says "teal map/best", but the map cells are paper and only the best plaque is teal. Fix: correct the spec text.

Layout warnings: the other `outside_safe_zone` warnings (about 40) are the expected TikTok/Reels UI zones named in KIT.md. No overlap or clipping was seen in the contact sheet.

## Polish pass: status of QA findings
1. P1 dim/pop collision (inside, ~33 s): FIXED. The dim of cells 0 and 1 now starts at `c.t(0) + 1.3`, after the pop ends. `check` shows no `gsap_tween_tail`.
2. P1 dark-red "len 3" plaque: FIXED. Paper plaque with a 5 px red border and ink text; the red strike reads on it (looked at 40.3 s).
3. P2 brute force colour: FIXED. The hook brute window is `LC.C.red`.
4. P2 index opacity: FIXED. 0.55 to 0.8 in `lib.js`. One contrast warning remains (index 0 in `inside`, on a deliberately faded left-behind cell), kept on purpose.
5. P2 card sub: KEPT. "Longest Substring, idea one|two|three" because the full title does not fit the card.
6. P2 SPEC LOOK text: FIXED (map cells are paper; only best is teal; colours updated).
- Extra: the duplicate marker is ochre in hook, II and III (was red in hook and II).
- Contact sheet looked at: 3, 5.2, 24.8, 33.6, 40.3, 53.97 s. The `check` line: 0 errors, 41 warnings. Duration 54.215 s. Poster 29.4 s.
