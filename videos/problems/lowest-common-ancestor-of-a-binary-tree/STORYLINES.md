# Lowest Common Ancestor of a Binary Tree: storylines

Picked: **A**. Seal 祖 means "ancestor", the node every answer is named after. Example: the article's tree
`[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]` (9 nodes, 4 levels, all values unique). Chapters I-II use
`p = 7, q = 1` (answer 3) instead of the article's `p = 5, q = 1`: that case is only three calls and never shows a
report climbing or a null coming back. Chapter III uses the article's second case, `p = 5, q = 4` (answer 5).

- **A. Reports climb the tree** (picked). Hook: no ordering to steer by, so each call reports what it found. I: the three outcomes (target, pass up, both = split). II: walk 7 and 1, nulls and reports travelling up to the split at 3. III: stop at the first target, shown with 5 and 4. Recap: three rows plus time and space.
- **B. Meeting point of two paths.** Trace root-to-node paths for p and q and find where they diverge. Rejected: the article never uses paths, and it costs extra space.
- **C. Search tree contrast.** Open with the BST ordering trick (LeetCode 235). Rejected: a variation, and the hook would spend time on a different problem.

## Hand trace

Code: `if root is None or root is p or root is q: return root`; `left = lca(root.left)`; `right = lca(root.right)`;
`if left and right: return root`; `return left or right`. Tree: 3(5(6, 2(7, 4)), 1(0, 8)). `None` children of 6, 7, 4, 0, 8 are leaves' empty slots.

p = 7, q = 1:

| Step | Call | State | Returns |
|---|---|---|---|
| 1 | lca(3) | not a target, recurse left | (pending) |
| 2 | lca(5) | not a target, recurse left | (pending) |
| 3 | lca(6) | not a target; both children None -> None, None; `left and right` false | None |
| 4 | lca(2) | not a target, recurse left | (pending) |
| 5 | lca(7) | 7 is p | 7 |
| 6 | lca(4) | not a target; both children None | None |
| 7 | back at 2 | left = 7, right = None; not both | 7 (`left or right`) |
| 8 | back at 5 | left = None (from 6), right = 7 | 7 |
| 9 | lca(1) | 1 is q (its children 0 and 8 are never visited) | 1 |
| 10 | back at 3 | left = 7, right = 1: both non-null | 3 |

Final answer: node 3. Matches the article's rule: both children non-null means this node is the split point.

p = 5, q = 4:

| Step | Call | State | Returns |
|---|---|---|---|
| 1 | lca(3) | not a target, recurse left | (pending) |
| 2 | lca(5) | 5 is p: return at once (6, 2, 7 and 4 are never visited) | 5 |
| 3 | lca(1) | not a target; lca(0) = None, lca(8) = None | None |
| 4 | back at 3 | left = 5, right = None | 5 |

Final answer: node 5. Matches the article ("5 is an ancestor of 4, so 5 is the answer").

## Per-line picture notes (for the build step)

- Tree `LC.tree` values `[3,5,1,6,2,0,8,null,null,7,4]`, 4 levels, same place every scene; check 90-100 px nodes fit.
- Hook frame 0: whole tree, with `p` tag on 7 and `q` tag on 1 (and the two values named).
