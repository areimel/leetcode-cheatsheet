# Maximum Depth of Binary Tree: QA review (read-only)

Checks run: `npm run video -- check problems/maximum-depth-of-binary-tree` → `0 errors, 26 warnings`
(all 26 are `layout/outside_safe_zone`). Duration 52.279 s (limit 55 s). Snapshots looked at: beat sheet,
contact sheets at 16.5, 21.5, 27.5, 28.5, 33.5, 44.5, 49.5, 51.5 s, and the 0.3 s frame.

## Checklist

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Facts | PASS | Every spoken line matches the article (Key insight recursion, Complexity, Watch out "count nodes, not edges"). Walk values re-traced below. |
| 2 | Script limits | PASS | 13 lines, all ≤ 12 words. Total 98 words (in 90-110). `total` 52.279 s. Recap lines `caption: false`. No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS | `say` "O of n time, O of h space." matches `text` "O(n) time, O(h) space.". |
| 4 | Scene contract | PASS | All 5 files: root id, `LC.scene`, `__timelines` match. `LC.screen(` on children, walk, trap, recap; not on hook. Element ids prefixed. |
| 5 | Banned code | PASS | No matches for Math.random, Date.now, setTimeout, setInterval, rAF, repeat: -1, `.from(`, fetch(. |
| 6 | Timing discipline | PASS | All moves use `c.t()` / `c.end()` plus small offsets (e.g. children.html:32 `c.t(1) + 0.5 + k * 0.3`). |
| 7 | Sizes | PASS | Smallest read text 40 px (recap.html:7 tag), badges 44 px, notes 46 px. Total 202 lines over 5 files. |
| 8 | Duplication | PASS | children.html:30 hand-builds two badges that `L.badge` could do; under 3 lines, not worth a helper. |

## Walk re-trace (solution.py vs walk.html)

`max_depth(3)` → left 9: 1 + max(0, 0) = 1. Right 20: left 15 = 1, right 7 = 1, so 20 = 1 + max(1, 1) = 2. Root = 1 + max(1, 2) = 3.
walk.html: leaves 9, 15, 7 get badge 1 (lines 20-24, indices 1, 5, 6). Node 20 gets 2 (line 29). The red edge into 20 marks the deeper side (line 33, index 2). Root gets 3 (line 35), then stamp "depth 3" (line 17, 36). Matches the trace. Snapshots at 21.5 s and 27.5 s agree; the 28.5 s frame shows root 3, badge 3, and "depth 3" stamp.

## Findings

### P0 (wrong or misleading)
None found.

### P1 (clearly hurts)
- **Recap row II does not echo chapter II** (recap.html:18, ~40-52 s). Chapter II card is "Answers Climb Up", but row II reads "One plus the deeper". That is chapter I's formula (children.html plaque "1 + max", and chapter I line 1 "Depth is one, plus the deeper child."). Fix: change recap.html:18 text to "Answers climb up" (or "Answers climb up" in the same 2-4 word style). Chapter I and III rows already echo their cards ("Ask the Children", "Nodes, Not Edges").

### P2 (polish)
- **Second "0" badge not visible** (children.html:28-33, time ~16.5 s). The spec asks for two "0" badges under 9, but the 16.5 s frame shows only one 0 (left of 9). Check the placement of `children-z1` (side +1 gives x = p.x + 98 - 34) and whether it sits under the 20 edge or off-stage. Fix: confirm both badges are visible in a frame, or move z1 to a visible slot under 9.
- **Walk's root beat lags its caption** (walk.html:32-35, ~27.5 s). The line "Three takes one plus two. Depth: three." starts while the root is still plain; the root turns coral and gets its 3 about 1 s later (t2 + 0.9 and t2 + 1.0). Fix (optional): start the root ink at t2 + 0.3, alongside the red edge.
- **Safe-zone warnings** (26 total). Mostly the card titles at the top and the tree's outer leaves near the right edge. Expected for this layout; no change needed.
- **Walk to trap wipe** (~30.5 s). The walk's coral root and badge show in the top half of the wipe frame. Transitional only. No fix needed.

## Notes
- Frame 0 (0.3 s) shows the whole tree (3, 9, 20, 15, 7) and the seal. PASS.
- Recap pictures show the right idea: the mini tree is 2 over 1 and 1 (all answers, no struck or wrong state). PASS.
- Trap chapter shows the struck "2 edges" (trap.html:21-23) before the fix, then "A lone node has depth one" and "3 nodes". This is the allowed failure-then-fix shape. PASS.
- Row I echoes chapter I ("Ask the Children"). PASS. Row III echoes chapter III ("Nodes, Not Edges"). PASS.

## Polish pass

- **P1 fixed.** Recap row II now reads "Answers climb up" and the spoken line is "Answers climb up." (script.json, re-voiced). Rows now echo the chapter cards in order: Ask the children / Answers climb up / Nodes, not edges.
- **P2 fixed.** Both "0" badges under 9 now pop at scene time +0.3 s and +0.5 s of line 2 (about 16.0 and 16.2 s), so both show at 16.5 s.
- **P2 fixed.** Walk's root now inks at line +0.4 s with the red edge (+0.2 s), badge 3 at +0.5 s, stamp at +1.3 s, in step with the caption.
- Not changed: safe-zone warnings (expected), walk-to-trap wipe (transitional).
- Looked at: snapshots at 16.5 s, 28.5 s and the recap rows; not measured with pixel checks.
