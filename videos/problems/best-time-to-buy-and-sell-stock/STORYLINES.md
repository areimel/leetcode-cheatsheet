# Best Time to Buy and Sell Stock: storylines

Picked: **A**. Uses the article's own example `prices = [7, 1, 5, 3, 6, 4]` (6 cells, answer 5). The trap
uses the article's `[2, 4, 1]` (answer 2, not 3). Seal 買 means "buy": the cheapest day so far is the buy day.

- **A. Carry the cheapest day** (picked). Hook: brute force pairs every buy with every sell, n squared. I: for any sell day the best buy is the cheapest earlier price, so carry it. II: one pass, update lowest then price minus lowest, ending on 5. III: max minus min ignores order; `[2, 4, 1]`. Recap: three rows plus time and space.
- **B. Shopper with a notebook.** The viewer remembers the lowest price seen like a shopper noting the best deal. Charming, but the article never uses it.
- **C. Window with jumping left.** Frame it as a sliding window where `left` jumps to each new low. The article mentions it, but the window frame adds nothing a lowest tag does not show, and it blurs the one-number insight.

## Hand trace

`lowest = inf`, `best = 0`; each day: `lowest = min(lowest, price)`, then `best = max(best, price - lowest)`.

| day | price | lowest | price - lowest | best |
|---|---|---|---|---|
| 0 | 7 | 7 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 |
| 2 | 5 | 1 | 4 | 4 |
| 3 | 3 | 1 | 2 | 4 |
| 4 | 6 | 1 | 5 | 5 |
| 5 | 4 | 1 | 3 | 5 |

Answer: **5** (buy at 1, sell at 6).

Trap `[2, 4, 1]`: max - min = 4 - 1 = 3 (wrong, 1 comes after 4). Real walk: 2 -> lowest 2, 0, best 0; 4 -> 2, profit 2, best 2; 1 -> lowest 1, profit 0, best 2. Answer **2**.
