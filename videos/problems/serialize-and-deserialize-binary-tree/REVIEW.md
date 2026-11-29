# Serialize and Deserialize Binary Tree: QA review (read-only pass)

Checks run: `npm run video -- check problems/serialize-and-deserialize-binary-tree` (0 errors, 33 safe-zone warnings, expected),
`npm run video -- snap problems/serialize-and-deserialize-binary-tree` (5 frames), plus `--at 6.5,20,30,33.5,44` (5 frames).
Snapshots: `videos/problems/serialize-and-deserialize-binary-tree/.hyperframes/artifacts/snapshots/65e1481f-eea6-4f89-b3b6-33aca0064dc5/` and `.../98f08498-cc1c-4bf0-8ab2-792150d9f19d/`.

## Brief checklist

| # | Item | Result |
|---|---|---|
| 1 | Facts | PASS. Every line matches the article. The walk re-traces to `1,2,#,#,3,4,#,#,5,#,#` (11 tokens: 5 nodes, 6 hashes) and back to the same tree, matching solution.py's `dfs` and `build`. Scene values match. |
| 2 | Script limits | PASS. 16 lines, 105 words (brief 90-110), longest line 10 words, cues total 54.425 s (≤ 58). Recap lines have `caption: false`. No banned words, no "Introducing". |
| 3 | Captions vs speech | PASS. All four `say` overrides respell digits only ("two", "one", "twenty-three", "O of n"). |
| 4 | Scene contract | PASS. Five files; root `data-composition-id`, `LC.scene(...)` and `__timelines` match the id; element ids prefixed; `LC.screen(` in nulls, walk, trap, recap and not in hook. |
| 5 | Banned code | PASS. No Math.random, Date.now, timers, repeat: -1, gsap `.from(` (`tl.fromTo` in recap.html:34 is fine), fetch, or tweens of left/top/width/height. |
| 6 | Timing | PASS. Every move uses `c.t(i)` / `c.end(i)` plus small offsets. |
| 7 | Sizes | PASS. Smallest font is 40 px (recap-mini). Longest file is walk.html at 71 lines. |
| 8 | Duplication | PASS. No helper repeated across scene files at 8 or more lines. |

## Findings

### P0 (wrong or misleading)

None.

### P1 (clearly hurts)

- **0:03.8 hook, hook.html:28 (`LC.ink(tl, T.nodes[1], ...)`) and hook.html:19 (`hook-down` / `hook-up` arrows).** Node 2 is inked ochre in the hook. In this video ochre means "null marker" (walk.html:29, hook.html:34), so the viewer first sees ochre on a real node. Fix: ink node 2 with `L.CORAL` or a neutral ring, or leave it as the one "being compared" colour and say so in STORYLINES. Also enlarge the ↓ and ↑ notes (46 px serde-note font is too small for an arrow glyph at 480/600, 975).

### P2 (polish)

- **0:13.6-0:14.5 nulls, nulls.html:17 (`LC.token(S, { id: 'nulls-tok', size: 110 })`).** The traversal ring uses the kit default colour, red. The brief reserves red for wrong and final answers, and the spec calls for indigo as the pointer colour. Fix: pass `color: LC.C.indigo` to `LC.token`. Same for walk.html:17 if the ring is kept there.
- **0:48.5-50.6 recap, recap.html:22 (`recap-m2`, "1,23").** The row III picture shows only the bad reading, which is ambiguous on its own. Fix: show `12,3 · 1,23` or `1,23 ≠ 12,3`, so the picture shows the fix, not just the problem.
- **0:54 recap, recap.html:6 (`#recap-seal`).** The seal sits over the kit's sun disc at the top right in the recap frame. Fix: move the seal or the sun, or accept it as scenery.
- **0:30 walk, walk.html:56 (`LC.hop(tl, tag, row.tx(k), ...)` in the rebuild loop).** The read tag runs one token ahead of the node being built (at 30 s the tag sits on the `#` after node 2 while the caption is "Otherwise make a node"). Acceptable as a look-ahead; note it in SPEC or delay the hop by 0.2 s.
