# Maximum Depth of Binary Tree: storylines

Picked: **A**. The article's own example `[3, 9, 20, null, null, 15, 7]` (5 nodes, 7 slots) fits the
screen. Seal 深 means "deep": the problem asks how deep the tree goes. The pattern video (`videos/trees/`)
uses 木 and shows depth 3 on a different tree; this film walks the article's tree.

- **A. Ask the children** (picked). Hook: one node can't tell its depth, so ask its children. I: depth = 1 + deeper child, empty = 0. II: answers climb from the leaves 9, 15, 7 to 20 to 3. III: count nodes, not edges. Recap: three rows plus O(n) time, O(h) space.
- **B. Peel the layers.** Count levels with a queue. Rejected: the article only names BFS as the stack-overflow fallback, so the main idea would not come from it.
- **C. Minimum-depth contrast.** Show why `1 + min` fails. Rejected: that is the Minimum Depth variation, not this problem.

## Hand trace

`max_depth(root)` = 0 if None, else `1 + max(max_depth(left), max_depth(right))`. Tree `[3, 9, 20, null, null, 15, 7]`.

1. `max_depth(3)` calls left first: `max_depth(9)`.
2. `max_depth(9)`: left None -> 0, right None -> 0, returns 1 + max(0, 0) = 1.
3. `max_depth(20)`: calls `max_depth(15)`.
4. `max_depth(15)`: both children None, returns 1.
5. `max_depth(7)`: both children None, returns 1.
6. `max_depth(20)` returns 1 + max(1, 1) = 2.
7. `max_depth(3)` returns 1 + max(1, 2) = 3.

Final answer: 3 (path 3 -> 20 -> 15, three nodes). Video order: leaves 9, 15, 7 (each 1), then 20 (2), then 3 (3).
