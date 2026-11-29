# Binary Tree Level Order Traversal: storylines

Picked: **A**. Example is the article's own tree `[3, 9, 20, null, null, 15, 7]` (5 nodes), answer
`[[3], [9, 20], [15, 7]]`. Seal 層 means "layer, level": one pass of the queue is one layer.

- **A. Queue, one level per pass** (picked). Hook: recursion dives to the bottom, wrong order for rows; a queue visits in order. I: front/back queue, the queue holds one level, read its size once. II: three passes over the example. III: re-reading the size bleeds levels; freeze it. Recap: three rows plus time and space.
- **B. DFS versus BFS.** Show the DFS visit order 3, 9, 20... against BFS side by side. Rejected: the article gives no cost for DFS, only "wrong order", and the second traversal eats the screen.
- **C. Empty-tree guard as the trap.** Chapter III on `None.val`. Rejected: the size bug is the article's first bullet and is the one that shows on the tree.

## Hand trace

`root = 3`, tree `[3, 9, 20, null, null, 15, 7]`. 9 is a leaf; 20 has children 15 and 7.
- Start: result = [], queue = [3].
- Pass 1: size 1. pop 3, level [3]; push 9, 20. result [[3]], queue [9, 20].
- Pass 2: size 2. pop 9, level [9], no children; pop 20, level [9, 20]; push 15, 7. result [[3], [9, 20]], queue [15, 7].
- Pass 3: size 2. pop 15, pop 7, level [15, 7]; no children. result [[3], [9, 20], [15, 7]], queue [].
- Loop ends. Answer [[3], [9, 20], [15, 7]].
- Bug (III): re-reading len(queue) in pass 1 after pushing 9, 20 would pull both into level [3, 9, 20]: levels bleed.
