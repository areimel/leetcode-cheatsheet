# Container With Most Water: spec

```text
GOAL:    Viewer can say: start at both ends, move the shorter wall, keep the best; and why never the taller.
OUTPUT:  HyperFrames 1080 x 1920, 30 fps, 53.5 s (narration is the clock; cues.json). Poster 34 s (right on index 4).
LOOK:    the kit, as videos/two-pointers. Seal 器 (vessel). Grounds: hook paper, widest dawn, walk dusk, trap night, recap paper.
OBJECTS: walls = LC.bars [1, 8, 6, 2, 5, 4, 8] (lib.js LC.containerWater), baseY 860, width 900, 36 px/unit
         left = red tag up, right = indigo tag down, area plaque y 1060 (swap text), best plaque teal (700, 440)
SHOTS:
  hook   frame 0 walls. L0 ripple. L1 plaque `gap x shorter wall`. L2 a/b brute-force sweep and restart, then left/right pop on the ends.
  widest L0 tags + coral ends + water 0..6. L1 plaque gap 6 -> 5 -> 4 as right hops in. L2 wall 0 red, "move the shorter", left to 1.
  walk   L0 tags, ends coral, water, `min(1, 8) x 6 = 6`, best 6. L1 wall 0 red, left to 1, water 1..6.
         L2 `min(8, 8) x 5 = 40`, best 40. L3 right hops 6 -> 1 (areas 16, 15, 4, 6), meet, ends ochre, stamp 40.
  trap   L0 tags, then right (taller) hops to 5: `min(1, 4) x 5 = 5` struck red. L1 `width down, limit 1`, right undone, left to 1.
  recap  three rows with mini walls (ends coral / wall 0 struck / ends ochre), title O(n) time O(1) space, full row, seal.
QA:      24.4 s walk L0 area 6 · 30.8 s best 40 · 33.6 s right on index 4, 15 · 35.9 s stamp 40 · 53.25 s recap
```
Hand trace: see STORYLINES.md.
