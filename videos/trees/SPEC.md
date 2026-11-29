# Trees: spec

```text
GOAL:    The viewer can name the three tree ideas (recursion, one level per pass, carried bounds)
         and when each applies.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~50 s estimated (104 words, 15 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper #eadfc4 with fibre, ink #26221f 5 px lines,
         vermilion #b3362b rationed to the seal, the token ring, strikes and the "false" stamp.
         Round paper nodes (LC.tree). Level inks: level 0 coral, level 1 teal, level 2 ochre.
OBJECTS: TREE = LC.tree values [10, 5, 15, null, null, 6, 20], y 450, levelGap 210, size 110, width 600.
         Node by value (array index): 10 (0) root; 5 (1) left leaf; 15 (2) right; 6 (5) left of 15;
         20 (6) right of 15. Bottom of tree ~ y 980. Same tree, same place, in every scene.
         QUEUE = LC.cells 2 slots, label "queue", y 1070, size 110, index false, empty at build.
         number labels = LC.label 40 px placed up-right of a node (pos.x + 78, pos.y - 62).
MOTION:  enter back.out(1.7) 0.42 s or power4.out 0.24 s (stamp); token power2.inOut 0.45 s;
         scene change = LC.screen 0.55 s; exits 0.16 s. Ground / screen-from per scene:
         hook paper · recursion dusk, from left · levels night, from up · bounds dawn, from right ·
         recap paper, from down
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once, a tree
         that changes shape between scenes
```

## SHOTS (one entry per narration line)

```text
hook (paper)
  start   TREE fully drawn, all nodes cream, all edges inked (this is the thumbnail).
  L0 "A tree is a node plus two smaller trees."
          Left subtree {5} inks coral, then 0.3 s later right subtree {15, 6, 20} inks teal; the two
          edges out of 10 stay ink. Root 10 stays cream. End: root cream, two tinted subtrees.
  L1 "Most tree problems fall to three ideas."
          Chips I, II, III stamped left to right at y 1080 (card colours #d9776a, #6fb0a2, #d7a03a).
          End: tinted tree + three chips.

recursion (dusk) — card I "Trust the Recursion"
  start   TREE all cream, nothing else.
  L0 "One: ask each subtree for its answer."
          Token ring (red) lands on 10. Then a "?" label pops by 5 and a "?" label pops by 15.
  L1 "Empty answers zero; a leaf answers one."
          Leaves 5, 6, 20 ink coral one after another, each with a "1" label popping beside it
          (the "?" by 5 is swapped for "1"). End: three leaves coral with "1".
  L2 "One plus the deeper side. Depth: three."
          The "?" by 15 becomes "2" and 15 inks coral; the token stays on 10 and the edge 10->15
          is re-drawn red (the deeper side); then a "3" label by 10, 10 inks coral, and stamp
          "depth 3" lands at y 1080. End: all five nodes coral, labels 1,1,1,2,3, stamp.
          Check: dfs(5)=1, dfs(6)=1, dfs(20)=1, dfs(15)=1+max(1,1)=2, dfs(10)=1+max(1,2)=3.

levels (night) — card II "One Level per Pass"
  start   TREE all cream. No queue yet.
  L0 "Two: for rows, use a queue."
          QUEUE pops in at y 1070; "10" drops into slot 0 (LC.setCell).
  L1 "Read its size once: that many nodes, one level."
          Label "size 1" pops above the queue's left end. "10" leaves slot 0; node 10 inks coral;
          "5" and "15" drop into slots 0 and 1. End: queue [5, 15], 10 coral.
  L2 "Their children wait for the next pass."
          Label swaps to "size 2". "5" leaves, node 5 inks teal; "15" leaves, node 15 inks teal,
          and "6", "20" drop in behind as 15 is processed. In the `after`: "6", "20" leave, nodes
          6 and 20 ink ochre, queue empty. End: rows coral / teal / ochre = [[10], [5, 15], [6, 20]].

bounds (dawn) — card III "Carry the Bounds"
  start   TREE all cream.
  L0 "Three: in a search tree, parent checks are not enough."
          A small green tick pops on each edge midpoint in turn: 10-5 (5 < 10), 10-15 (15 > 10),
          15-6 (6 < 15), 15-20 (20 > 15). End: four ticks; the tree "looks valid".
  L1 "Six is left of fifteen, but right of ten."
          Edges 10->15 and 15->6 re-drawn red as one path; label "6 < 10" pops below 6; red strike
          through node 6. End: path red, 6 struck.
  L2 "Pass the range down: six needs ten to fifteen."
          Range labels pop down the path: "(10, ∞)" beside 15, then "(10, 15)" beside 6. Node 6
          inks red, stamp "false" lands at y 1080. End: ranges shown, 6 red, "false".
          Check: right of 10 -> low 10; left of 15 -> high 15; 6 is not in (10, 15).

recap (paper)
  start   empty paper.
  L0 "Trust the recursion."  Row 1 at y 520: words + mini 3-node tree with "1 1 -> 2" labels.
  L1 "One level per pass."   Row 2 at y 720: words + three short bands coral / teal / ochre.
  L2 "Carry the bounds."     Row 3 at y 920: words + tag "(10, 15)".
  L3 "Small trees answer for the big one."
          Rows fold away; title "Trees", the full TREE small (size 80) and the 木 seal pressed.
```

```text
QA:      start of hook: full tree visible (thumbnail) · end of hook L1: tinted subtrees + I II III ·
         end of recursion L2: labels 1,1,1,2,3 and "depth 3" · end of levels L2 (after the pause):
         three level inks, queue empty · end of bounds L2: (10, ∞), (10, 15), 6 red, "false" ·
         last frame: title + tree + seal
```
