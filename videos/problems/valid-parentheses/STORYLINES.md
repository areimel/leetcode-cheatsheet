# Valid Parentheses: storylines

Picked: **A**. The article's own invalid example `"([)]"` fits (4 cells) and teaches the key
insight directly: the counts are right, the order is wrong. Seal 対 means "pair, match": every
closer must meet its own opener.

- **A. Right counts, wrong order** (picked). Hook: `([)]` has two of each bracket yet is invalid. I: a closer must match the most recent open bracket, which is a stack's top. II: push `(` `[`, `)` arrives, pop `[`, mismatch, false. III: `((` never fails in the loop, so return "stack is empty", not true. Recap: three rows plus time and space.
- **B. Walk the valid string.** Walk `()[]{}` (6 cells) to `true`. Rejected: every step is a trivial push then pop, and the order insight never shows.
- **C. Bracket matching as a cost story.** Open with an O(n) versus rescanning framing. Rejected: the article gives no brute force, so it would be invented.

## Hand trace

`is_valid("([)]")` with `pairs = {")":"(", "]":"[", "}":"{"}`:

| Step | ch | Action | stack after |
|---|---|---|---|
| 0 | | start | [] |
| 1 | `(` | not in pairs, push | ["("] |
| 2 | `[` | not in pairs, push | ["(", "["] |
| 3 | `)` | in pairs; stack non-empty; pop gives `[`; `pairs[")"]` is `(`; `[` != `(` so return False | ["("] |

Answer: `False`. Characters 4 (`]`) is never read.

Watch-out: `is_valid("((")`: push `(`, push `(`, loop ends with stack ["(", "("]; `return not stack` is `False`. A bare `return True` would be wrong.
