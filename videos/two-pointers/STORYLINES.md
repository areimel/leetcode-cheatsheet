# Two Pointers: storylines

Picked: **A**. All three use the kit's woodblock look and the Container With Most Water input
from its article, `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]` (answer 49). Seal 両 means "both", as
in both ends and both hands.

- **A. Squeeze the container** (built). Hook: nine walls, which two hold the most water, and brute force trying pair after pair. Three chapter cards follow the template's three parts (start at both ends, the move rule, repeat until they meet), with one squeeze over the nine heights from area 8 to the best, 49. Recap: each step discards what can't win.
- **B. Three signals.** One chapter per "When to reach for it" signal (sorted input, a pair or triplet, a palindrome), each on its own small input. Wider coverage, but no single example travels through, and the move rule (the real skill) gets one line.
- **C. Pair, then triplet.** Two Sum II on a sorted row, then 3Sum built on top of it (sort, fix one, squeeze the rest). Shows how the pattern scales, but the article gives no concrete Two Sum II input and 3Sum's duplicate skipping is too much for 45 s.
