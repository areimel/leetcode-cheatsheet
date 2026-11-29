# Invert Binary Tree: spec

```text
GOAL:    The viewer can state the recursive move (invert both subtrees, then swap the two results),
         watch it run bottom-up on [4, 2, 7, 1, 3, 6, 9], and avoid overwriting left before saving it.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    49.451 s (narration is the clock, cues.json); 95 words, 15 lines
LOOK:    the kit, as videos/trees/. Seal 反 (flip, turn over). Teal = inverted / done, coral = the
         left subtree (idea I), red = strike, answer stamp, ring. Grounds: hook paper, I dawn, II dusk,
         III night, recap paper. Screen-from: I up, II right, III down, recap left.
OBJECTS: TREE = LC.invertBinaryTree.tree (lib.js): values [4, 2, 7, 1, 3, 6, 9], x 540, y 450,
         width 720, levelGap 230, size 120. Index: 0=4, 1=2, 2=7, 3=1, 4=3, 5=6, 6=9.
         Root centre y 510, leaves y 970. Same place in every scene.
         Swaps are x/y transforms with tracked offsets: swapPair (leaves), swapSubtrees (2- and 7-subtree move rigidly).
BANNED:  a tree that changes shape between scenes, anything on screen before its line (except hook frame 0).
```

## SHOTS (one entry per narration line)

```text
hook (paper)
  start   TREE cream, seal 反 top right. Nothing else.
  L0 "Flip this tree left to right."
          Two curved arrows (coral, teal) under the tree between nodes 2 and 7.
  L1 "Don't picture the whole mirrored tree at once."
          Arrows fade; note "the whole mirror at once" appears at y 1175 and is struck red.
  L2 "Give one node a job, and trust the recursion."
          Note fades; ring on root 4; plaque `invert(node)` pops at y 1100.

job (dawn) — card I "One Node's Job"
  start   TREE cream.
  L0 "Invert both subtrees, then swap the two results."
          Ring on 4; nodes 2,1,3 ink coral; 7,6,9 ink teal; two exchange arrows draw. End: tinted tree + arrows.
  L1 "The empty tree is its own mirror."
          Arrows fade; plaque `None is its own mirror` pops at y 1100.

walk (dusk) — card II "Leaves Up"
  start   TREE cream, stamp hidden.
  L0 "The recursion reaches the leaves first."
          Ring on 4, then 7, then 9 (right first, as the code does); leaves 1,3,6,9 ink teal.
  L1 "Under 7, six and nine trade places."   Ring to 7; leaves 6 and 9 swap (hop over/under); 7 inks teal.
          Check: 7's children (6, 9) become (9, 6).
  L2 "Under 2, one and three trade places."  Ring to 2; leaves 1 and 3 swap; 2 inks teal. (1, 3) -> (3, 1).
  L3 "Last, 2 and 7 swap under 4."
          Ring to 4; the 2-subtree and the 7-subtree swap as rigid pieces; 4 inks teal; red stamp
          `[4, 7, 2, 9, 6, 3, 1]` at y 1100. Level order must read 4 / 7 2 / 9 6 3 1.

trap (night) — card III "Save Both Children"
  start   TREE cream.
  L0 "Overwrite left first, and a subtree is lost."
          Plaque `root.left = invert(root.right)`; red strike through node 2; the 2-subtree fades;
          red note "lost".
  L1 "Compute both results, then assign."
          Plaque and note fade; subtree returns; plaque `root.left, root.right = invert(right), invert(left)`;
          the two subtrees swap together. End: 7 on the left, 2 on the right.

recap (paper)
  start   empty paper.
  L0 "One node's job."            Row 1 at y 520 + mini tree 4 / 2 coral / 7 teal.
  L1 "Leaves up."                 Row 2 at y 720 + mini tree 4 / 7 / 2 all teal.
  L2 "Compute both, then assign." Row 3 at y 920 + the solution's own line as a two-line code plaque.
  L3 "O of n time, O of h space."  Stamp "O(n) time, O(h) space" at y 1170, then seal 反.
```

## QA (times from cues.json)

```text
0.3 s    hook frame 0: whole tree, no arrows, no plaque.
5.0 s    hook L1: note struck, arrows gone.
15.5 s   job L0 end: coral / teal subtrees and two arrows.
26.0 s   walk L2: 7's leaves already (9, 6); ring on 2.
29.8 s   walk end: mirrored tree 4 / 7 2 / 9 6 3 1 and the stamp.
33.5 s   trap L0: strike on 2, plaque `root.left = invert(root.right)`.
37.0 s   trap end: tree swapped at the top level, not blurred.
46.5 s   recap: three rows, code line fits inside x 54-1026, stamp visible.
```
