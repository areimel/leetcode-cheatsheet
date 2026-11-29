# Backtracking: spec

```text
GOAL:    The viewer can name the three backtracking steps (choose-explore-undo, only look right,
         record every node) and why Subsets builds each answer exactly once.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~48 s estimated (96 words, 14 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper #eadfc4 with fibre, ink #26221f 5 px lines,
         vermilion #b3362b rationed to the seal, the token ring and strikes.
         Inks: chosen numbers coral (I) / teal (II), recorded nodes ochre (III).
OBJECTS: DTREE = LC.graph, directed, size 104. Nodes {key, label, x, y} (centres):
           e "[ ]" (540, 480)
           1 "1" (260, 650)       2 "2" (620, 650)       3 "3" (900, 650)
           12 "1,2" (160, 820)    13 "1,3" (360, 820)    23 "2,3" (720, 820)
           123 "1,2,3" (160, 990)
         edges e->1, e->2, e->3, 1->12, 1->13, 2->23, 12->123. Every node and edge hidden until built.
         Bottom ~ y 1042. Same layout in every chapter.
         GHOST "2,1" (right only) = a dashed node (as .lc-node--dummy) at (520, 820) + dashed edge from 2.
         NUMS = LC.cells [1, 2, 3], label "nums", index false. Hook: size 140, y 560.
           Chapters: size 100, y 1070.
         SLOTS (hook) = LC.cells 8 empty, size 108, y 820, index false.
         RESULTS (record) = LC.cells 8 empty, size 108, y 1070, index false.
MOTION:  enter back.out(1.7) 0.42 s or power4.out 0.24 s (stamp); token power2.inOut 0.45 s per hop;
         climbing back up = one hop per level, 0.35 s; scene change = LC.screen 0.55 s; exits 0.16 s.
         Ground / screen-from per scene:
         hook paper · choose night, from right · right dusk, from left · record dawn, from up ·
         recap paper, from down
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, the whole decision tree dropped on at once
```

## SHOTS (one entry per narration line)

```text
hook (paper)
  start   NUMS big (size 140, y 560): 1 2 3 (thumbnail).
  L0 "Every subset of [1, 2, 3]: eight answers."
          SLOTS pop left to right, 0.08 s apart; label "8" pops under the row's right end.
  L1 "Pick freely, and [2, 1] repeats [1, 2]."
          "1,2" writes into slot 0, then "2,1" into slot 1; red strike through slot 1 and label
          "repeat" under it. End: 8 slots, two filled, one struck.
  L2 "Backtracking builds each one once, in three steps."
          Chips I, II, III stamped at y 1080.

choose (night) — card I "Choose, Explore, Undo"
  start   DTREE root "[ ]" only, token ring on it; NUMS (size 100, y 1070) cream.
  L0 "One: choose a number and go deeper."
          Three steps down the left spine, 0.5 s apart: NUMS cell for the number inks coral, edge
          draws, node pops, token hops: [ ] -> 1 -> 1,2 -> 1,2,3. End: token on 1,2,3, all NUMS coral.
  L1 "Then undo that exact choice, and try the next."
          Token climbs to 1,2 (NUMS 3 un-inks), then to 1 (NUMS 2 un-inks); nodes 1,2,3 and 1,2 drop
          to a muted ink (done). Then edge 1->13 draws, node 1,3 pops, token hops onto it, NUMS 3
          inks coral. End: token on 1,3, NUMS 1 and 3 coral.
          Check: path [1,2,3] -> pop 3 -> [1,2] (no i left) -> pop 2 -> [1] -> push 3 -> [1,3].

right (dusk) — card II "Only Look Right"
  start   DTREE with [ ], 1, 1,2, 1,2,3, 1,3 (and their edges); token on 1,3; NUMS cream.
  L0 "Two: after a choice, only look to its right."
          Token climbs 1,3 -> 1 -> [ ]; edge e->2 draws, node 2 pops, token on it; NUMS 2 inks teal.
          Pointer tag "start" (teal) drops on NUMS cell index 2; NUMS 1 greys out with a thin
          red strike. End: token on 2, only cell 3 open to the right.
  L1 "So [2, 1] is never built. No duplicates."
          GHOST "2,1" pops dashed, is struck red and falls away (y +300, fade). Then edge 2->23
          draws, node 2,3 pops, token on it, NUMS 3 inks teal. End: 7 nodes, token on 2,3.
          Check: backtrack(start = 2) at [2] loops only i = 2 (value 3).

record (dawn) — card III "Record Every Node"
  start   DTREE with 7 nodes (no 3 yet); token on 2,3. No NUMS, no RESULTS.
  L0 "Three: every node is already a subset. Record it."
          Token climbs to [ ]; edge e->3 draws, node 3 pops (8 nodes). RESULTS pops; each node in
          visit order flashes ochre and its label drops into the next slot, 0.2 s apart:
          [ ], 1, 1,2, 1,2,3, 1,3, 2, 2,3, 3. End: 8 filled slots, all nodes ochre.
  L1 "Save a copy, because the path keeps changing."
          Code plaque `res.append(path[:])` with `path[:]` highlighted pops at left 520, top 930.
  L2 "Eight nodes, eight subsets, each exactly once."
          Stamp "8 = 2³" lands at (860, 480). End: full tree, 8 results, plaque, stamp.
          Check: DFS order = the solution's res order; 8 = 2^3 (article).

recap (paper)
  start   empty paper.
  L0 "Choose, explore, undo."  Row 1 at y 520: words + mini node going down and back up (two arrows).
  L1 "Only look right."        Row 2 at y 720: words + mini NUMS 1 2 3 with "start" tag, 1 greyed.
  L2 "Record every node."      Row 3 at y 920: words + 8 small ochre tiles.
  L3 "Take it back, then try the next."
          Rows fold away; title "Backtracking", the full DTREE small (scale 0.6), 戻 seal pressed.
```

```text
QA:      start of hook: nums 1 2 3 (thumbnail) · end of hook L1: 8 slots, "2,1" struck ·
         end of choose L0: left spine to 1,2,3, token on it · end of right L1: ghost gone, 7 nodes,
         token on 2,3 · end of record L2: 8 results in DFS order, plaque, "8 = 2³" ·
         last frame: title + tree + seal
```
