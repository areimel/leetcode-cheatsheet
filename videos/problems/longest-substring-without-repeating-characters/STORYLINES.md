# Longest Substring Without Repeating Characters: storylines

Picked: **A**. Uses the article's own example `s = "abcabcbb"` (8 cells, fits). Seal 唯 means
"only / unique": no character appears twice in the window. The trap uses `"abba"`, from the article.

- **A. Window that jumps** (picked). Hook: all substrings is n squared, a window does one pass. I: window with no repeats; a last-index map lets left jump. II: walk `abcabcbb`, left jumps 1, 2, 3, 5, 7, best 3. III: `abba` shows the `>= left` check; without it left goes backward and the answer is 3 not 2. Recap: three rows plus O(n) time, O(k) space.
- **B. Shrink one step at a time.** The overview video already shows this template; the article's solution uses jumps, so it would not match the code.
- **C. Brute-force race.** Show every substring being checked against the window. Rejected: spends the time on the slow way, the article gives it one sentence.

Scenes: hook, window (I The Jumping Left), walk (II One Pass), inside (III Inside the Window), recap.

## Hand trace

`last_seen = {}`, left 0, best 0. Rule: if `last_seen.get(ch,-1) >= left`: `left = last_seen[ch]+1`.

| right | ch | last_seen[ch] before | >= left? | left | length | best |
|---|---|---|---|---|---|---|
| 0 | a | none | no | 0 | 1 | 1 |
| 1 | b | none | no | 0 | 2 | 2 |
| 2 | c | none | no | 0 | 3 | 3 |
| 3 | a | 0 | 0>=0 yes | 1 | 3 | 3 |
| 4 | b | 1 | 1>=1 yes | 2 | 3 | 3 |
| 5 | c | 2 | 2>=2 yes | 3 | 3 | 3 |
| 6 | b | 4 | 4>=3 yes | 5 | 2 | 3 |
| 7 | b | 6 | 6>=5 yes | 7 | 1 | 3 |

Answer 3. Left values after each repeat: 1, 2, 3, 5, 7 (narration says "two, three, five, seven" after the first jump to one).

Trap `"abba"`: r0 a left 0 best 1; r1 b left 0 best 2; r2 b: last 1>=0, left 2, len 1, best 2;
r3 a: last 0>=2 no, left stays 2, len 2, best 2. Answer 2. Without the check: left = 1, len 3, best 3 (wrong).
