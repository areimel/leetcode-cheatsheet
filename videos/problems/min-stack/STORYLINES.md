# Min Stack: storylines

Picked: **A**. Min Stack is a design problem, so there is no brute-force loop to draw: the hook
names the O(n) scan for the minimum instead. The worked example is the article's own operations:
push -2, push 0, push -3, getMin -> -3, pop, top -> 0, getMin -> -2. Seal 低 means "low": every
pair stores the lowest value so far.

- **A. Pairs on the stack** (picked). Hook: a stack that must know its minimum; scanning is O(n). I: an item's minimum depends only on what is below it, so store `(value, minSoFar)`. II: the article's operations walk through, ending on getMin -> -2 after the pop. III: a single `min` variable shown failing on pop (it still says -3), fixed by reading the pair below. Recap: three rows plus time and space.
- **B. Two stacks.** Keep a second stack of minimums. Rejected: the article's answer is the pair, and its own watch-out about `<=` versus `<` would need extra screen time.
- **C. Duplicates trap.** Push 1, 1, pop once, still 1. Rejected: the pair already handles it for free, so the single-variable failure on pop is the clearer failure.

## Hand trace

Code (`solution.py`): `push`: `low = min(val, stack[-1][1]) if stack else val`; append `(val, low)`.
`pop` removes the top pair. `top` = top pair's value. `get_min` = top pair's minimum.

| Step | Operation | Stack, bottom to top | Result |
|---|---|---|---|
| 1 | push(-2) | empty, so low = -2: (-2,-2) | |
| 2 | push(0) | low = min(0,-2) = -2: (-2,-2) (0,-2) | |
| 3 | push(-3) | low = min(-3,-2) = -3: (-2,-2) (0,-2) (-3,-3) | |
| 4 | getMin() | top pair (-3,-3) | **-3** |
| 5 | pop() | (-2,-2) (0,-2) | |
| 6 | top() | top pair (0,-2) | **0** |
| 7 | getMin() | top pair (0,-2) | **-2** |

Stack never exceeds 3 pairs (tray capacity 3).

Scene III failure, single variable `mn`: push(-2) mn=-2; push(0) mn=-2; push(-3) mn=-3;
pop() removes -3, `mn` stays -3. Real minimum is -2 (stack is -2, 0). Wrong. With pairs the
new top is (0,-2), so getMin reads -2. Correct.
