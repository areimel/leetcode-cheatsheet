# Heap: spec

```text
GOAL:    The viewer can find the kth largest with a size-k min-heap and say why the root is the answer.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 54 s estimated (107 spoken words, 16 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper ground, ink lines, vermilion rationed to the
         seal, the "root" tag and strikes. Specific to this video: the heap is a binary tree of round
         nodes; the root is inked coral (chapters I-II) and ochre once it is the answer (III); numbers
         already fed in dim to 40% in the input row; evicted numbers sit in an "out" pile, struck light
OBJECTS: nums  = LC.cells, values [3, 2, 3, 1, 2, 4, 5, 5, 6], y 450, size 96, index:false, no label
         heap  = round-node tree in heap slots (level order): slot 0 root at (540, 700); slots 1-2 at
                 y 860, x 395 / 685; slots 3-4 at y 1020, x 320 / 470 (LC.tree, size 96, levelGap 160,
                 width ~440). A slot's node and its edge appear only when the slot is filled
         ktag  = plaque "k = 4", right of the row's end, x ~ 860, y ~ 590
         root  = LC.tag "root", red, on slot 0 (left of the node)
         out   = column of small solo cells (size 70) at x ~ 960 from y 700 down, label "out"
         label = plaque "min-heap" left of the tree, x ~ 110, y ~ 700
MOTION:  as linked-list: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s; a number moving
         from the row into a slot, or swapping between slots, is a hop power2.inOut 0.42 s with a
         40-90 px arc; a pop lifts the root 120 px and hops it to the out pile; scene change =
         sliding screen 0.55 s, vary `from` (top: bottom, cap: left, root: right)
GROUNDS: hook paper · top dusk · cap night · root dawn · recap paper
```

Exact heap states (Python `heapq` level order, checked by running the template):

| after | heap | evicted |
|---|---|---|
| push 3, 2, 3, 1 | `[1, 2, 3, 3]` | none |
| push 2 | `[1, 2, 3, 3, 2]` → pop → `[2, 2, 3, 3]` | 1 |
| push 4 | `[2, 2, 3, 3, 4]` → pop → `[2, 3, 3, 4]` | 2 |
| push 5 | `[2, 3, 3, 4, 5]` → pop → `[3, 3, 5, 4]` | 2 |
| push 5 | `[3, 3, 5, 4, 5]` → pop → `[3, 4, 5, 5]` | 3 |
| push 6 | `[3, 4, 5, 5, 6]` → pop → `[4, 5, 5, 6]` | 3 |

## SHOTS (one entry per narration line)

### hook (paper)
Frame 0: `nums` row of nine. Nothing else.
1. "Find the 4th largest of nine numbers." — `ktag` "k = 4" presses at the right. End: row + ktag.
2. "Sorting orders all nine to read one." — every cell hops to its place in descending order
   [6, 5, 5, 4, 3, 3, 2, 2, 1] (staggered 0.05 s; original index → new position: 8→0, 6→1, 7→2,
   5→3, 0→4, 2→5, 1→6, 4→7, 3→8). The 4th cell (value 4, now position 3) inks ochre; one red
   strike runs across positions 4-8; stamp "O(n log n)" presses below the row (y ~ 700).
   End: sorted row, 4 ochre, last five struck, stamp.
3. "Three heap ideas keep just four." — the five struck cells drop away (fall + fade 0.5 s), the
   stamp fades; chips I, II, III press below the remaining four as a small heap shape: I at
   (540, 760), II at (440, 900), III at (640, 900). End: cells 6 5 5 4, three chips in a triangle.

### top (dusk), card I
Start: `nums` in original order, all full opacity. Empty tree area.
1. "One: a min-heap keeps the smallest on top." — `label` "min-heap" pops; nums cell 0 (3) hops
   into slot 0 and the row cell dims to 40%; `root` tag drops beside it. End: tree [3].
2. "Push the first four; the 1 rises." — 0.9 s per push: 2 lands in slot 1 (edge drawn), then
   swaps with the root → [2, 3]; 3 lands in slot 2 → [2, 3, 3]; 1 lands in slot 3 (child of slot 1),
   swaps with slot 1 → [2, 1, 3, 3], then with the root → [1, 2, 3, 3]; the root inks coral.
   Row cells 1-3 dim as they leave. End: tree [1, 2, 3, 3], root 1 coral, nums 0-3 dim.

### cap (night), card II
Start: end of top, plus `ktag` "k = 4" at the right; `out` label at its column, pile empty.
1. "Two: when a fifth arrives, pop the smallest." — nums cell 4 (2) hops into slot 4 (child of
   slot 1, no swap) → [1, 2, 3, 3, 2]; a small plaque "5 > k" flashes by `ktag`; the root 1 lifts
   out above the tree; the slot-4 node moves up into slot 0 → [2, 2, 3, 3]; new root inks coral.
   End: tree [2, 2, 3, 3], the lifted 1 hanging above-right of the tree.
2. "The 1 can't be top four anymore." — the lifted 1 is struck red and hops into the `out` pile
   (first cell). End: out = [1].
3. "4, 5, 5, 6: each evicts the smallest." — four quick rounds, ~0.95 s each: the next nums cell
   hops into slot 4, the root lifts straight to the `out` pile (struck light), the tree snaps to the
   next state (values cross-fade 0.25 s): [2, 3, 3, 4] (out 2), [3, 3, 5, 4] (out 2),
   [3, 4, 5, 5] (out 3), [4, 5, 5, 6] (out 3). End: tree [4, 5, 5, 6], out = 1, 2, 2, 3, 3, all nums dim.

### root (dawn), card III
Start: end of cap (tree [4, 5, 5, 6], root coral, out pile of five, ktag, label).
1. "Three: the root is the weakest of the four." — an ink loop is drawn around the four tree
   nodes with the word "top four" at its right; the root 4 re-inks ochre. End: loop + ochre root.
2. "So it's the 4th largest: 4." — stamp "4th largest = 4" presses under the tree (y ~ 1110).
3. "Cost: O(n log k), not O(n log n)." — `code` plaque `O(n log k)` lands left of the stamp;
   a struck `O(n log n)` lands beside it, strike drawn on "not n log n".
4. "For k smallest, use a max-heap." — the `label` plaque flips (rotateX 180°, 0.4 s) from
   "min-heap" to "max-heap", and a small plaque "k smallest" appears under it.

### recap (paper)
Three rows, each printed (title 64 px, left at x 120) on its line with a mini picture at the right:
1. "Smallest on top." — row at y 480; mini 3-node tree with a coral root.
2. "Cap it at k." — row at y 660; mini root lifting toward a mini struck cell.
3. "Read the root." — row at y 840; mini tree with an ochre root and a ring on it.
4. "The weakest of the best sits on top." — the heap [4, 5, 5, 6] (size 70, root ochre) lands at
   y ~ 960, the line prints under it at y ~ 1120 (serif 56 px), then seal 山 presses.

```text
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         a heap state that is not in the table above
QA:      0.3   nine-cell row visible (thumbnail)
         end of hook line 2      sorted row 6 5 5 4 3 3 2 2 1, 4 ochre, last five struck, "O(n log n)"
         end of top line 2       tree [1, 2, 3, 3], root coral
         end of cap line 2       tree [2, 2, 3, 3], out = [1]
         end of cap line 3       tree [4, 5, 5, 6], out = 1 2 2 3 3
         end of root line 4      ochre root, "4th largest = 4", label reads "max-heap"
```
