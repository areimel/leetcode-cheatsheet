# Product of Array Except Self: storylines

Picked: **A**. One input, `nums = [1, 2, 3, 4]` -> `[24, 12, 8, 6]`, taken from the article. Seal 積
means "product" (the result of multiplying; also "to pile up", like a running product).

- **A. Left times right** (planned). Hook: every slot wants the product of the others, brute force is O(n²), division is banned. I: the answer for a slot is its left product times its right product. II: the two passes over `[1, 2, 3, 4]`, ending on `[24, 12, 8, 6]`. III: write the slot before updating the running product, shown failing then fixed. Recap with time and space.
- **B. The zero trap.** Open on the division shortcut exploding on a zero, then show the two passes as the fix that never divides. Memorable, but spends the film on the shortcut and needs a second input with a zero.
- **C. One output array, two jobs.** Focus on the array that first stores left products, then final answers (why space is O(1) extra). Teaches the space trick well, but skips why left times right works.
