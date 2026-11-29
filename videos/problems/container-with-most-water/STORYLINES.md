# Container With Most Water: storylines

Picked: **A**. The overview (`videos/two-pointers/`) already walks the article's nine-wall row, which is
too wide for a problem video (limit 8 cells). This film uses a smaller input,
`height = [1, 8, 6, 2, 5, 4, 8]` (seven walls, 21 pairs), so the tie rule shows up and the answer is 40.
Seal 器 means "vessel, container": the thing that holds the water.

- **A. Widest first, then discard the shorter wall** (picked). Hook: seven walls, area = gap x shorter wall, brute force n squared. I: start at both ends, moving inward only shrinks the gap, so only the shorter wall is worth moving. II: walk to 40 with a tie. III: never move the taller wall. Recap: three rows plus time and space.
- **B. Pour the water.** Fill each candidate container and watch the level, the shorter wall as the spill line. Vivid, but it leans on a metaphor the article only hints at.
- **C. Brute force race.** Show all 21 pairs scrolling by against the six pointer steps. Rejected: it spends the whole film on the slow way.

## Hand trace

`height = [1, 8, 6, 2, 5, 4, 8]`, `left, right = 0, 6`, `best = 0`. Area = `min(h[l], h[r]) * (r - l)`.
Move left if `h[l] < h[r]`, else right (ties move right).

| step | l | r | h[l], h[r] | area | best | move |
|---|---|---|---|---|---|---|
| 1 | 0 | 6 | 1, 8 | 1 x 6 = 6 | 6 | left (1 < 8) |
| 2 | 1 | 6 | 8, 8 | 8 x 5 = 40 | 40 | right (tie) |
| 3 | 1 | 5 | 8, 4 | 4 x 4 = 16 | 40 | right |
| 4 | 1 | 4 | 8, 5 | 5 x 3 = 15 | 40 | right |
| 5 | 1 | 3 | 8, 2 | 2 x 2 = 4 | 40 | right |
| 6 | 1 | 2 | 8, 6 | 6 x 1 = 6 | 40 | right |
| - | 1 | 1 | loop ends (left < right fails) | | **40** | |

Return 40. Brute force check: 21 pairs; best pair is indices 1 and 6, min(8, 8) x 5 = 40.
