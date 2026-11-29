# Maximum Depth of Binary Tree: spec

Look: the kit, as `videos/trees/`. Tree `[3, 9, 20, null, null, 15, 7]` via `LC.maxd.tree` (lib.js), same place in every scene. Coral = answered, teal = counted (III), red = deeper path / wrong count. Seal 深.

## SHOTS
- hook (paper): frame 0 whole tree + seal. L1 path 3-20-15 drawn red. L2 "?" on root. L3 "?" on 9 and 20.
- children (dawn): L0 token on root, root coral, plaque `1 + max(left, right)`. L1 two "0" badges under 9.
- walk (dusk): L0 leaves 9, 15, 7 coral with badge 1. L1 20 coral, badge 2. L2 red edge 3-20, root coral, badge 3, stamp "depth 3".
- trap (night): L0 red path, note "2 edges" struck. L1 note leaves; 15 teal, badge 1. L2 20 and 3 teal, badges 2, 3, note "3 nodes".
- recap (paper): three rows (mini tree, `1 + max`, `3 nodes`); last line: title, tree, `O(n) time · O(h) space`, seal.

QA: hook end, children end, walk end (depth 3 stamp), trap L0 end (struck), trap end, last frame.
