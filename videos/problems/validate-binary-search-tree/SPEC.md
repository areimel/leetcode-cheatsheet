# Validate BST: spec (as built)

LOOK: the kit. Tree `[5,1,4,null,null,3,6]` (hook, I, II) and `[10,5,15,null,null,6,20]` (III), same shape and place
(`LC.vbst.tree`, size 130, levelGap 240, width 700). Range plaques (`LC.vbst.range`), indigo token ring, teal = fits, red = fails.
Grounds: hook paper, I dawn, II dusk, III night, recap paper.

SHOTS
- hook: tree at frame 0. L0 ring on 5. L1 plaques "smaller" (left of 1), "larger" (right of 4). L2 tick on edge 5-1, then "?" under 3.
- range (I): L0 ring on 5, "(low, high)". L1 ring to 1, "(low, 5)". L2 ring to 4, "(5, high)".
- walk (II): L0 ring on 5, "(-inf, inf)", 5 teal. L1 ring to 1, "(-inf, 5)", 1 teal. L2 ring to 4, "(5, inf)", 4 red, stamp "false". 3 and 6 untouched.
- parent (III): L0 four ticks. L1 path 10-15-6 red, "6 < 10", 6 struck. L2 ring 10 -> 15 "(10, inf)" -> 6 "(10, 15)", 6 red, stamp "false".
- recap: three rows with tags (low, high) / (-inf, 5) / (10, 15); L3 rows out, title, "time O(n)", "space O(h)", seal.
QA: 6.6 s (hook L1), 10.4 (hook end), 31.3 (poster: 4 red + false), 41.3 (III end), 52.3 (recap end).
