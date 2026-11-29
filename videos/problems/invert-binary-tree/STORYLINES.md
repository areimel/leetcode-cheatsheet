# Invert Binary Tree: storylines

Picked: **A**. Example is the article's own `[4, 2, 7, 1, 3, 6, 9]` (7 nodes, 3 levels, fits `LC.tree`),
answer `[4, 7, 2, 9, 6, 3, 1]`. Seal 反 means "flip, turn over, reverse". The hook uses the article's own
framing (do not picture the whole mirrored tree), not an invented brute force.

- **A. One node's job** (picked). Hook: flip the tree, but don't picture the whole result; give one node a job. I: invert both subtrees, then swap; empty tree is its own mirror. II: leaves first, swaps rise level by level to the root. III: overwriting left loses a subtree; compute both, then assign. Recap: three rows plus O(n) time, O(h) space.
- **B. Swap everything top-down.** Preorder: swap at each node, then recurse. Correct (article says either order works) but the article's insight is the recursive mindset, and `solution.py` recurses first.
- **C. Mirror-image reading.** Show the input and output side by side and ask what changed. Pretty, but it teaches the result, not the method.

## Hand trace

`invert_tree(root)`: recurse on right and left, then `root.left, root.right = inv(right), inv(left)`. Right is evaluated first.

| Step | Call | State after |
|---|---|---|
| 1 | inv(4) calls inv(7), then inv(2) | nothing changed yet |
| 2 | inv(7) calls inv(9) | inv(9): children None, returns 9 (leaf) |
| 3 | inv(7) calls inv(6) | returns 6 (leaf) |
| 4 | 7: left, right = 9, 6 | 7's children were (6, 9), now (9, 6) |
| 5 | inv(2) calls inv(3), inv(1) | both leaves, unchanged |
| 6 | 2: left, right = 3, 1 | 2's children were (1, 3), now (3, 1) |
| 7 | 4: left, right = inv(7), inv(2) = 7, 2 | 4's children were (2, 7), now (7, 2) |

Final level order: `[4, 7, 2, 9, 6, 3, 1]`, equal to the article's output. Each node swapped once.
In the video the order is left-to-right (7's pair, then 2's pair, then 4), which matches the article's "recursion reaches the leaves first"; the swaps are the same.
