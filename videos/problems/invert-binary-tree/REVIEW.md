# Invert Binary Tree: QA review

Read-only pass. `check`: 0 errors, 30 safe-zone warnings. `snap`: frames 0, 12.4, 24.7, 37.1, 49.2 s and the contact sheet reviewed.

## Checks
| # | Item | Result |
|---|------|--------|
| 1 | Facts | PASS. Worked example re-traced against `solution.py`: 7 gets (9, 6), 2 gets (3, 1), 4 gets (7, 2); level order `[4, 7, 2, 9, 6, 3, 1]` matches the stamp. Every claim traces to the article. |
| 2 | Script limits | PASS. 95 words, 15 lines, longest line 9 words, total 49.451 s, recap lines `caption: false`, no banned words. |
| 3 | Captions vs speech | PASS. The three `say` respellings match `text`. |
| 4 | Scene contract | PASS. All five scenes have matching id, `LC.scene`, `__timelines`. Scenes other than hook call `LC.screen`. |
| 5 | Banned code | PASS. Grep found no `Math.random`, `Date.now`, timers, `repeat: -1`, `.from(`, `fetch(`. |
| 6 | Timing | PASS. Moves use `c.t` / `c.end`. |
| 7 | Sizes | PASS. Scene files total 208 lines; smallest readable text is 32px (recap code plaque). |
| 8 | Duplication | PASS. No shared block of 8+ lines repeated across scenes beyond the kit helpers. |

## Findings

**P1**
- **recap.html, row II "Leaves up" (about 43-44 s, mini tree `#recap-m1`).** The picture is the finished state (4 / 7 2, all teal), so it shows the answer, not the leaves-first idea. Fix: draw the leaves moving, for example 4 / 2 7 with the leaf pairs flipped, or drop the picture and keep the row as text only.
- **Safe-zone warnings on the card headers and seal (kit-wide, all five scenes).** The card titles (`card-*.html` `#card-*-num/title/sub`) and the seal sit about 120 px from the top, inside the TikTok, Reels and Shorts top-edge zone, where platform UI covers them. The hook seal `#hook-seal` (top 118 px) has the same issue. Fix in the kit (not editable by this agent): push the card and seal down to about 220 px. Flagged for the lead, not this video.

**P2**
- **Recap row I and the trap plaque use different shorthand.** Recap row III shows `invert(root.right), invert(root.left)`; trap.html `#trap-good` shows `invert(right), invert(left)`. Fix: use `root.right` / `root.left` in trap.html, or accept as a deliberate shorthand.
- **Walk line 1 "The recursion reaches the leaves first."** Not stated in the article. It is a reading of the code order (right first, then left). Fix: keep it (it is plain arithmetic on `solution.py`), or change to "The recursion reaches the leaves first" with a note in STORYLINES. No change required.
- **Hook has no brute-force cost line.** PROBLEM-BRIEF asks for one, but the article gives none for this problem ("There is no clever trick"). Fix: none; the hook already uses the article's framing.
- **Recap row II and the trap "lost" label are small.** `#trap-lost` is 56px and the hook note is 50px, and both are struck or transient. No change needed beyond the P1 above.
- **Hook text "the whole mirror at once"** is on screen but not spoken word for word. It paraphrases line 2. Fine as a note.
- **SPEC.md says 95 words, which matches the count.** No change.

## Not inspected
- Frames at 5 s (hook struck note), 31-37 s (trap strike and `lost` label), and 43 s (recap row II). The brief's snap times were 0, 12.4, 24.7, 37.1, 49.2 s. Check the 5 s and 31-37 s frames if a second pass is wanted.
