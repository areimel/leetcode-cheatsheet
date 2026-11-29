# Stack: storylines

Picked: **A**. All three use the kit's woodblock look. Seal 積 ("pile up", what a stack does).
Worked example: temperatures `[75, 71, 69, 72, 76]` → waits `[4, 2, 1, 1, 0]`. This is days 2-6 of
the Daily Temperatures article example (`[73, 74, 75, 71, 69, 72, 76, 73]` → `[1, 1, 4, 2, 1, 1, 0, 0]`);
the five answers are the article's own, re-indexed 0-4.

- **A. The waiting room** (picked). Hook: brute force rescans to the right from every day. Three cards are the three steps of the monotonic stack template: days wait on the stack, a warmer day pops the ones it beats and writes `i − j`, and every index goes in once and out at most once. One five-day input runs start to finish.
- **B. Two kinds of nesting.** Open on `([)]` (right counts, wrong order), solve it with push/pop, then show Daily Temperatures as "brackets that close on a warmer day". Covers both halves of the article but needs two worked examples, which breaks the series rule.
- **C. The undo pile.** A stack of paper slips, the newest always on top; each chapter is one signal from "When to reach for it" (nesting, most recent item, next greater). A good metaphor, but three signals with three inputs reads as a list, not a worked example.
