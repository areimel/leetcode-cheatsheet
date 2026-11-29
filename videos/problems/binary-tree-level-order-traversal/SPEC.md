# Binary Tree Level Order Traversal: spec

LOOK: the kit. Tree `[3, 9, 20, null, null, 15, 7]` (LC.tree, size 110, y 450, same place every scene), two-slot queue (LC.cells, y 985).
Level inks: level 0 coral, level 1 teal, level 2 ochre; red = wrong. Seal 層. Grounds: hook paper, queue dawn, walk dusk, freeze night, recap paper.
Shared setup in `lib.js` (`LC.levelOrder`). Narration is the clock (cues.json).

## SHOTS
- hook L0: tree at frame 0; levels ink coral / teal / ochre. L1: red ring 3 -> 20 -> 15. L2: ring out; queue pops with 3.
- queue L0: queue [3] (front/back notes); 3 leaves and inks coral; 9, 20 enter. L1: frame around queue; 9, 20 ink teal. L2: "size 2" note.
- walk L0: queue [3], "size 1"; 3 out (coral), chip [3], 9 and 20 in. L1: "size 2"; 9 then 20 out (teal), chip [9, 20], 15 and 7 in. L2: 15, 7 out (ochre), chip [15, 7]; chips become the red stamp [[3], [9, 20], [15, 7]].
- freeze L0: 3 out, 9 and 20 in, then taken too: red nodes, chip [3, 9, 20] struck. L1: chip out, 9 and 20 back in queue and teal, frame, plaque `range(len(queue))`.
- recap: three rows (queue cells, three bands, plaque), then title, O(n) / O(n), seal 層.

QA: hook end (ring on 15, then queue [3]) · queue L2 (frame + size 2) · walk end (stamp) · freeze L0 end (struck chip) · freeze end · last frame.
