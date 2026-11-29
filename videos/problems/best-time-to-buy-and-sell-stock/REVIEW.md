# Best Time to Buy and Sell Stock: QA review

Scope: script.json, cues.json, scenes (hook, lowest, walk, order, recap), lib.js, article
`src/content/docs/patterns/sliding-window/best-time-to-buy-and-sell-stock.mdx`, `solutions/best-time-to-buy-and-sell-stock/solution.py`.

## Measured

- `check`: `build ... (54.34s, 5 scenes, 16 captions)`, `check: 0 errors, 26 warnings (ok)`. All 26 warnings are `layout/outside_safe_zone`.
- `snap`: 5 frames (0, 13.585, 27.17, 40.755, 54.09 s), contact sheet and frames 27.17 s viewed.
- Word count 97 (brief: 85-112). Lines 16 (brief: 12-16). Film 54.34 s (limit 55 s).

## Facts and trace

- Trace of `solution.py` on `[7, 1, 5, 3, 6, 4]`: lowest/best per day = (7,0), (1,0), (1,4), (1,4), (1,5), (1,5). Returns 5. Matches the walk scene plaques (`7 − 7 = 0`, `1 − 1 = 0`, `5 − 1 = 4`, `3 − 1 = 2`, `6 − 1 = 5`, `4 − 1 = 3`; best 0, 4, 5) and the article.
- Order scene `[2, 4, 1]`: `max − min` = 3 (struck), `4 − 2 = 2` is the real profit at day 1 with lowest 2. Matches the article's Watch out bullet.
- Every spoken line is supported by the article (O(n²), cheapest earlier price, one pass, update lowest then price minus lowest, low must come first). No claim is unsupported.
- Recap matches chapters: "Carry the lowest" / "Price minus lowest" / "Low comes first" and colours of chips I/II/III match the cards. Time O(n), space O(1) matches frontmatter.
- Caption `say` text matches `text` in all lines with `say`.

## Script and code rules

- No line starts with "Introducing"; no banned marketing words. Recap lines all `caption: false`.
- Scene ids match `compositions/<id>.html`; `data-composition-id`, `LC.scene`, `window.__timelines` all agree. Only the first scene (hook) skips `LC.screen`.
- No `Math.random`, `Date.now`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `repeat: -1`, `.from(`, `fetch(`. No tween of width/height/left/top.
- All moves timed from `c.t(i)` / `c.end(i)` or small offsets to them. No hard-coded absolute seconds.
- Font sizes: smallest is 28 px (cell indexes in lib.js); others 34 px and up. Scene files 46-78 lines.

## Findings

### P1

None.

### P2

1. **walk, 27.2 s (line "5 earns 4. 3 earns 2.", about c.t(2)+1.3 to +1.6).** The `today` tag hops to cell 3 at c.t(2)+1.3, but the plaque cross from `5 − 1 = 4` to `3 − 1 = 2` starts at c.t(2)+1.6, so for about 0.3 s the tag is on 3 while the plaque still reads `5 − 1 = 4`. File: `compositions/walk.html`, the line `K.cross(tl, pr[2], pr[3], c.t(2) + 1.6);`. Fix: change the cross time to `c.t(2) + 1.3` so the value changes with the hop.

2. **order, 40.8 s (chapter III card).** In the contact-sheet frame the small `買` seal beside the card title sits at the card's right edge and looks partly covered by the card box. Not confirmed at full size. File: `compositions/kit/card-order.html` (or the card seal offset). Fix: view the 40.8 s frame at full size; if clipped, nudge the seal right or down a few px.

3. **Safe-zone warnings (26).** Consistent with the REVIEW already on file, but the recap plaques run to the right edge: `#recap-lo` ("lowest 1"), `#recap-pr` ("6 − 1 = 5"), `#recap-ord` ("low, then high") and `#recap-cx` ("space O(1)") are flagged for YouTube Shorts / TikTok right edge. Hook row cell 5 and walk "today" tag are flagged similarly. File: `compositions/recap.html` lines 9-11. Fix: move the three `#recap-*` plaques left about 40 px (e.g. `#recap-lo` left 680px, `#recap-pr` left 660px, `#recap-ord` left 636px). Other warnings are chapter-card and seal text inside the top 250 px, which is the kit's standard placement and can stay.

4. **Colour roles, minor.** The sell tags are indigo (pointer role) while the sell cell is ochre (compared role), as the spec describes. The chapter I card is `#d9776a`, a red-family tone close to the red "wrong/answer" role. Nit only; the overview uses the same chapter palette.

## Not checked

- Audio was not listened to (`snap` only).
- Frames at 6.9 s, 17.4 s, 33.2 s and 52.7 s were not viewed at full size; the contact sheet was used for them.

## Polish pass

- **P2-1 fixed.** walk: the `3 − 1 = 2` cross now starts with the hop (`c.t(2) + 1.3`); the last cross (`4 − 1 = 3`) also moved to `c.t(3) + 2.6` so it lands with the tag.
- **P2-2 not an issue.** The 40.8 s frame at full size shows the seal clear of the card (card right edge x 860, seal x 880-942). Nothing changed.
- **P2-3 fixed.** Recap plaques moved left (lowest 680, price 650, order 636), row text 56 -> 50 px so "Price minus lowest" clears its plaque, time/space plaques 40 px. Safe-zone warnings 26 -> 24.
- **P2-4 fixed.** The sell/current cell is indigo (like the sell and today tags) in hook, walk (day 4) and order. `lib.js` `ink` gained an `indigo` kind and the index number follows the cell colour (fixes a contrast warning on the indigo cells).
- **Measured:** `check` 0 errors, 24 warnings (all outside_safe_zone); film 54.34 s; poster 31 s. Ids already used full scene ids; no kit piece replaced local code.
- **Looked at:** beats sheet, phone sheet not re-read in full, frames at 27.0, 27.6, 31, 40.8, 52.7 s (the 27 s and 52.7 s frames were produced but only the 40.8 s one was opened at full size).
- **Weakest shot:** order scene indigo cell on the night ground has lower contrast than the other inks.

## Answer stamp
- The walk ends on a red `5` stamp (`LC.stamp`, 84 px) at (745, 1050): right of the `4 − 1 = 3` plaque, clear of the `today` tag and the caption. The 6 (sell) stays indigo from "a new best" to the end beside the teal 1 (buy), so the picture points at buy 1, sell 6.
- At 31 s the 6 looked grey because the ink was mid-fade; it was also reverting to paper when `today` moved on. The revert is removed, the cell stays indigo, and the poster is now 32 s (settled frame).
- `check` 0 errors, 24 warnings; frames at 32 and 33.3 s viewed.
