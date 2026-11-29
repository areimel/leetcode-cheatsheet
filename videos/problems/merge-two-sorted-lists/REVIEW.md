# Merge Two Sorted Lists: QA review (read-only)

Checks run: `npm run video -- check problems/merge-two-sorted-lists` → `0 errors, 32 warnings`
(all 32 are `layout/outside_safe_zone`). `snap --review` plus `snap --at 0.3,22.2,27.2,36.8,49.7,51`
were looked at (beat sheet, seams, contact sheet). Duration 52.617 s (limit 55 s).

## Checklist

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Facts | PASS | Walk re-traced against solution.py (see below). Every claim maps to the article: "waste space" (Watch out, last bullet), dummy head (Key insight), leftover `tail.next = list1 or list2` (Watch out, first bullet), `dummy.next` (Watch out, second bullet), O(n + m) / O(1) (Complexity). |
| 2 | Script limits | PASS | 13 lines, all ≤ 12 words. Total 103 words (in 90-110). `total` 52.617 s. Recap lines `caption: false`. No "Introducing"; no banned words. |
| 3 | Captions vs speech | PASS | `say` on "Return dummy dot next." and "O of n plus m time, O of one space." match `text`. |
| 4 | Scene contract | PASS | All 5 scenes: root id, `LC.scene`, `__timelines` match. `LC.screen(` on fronts, walk, leftover, recap; not on hook. |
| 5 | Banned code | PASS | No matches for Math.random, Date.now, setTimeout, setInterval, rAF, repeat: -1, `.from(`, fetch(. |
| 6 | Timing discipline | PASS | All moves use `c.t()` / `c.end()` plus small offsets. Only false positive: leftover.html:40 (`left.nodes[0]`, not a tween of `left`). |
| 7 | Sizes | PASS | Smallest read text: 38 px (lib.js:16 list labels), 44 px (walk.html:6). Largest scene file 60 lines. |
| 8 | Duplication | PASS | Only a 1-line `const base = { x: M.X, size: M.SIZE, gap: M.GAP }` in leftover.html:19 duplicates lib.js setup logic. Not worth a helper. |

## Walk re-trace (solution.py vs walk.html)

Start: list1 = a1(1) a2(2) a4(4); list2 = b1(1) b3(3) b4(4); dummy = tail.

1. 1 vs 1: no swap, attach a1. list1 -> a2.
2. 2 vs 1: list2 smaller, swap, attach b1. list2 -> b3.
3. 2 vs 3: attach a2. list1 -> a4.
4. 4 vs 3: swap, attach b3. list2 -> b4.
5. 4 vs 4: no swap, attach b4. list1 -> None.
6. Loop ends. `tail.next = list2` = a4. Result 1, 1, 2, 3, 4, 4.

walk.html `splice(k, which)` order is a, b, a, b, b (lines 41-42), and the leftover is a4 (line 45-47). This matches. The stamp `[1, 1, 2, 3, 4, 4]` (walk.html:12) is correct. Snapshot at 22.2 s (after two splices: dummy, 1, 1; fronts 2 and 3) and at 27.2 s (lists empty, six nodes built) agree with the trace.

## Findings

### P0 (wrong or misleading)
None found.

### P1 (clearly hurts)
- **Recap row I does not echo chapter I** (recap.html:15, time 40.3-52.6 s). Chapter I card is "Two Fronts" (script.json fronts.card.title), but row I reads "Dummy head". Rows II and III echo their chapter titles ("Smaller front" for "Splice the Smaller", "Splice leftover" for "Keep the Leftover"). Fix: change the text in recap.html:15 from `Dummy head` to `Two fronts`. Narration line "Start with a dummy head." can stay.

### P2 (polish)
- **Recap row III mini picture is unclear** (recap.html:32-33, time ~44-46 s). The mini shows `3 → 4` with the 4 teal. Teal means "kept/attached", so it reads as "keep the 4", which is loosely the leftover idea. Fix (optional): show the leftover as an arrow-tail onto a null, or leave as is and accept.
- **Safe-zone warnings** (32 total, `check` output). They are on chapter cards at top 118 px (kit/card-*.html), `leftover-r` and `recap-chain` right edges (chain ends near x ≈ 900). Expected for this layout per the prior review. Fix (optional): shift recap-chain left by about 40 px (recap.html:42, `x` default M.X = 117) and leave the rest.
- **Walk-to-leftover wipe clips the code plaque** (walk.html:54-55 + LC.screen 'left'). At 31.47 s the "return dumm" plaque is cut by the night wipe. It lasts about 0.3 s and is a normal wipe artifact. No fix needed unless a shot is taken there.

## Notes
- The hook shows both lists at frame 0 (list1 1-2-4, list2 1-3-4). PASS.
- Recap pictures show the right idea. No struck or wrong state in the recap. PASS.
- Chapter III shows the struck 4 (leftover.html:34) before the fix. This is allowed by the brief (the failure is shown, then fixed).
