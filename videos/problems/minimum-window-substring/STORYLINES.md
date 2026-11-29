# Minimum Window Substring: storylines

Picked: **A**. Seal 含 means "contain": the window must contain every needed character.
Example: `s = "ABDOBAC"`, `t = "ABC"` (7 cells; the article's 13-letter example is too wide). Answer `"BAC"`.
Chapter III uses `s = "ABA"`, `t = "AA"` (answer `"ABA"`), from "Duplicates in t matter".

- **A. One missing counter** (picked). Hook: brute force is too slow. I: a single `missing` number. II: grow, free surplus shrink, record, answer. III: duplicates need counts, not a set.
- **B. Two maps compared.** Show comparing window counts to `t` counts each step, then replace with one number. Rejected: needs two tables on screen, and the article only mentions this in passing.
- **C. Surplus is negative.** Focus on `need` going negative for letters outside `t`. Rejected: abstract, and the walk is clearer with `missing`.

## Hand trace

`need = {A:1,B:1,C:1}`, `missing = 3`, `left = 0`, `best = none`.

| right | ch | need[ch] before | missing | need after | action |
|---|---|---|---|---|---|
| 0 | A | 1 | 2 | A0 | grow |
| 1 | B | 1 | 1 | B0 | grow |
| 2 | D | 0 | 1 | D-1 | surplus |
| 3 | O | 0 | 1 | O-1 | surplus |
| 4 | B | 0 | 1 | B-1 | surplus |
| 5 | A | 0 | 1 | A-1 | surplus |
| 6 | C | 1 | 0 | C0 | valid, shrink |

Shrink at right 6: s[0]=A need -1 so A0, left 1; s[1]=B need -1 so B0, left 2; s[2]=D -1 so 0, left 3; s[3]=O -1 so 0, left 4; s[4]=B need 0, stop. Window [4,6] = "BAC", length 3 < inf: best = (4, 3). Then need[B] += 1 (B1), missing 1, left 5. Loop ends. Return s[4:7] = **"BAC"**.

Chapter III: `s = "ABA"`, `t = "AA"`: need A2, missing 2. r0 A: missing 1, A1. r1 B: B-1. r2 A: need A was 1 > 0 so missing 0, A0. Valid; s[0]=A need 0, no shrink. Window [0,2] = "ABA", length 3. Returns **"ABA"**. A set of t's letters would be satisfied at "A" (wrong).
