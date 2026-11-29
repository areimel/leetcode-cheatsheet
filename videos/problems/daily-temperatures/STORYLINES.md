# Daily Temperatures: storylines

Picked: **A**. Uses the article's own example `[73, 74, 75, 71, 69, 72, 76, 73]` (8 cells, fits) ->
`[1, 1, 4, 2, 1, 1, 0, 0]`. The overview (`videos/stack/`) walks a 5-day input; this film walks the article's.
Seal 暖 means "warm": the whole question is the wait for a warmer day.
Chapter I shows a snapshot after day 4 (stack 2, 3, 4; waits for days 0 and 1 already written as 1, 1, which
the hand trace below derives), II walks days 5-7 to the answer stamp, III shows the `<` vs `<=` trap on `[70, 70]`.

- **A. Waiting days share a stack** (picked). Hook: brute force rescans, many days wait on one warmer day. I: stack of indices, temperatures never go up. II: day 5, 6, 7 pop and push, ending on the answer. III: equal is not warmer. Recap: three rows plus time and space.
- **B. Store indices, not temperatures** as the trap. Needs a made-up wrong version that stores temps; the article's bullet is real but the failure is less visible than equal temperatures.
- **C. Leftovers are zeros** as the trap. Already shown at the end of II, so it would repeat.

## Hand trace

`answer = [0]*8`, `stack = []`. Temps: 0:73 1:74 2:75 3:71 4:69 5:72 6:76 7:73.

| i | temp | pops (top < temp?) | answer writes | stack after |
|---|---|---|---|---|
| 0 | 73 | none (empty) | | [0] |
| 1 | 74 | 73<74: pop 0 | answer[0] = 1-0 = 1 | [1] |
| 2 | 75 | 74<75: pop 1 | answer[1] = 2-1 = 1 | [2] |
| 3 | 71 | 75<71 no | | [2, 3] |
| 4 | 69 | 71<69 no | | [2, 3, 4] |
| 5 | 72 | 69<72: pop 4; 71<72: pop 3; 75<72 no | answer[4] = 5-4 = 1; answer[3] = 5-3 = 2 | [2, 5] |
| 6 | 76 | 72<76: pop 5; 75<76: pop 2 | answer[5] = 6-5 = 1; answer[2] = 6-2 = 4 | [6] |
| 7 | 73 | 76<73 no | | [6, 7] |

Final answer `[1, 1, 4, 2, 1, 1, 0, 0]` (matches the article); days 6 and 7 are left on the stack, so stay 0.
Max stack depth 3 (after day 4).

Trap, `[70, 70]` (correct `[0, 0]`):
- Correct (`<`): i=0 push [0]; i=1 70<70 false, push [0, 1]. Answer `[0, 0]`.
- Wrong (`<=`): i=1 70<=70 true: pop 0, answer[0] = 1. Answer `[1, 0]`, wrong: day 0 never sees a strictly warmer day.
