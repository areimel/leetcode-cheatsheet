# LRU Cache: QA review (read-only pass)

Checks run: `npm run video -- check problems/lru-cache` (0 errors, 33 safe-zone warnings, expected),
`npm run video -- snap problems/lru-cache` (5 frames), plus `--at 9.5,31.8` (2 frames).
Snapshots: `videos/problems/lru-cache/.hyperframes/artifacts/snapshots/d6b297e1-7bce-4763-8e95-74d6025943a6/` and `.../25a7f651-7894-4800-aad2-9fc2e19d70e6/`.

## Brief checklist

| # | Item | Result |
|---|---|---|
| 1 | Facts | FAIL. Every spoken line matches the article, and the trace matches solution.py. The hook map shows 3 keys in a capacity-2 cache (see P0). |
| 2 | Script limits | FAIL. 16 lines, 103 words, 52.856 s, all lines ≤ 9 words, no banned words. The recap's last line gives only time, not space (P1). |
| 3 | Captions vs speech | PASS. All `say` overrides respell symbols only (O(1), -1, numbers). |
| 4 | Scene contract | PASS. Five files; ids, `data-composition-id`, `LC.scene`, `__timelines` and element-id prefixes agree; `LC.screen(` in pair, walk, trap, recap and not in hook. |
| 5 | Banned code | PASS. No Math.random, Date.now, timers, repeat: -1, gsap `.from(` (pair.html:19 is an `LC.arc` option named `from`), fetch, or tweens of width/height/left/top. |
| 6 | Timing | PASS. All moves use `c.t(i)` / `c.end(i)` plus small offsets. |
| 7 | Sizes | PASS. Smallest font is 36 px (trap-op). Longest file is walk.html at 62 lines. |
| 8 | Duplication | PASS. The lift-and-set-down block (about 3 lines) is in walk.html:37-39 and pair.html:38-40, under the 8-line threshold. |

## Findings

### P0 (wrong or misleading)

- **0:09.5, hook.html:27 and hook.html:38.** The hook map is built with `rows: 3` and gets keys 1, 2 and 3, while the cache is labelled "capacity 2" with two empty cells. The map holds three entries, which breaks the invariant the film is about. Fix: `rows: 2` and put only the two live keys (1 and 3, the end state of the example), or show put(3,3) evicting 2 in the hook. Keep the "map finds keys fast" beat.

### P1 (clearly hurts)

- **0:48.5-50.6, script.json:52 (recap line "O(1) per operation.").** The brief asks for the recap's last line to give time and space from the frontmatter. Space is missing. Fix: `"text": "O(1) per operation, O(capacity) space."` with `"say": "O of one per operation, O of capacity space."`, `"caption": false` kept. Re-run `voice` after the text change, then `check`.

### P2 (polish)

- **0:31.8, walk.html:52-53 (`M.rows[1]` strike and exit).** After eviction the map shows rows 1 and 3 with an empty gap where row 2 was (seen in the 31.8 frame). Fix: move row 3 up after the exit, or accept the gap and keep it deliberate.
- **0:31.8, walk.html:57 (`LC.swap(tl, op, 'get(2)', t3)`).** The 31.8 frame still reads `put(3,3)` on the op plaque while the narration already says "That was 2. Get 2 returns -1." Probably a sub-second swap, not a defect. Check at 32.5 s; if the plaque still reads `put(3,3)`, move the swap earlier.
- **0:49.9, recap.html:35-36 (row III, `recap-m2`).** The ochre node 1 at the tail reads as "being evicted" rather than "the next to evict". Fix: add a short label, or colour it teal to match row II.
- **Not re-shot.** The 24.8, 26.8, 33.2, 37.8, 41.2 and 49.5 frames from the earlier review were not re-shot here. The hook's "order ?" stamp was not visible at 9.5 (it comes later), so verify it at about 7.8 s.

## Polish pass
- P0 fixed: hook map has 2 rows (keys 1, 2) and the hook list is head,2,1,tail, matching capacity 2 after `put(2,2)`.
- P1 fixed: last recap line "O(1) per operation, O(capacity) space." (re-voiced: 54.391 s); the recap title shows both lines.
- P2 fixed: map row 3 slides up after the eviction; op plaque reads `get(2)` from 0.25 s before line 3; recap row III node is ochre with a dashed border ("next to leave").
- Checked after: `check` 0 errors; frames at 7.8, 31.8, 32.6, 33.4, 49.5, 51.5, 54.1 s. Poster stays 33.
