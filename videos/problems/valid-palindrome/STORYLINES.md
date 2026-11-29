# Valid Palindrome: storylines

Picked: **A**. Seal 鏡 means "mirror": the two ends reflect each other. The article's own example
(21 characters) does not fit on screen, so the film uses a 5-cell string `"A b,a"` (cleaned: `aba`,
answer true) that exercises case-folding and skipping on both sides. The trap is the article's `"0P"`.

- **A. Two pointers vs a clean copy** (picked). Hook: brute force builds a cleaned reversed copy, O(n) extra space. I: mirrored positions match. II: walk `"A b,a"`, skipping a space and a comma, pointers meet, true. III: `"0P"`, treating digits as non-characters wrongly gives true; compare 0 with p, false. Recap: three rows plus time and space.
- **B. Mirror in the middle.** Fold the string at its centre like a mirror and match pairs. Pretty, but the article never says "fold", and it blurs the skipping rule.
- **C. Skip-first trap leads.** Open on `".,"` and `"ab_a"` failing. Rejected: it spends the hook on a bug instead of the idea; the digit trap fits III better.

## Hand trace

`s = "A b,a"`, indices 0 'A', 1 ' ', 2 'b', 3 ',', 4 'a'. Code: `left, right = 0, 4`.

1. l=0 'A', r=4 'a': both alnum, 'a' == 'a' (lowercased), so l=1, r=3.
2. l=1 ' ': not alnum, l=2.
3. l=2 'b' alnum; r=3 ',': not alnum, r=2.
4. l=2, r=2: `left < right` false, exit. Return True.

Trap `s = "0P"`: l=0 '0', r=1 'P': both alnum, '0' != 'p', return False. (A letters-only check would skip '0', leaving l=1, r=1, and wrongly return True.)

Word count about 98, 16 lines.
