# Sliding Window: storylines

Picked: **A**. All three use the kit's woodblock look and the Longest Substring Without Repeating
Characters input from its article, `s = "abcabcbb"` (answer 3). Seal 窓 means "window".

- **A. Grow, shrink, record** (built). Hook: the slow way restarts at every letter and re-checks letters it already knew were unique. Three chapter cards follow the template's three numbered parts (grow the right edge, shrink the left until the rule holds, record the length), with one window sliding over `"abcabcbb"` from `abc` to the end, best 3. Recap: each letter enters once and leaves at most once.
- **B. Longest versus shortest.** The same frame run twice: longest-valid (record after shrinking) on `"abcabcbb"`, then shortest-valid (Minimum Window Substring, record while still valid). Teaches the article's key distinction, but two walks will not fit in 45 s.
- **C. Five keywords.** Opens on the problem-statement keywords ("substring", "at most k", "without repeating", ...) stamped on a page, each lighting up the window. Good for spotting the pattern, but it is a word list, not a worked example.
