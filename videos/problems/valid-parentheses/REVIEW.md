# Valid Parentheses: QA review

Read-only QA by reading files, plus `check` (0 errors, 22 outside_safe_zone warnings, accepted) and `snap` (5 frames + contact sheet).

## Brief checklist

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Every spoken line matches `valid-parentheses.mdx` (Key insight, Watch out, Complexity). Worked example re-traced: `([)]` pushes `(` then `[`; `)` pops `[`, `pairs[")"]` is `(`, mismatch, return False. Scene values (`pop -> [`, `) needs (`, `loop ends`, `return True`/`return not stack`) agree with `solution.py`. |
| 2 | Script limits | PASS | 16 lines, 92 words (85-112). Longest line 9 words. `cues.json` total 52.675 s (≤ 58). Recap lines all `caption: false`. No "Introducing" or banned words. |
| 3 | Captions vs speech | PASS | Only two `say` overrides (`( [` and `)` lines, `O(n)`); they respell symbols only. |
| 4 | Scene contract | PASS | All 5 files: root `data-composition-id`, `LC.scene(...)`, `__timelines[...]` match the id. Element ids prefixed. `LC.screen(` in newest, walk, end, recap; absent in hook. |
| 5 | Banned code | PASS | No `Math.random`, `Date.now`, timers, `repeat: -1`, `fetch(`, width/height/left/top tweens. `from:` hits are `LC.screen` options, not gsap from-tweens. |
| 6 | Timing | PASS | All moves use `c.t(i)` / `c.end(i)` with small offsets. |
| 7 | Sizes | PASS | Smallest text 32px (code plaques, end.html). Largest scene file 47 lines. |
| 8 | Duplication | P2 note | See P2-1. |

## Findings

### P1 (hurts readability)

- **P1-1. end.html, about 38-40 s (`III` line 2 strike).** In the 39.5 s frame the red strike on `return True` (`LC.strike(tl, '#end-bad', c.t(1) + 1.0)`, end.html:35) crosses the first letters of the word, so `return` reads as `eturn True`. The wrong line is the point of the scene, so it has to stay legible. Fix: keep the strike but inset it inside the plaque (or strike only the `True` `<em>`), and check the 39.5 s frame again.

### P2 (polish)

- **P2-1. Duplicated opener sequence.** walk.html:24-29 and end.html:26-31 repeat the same six-line sequence (pop tag, ink cell 0, push `(`, hop tag to `row.tx(1)`, ink cell 1, push `(`/`[`). Each block is under the 8-line threshold, but it is the same choreography. Fix: move it to a `LC.vp.readOpeners(tl, c, a, row, tray, tag, values)` helper in `lib.js`.
- **P2-2. Recap glyphs small.** The `( )` mini pictures in recap.html (80px cells, 44px glyphs) are readable but are the smallest pictures in the film. Optional: enlarge them to 96px if they still clear the row text.
- **P2-3. Safe-zone warnings.** 22 `outside_safe_zone` warnings are accepted per KIT (the film plays on the docs site). No action.

## Looked at

Contact sheet frames: 0 s (row only), 13.2 s (arc from `)` to top, `newest` plaque), 26.3 s (`pop -> [`, stack holds `(`), 39.5 s (struck `return True`, `return not stack`, `loop ends`, `false` stamp not visible yet), 52.4 s (three recap rows, `O(n) time, O(n) space.`, seal). Colour roles are consistent: ochre = pushed opener, teal = read or counted, red = wrong or strike. Not checked: audio, poster frame, phone-size screenshots.
