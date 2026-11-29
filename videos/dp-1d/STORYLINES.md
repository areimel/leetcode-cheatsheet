# 1-D Dynamic Programming: storylines

Picked: **A**. All three use the kit's woodblock look and one input, House Robber
`[2, 7, 9, 3, 1]` → 12 (rob 2 + 9 + 1), from the house-robber article. Seal: 記 "to record,
write down": DP is recursion that writes each answer down once.

- **A. Write it down once** (picked). Hook: a row of houses, the no-neighbours rule, then the brute-force recursion tree with its repeated questions inked, folding into one row of answer cells. Three cards follow the template's recipe: name the state, make the choice (skip or rob), shrink to two numbers. Recap ends on the filled row `0 2 7 11 11 12`.
- **B. The greedy trap.** Opens on "take the biggest house" winning on `[2, 3, 2]`'s 3 and losing to 2 + 2 (the article's counterexample), then DP as the fix. Sharp, but it means a second input, and the series' hooks would start to look like "the bug" every time.
- **C. Climbing the stairs.** Climbing Stairs `n = 3` → 3 ways; a walker climbs while the count row fills `1 1 2 3`. Gentle and very visual, but the sum has no choice in it, so the "skip or rob" idea the pattern hangs on would be missing.
