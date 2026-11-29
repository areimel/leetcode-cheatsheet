# QA review: Search in Rotated Sorted Array (read-only)

Checks run: `npm run video -- check problems/search-in-rotated-sorted-array` gave `0 errors, 43 warnings`
(the rest are `layout/outside_safe_zone`, expected per KIT.md; the 8 `runtime/console_warning` lines on `index.html` are not yet traced).
`snap --review` run; beat sheet and seam frames viewed (13 beats, incl. 17.3 s, 37.3 s).

## Checklist

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Facts | PASS | Hand trace of solution.py on `[4,5,6,7,0,1,2]`, target 0: mid 3 (7), left sorted, `4<=0<7` false, lo=4; mid 5 (1), `0<=0<1` true, hi=4; mid 4 = 0, return 4. Matches walk.html and narration. Trap `[3,1]`, target 1: `<` gives -1, `<=` gives 1. Matches trap.html and article. Recap matches article complexity. |
| 2 | Script limits | PASS | Longest line 10 words (hook line 2). Total about 101 words (range 85-112). `cues.json` total 53.428 s (≤ 58). Recap lines have `caption: false`. No "Introducing" or banned words. |
| 3 | Captions vs speech | PASS | All 8 `say` overrides speak the same words as `text` (zero, seven, four, one, O of log n, etc.). |
| 4 | Scene contract | PASS | All 5 scenes: `data-composition-id`, `LC.scene(id)` and `__timelines[id]` match. Element ids prefixed. `LC.screen` on half, walk, trap, recap; not on hook. |
| 5 | Banned code | PASS with note | No `Math.random`, `Date.now`, timers, `repeat: -1`, `.from(`, `fetch(`. One `gsap.set` on `left` (see P2-3). |
| 6 | Timing discipline | PASS | All moves use `c.t(i)` / `c.end(i)` plus small offsets. No bare absolute seconds. |
| 7 | Sizes | PASS | Smallest readable text 38 px (`.recap-mini`). Largest scene file 57 lines. |
| 8 | Duplication | FLAG (below threshold) | trap.html rebuilds the target plaque and lo/hi/mid tags that `LC.rot.target` / `LC.rot.tags` provide (see P2-5). No block of 8+ lines repeated. |

## Findings

**P0 (wrong or misleading):** none.

**P1 (rule broken or hurts reading):**

1. **37.3 s, trap scene (beat 11).** The `returns -1` plaque renders as dim grey on the night ground, so the answer that the III lesson hinges on is low contrast. File: `compositions/trap.html` line 10 (`#trap-wrong`, inline style). Fix: give it the cream plaque look (`lc-plaque` on the paper colour, ink text, full opacity) like `target 1`, then re-snap at 37.3 s and check.

**P2 (polish):**

2. **0-6.7 s, hook.** The PROBLEM-BRIEF asks the hook to say why brute force wastes, with its cost. The hook says "It is not sorted, so mid can't pick a side" but names no brute force or cost. The article never names a brute force, so either accept this as a deliberate deviation or add a plain line such as "A scan checks every cell." File: `script.json` hook lines 2-3 and `compositions/hook.html`.
3. **10.2-17.2 s, half scene.** `gsap.set('#half-rule', { left: gap - 4 })` sets `left`. This is not a tween and is instant, but KIT rules name `left` / `top`. Fix: position the rule with `x` (transform) or a fixed CSS left. File: `compositions/half.html` line 25.
4. **10.2-17.2 s, half scene (colour roles).** The "rotation point" rule uses `var(--lc-red)` (`half.html` line 5). Red is reserved for wrong, brute force and the answer, and it is also the `mid` tag colour. Fix: use ink or indigo for the rule. File: `compositions/half.html` line 5.
5. **32-42 s, trap scene (duplication).** The target plaque is hand-built (`trap.html` lines 19-20) and lo/hi/mid are built by hand (lines 21-23) instead of `LC.rot.target(S, 'trap', 1)` and `LC.rot.tags(...)`. The 1-line `span` strike helper is also repeated in `walk.html` line 28 and `trap.html` line 28. Fix: reuse the rot helpers; move `span` into `lib.js` if a third use appears.
6. **17.8 s, walk scene (transition).** A "sorte" fragment of the half scene's `sorted` label shows at the left edge while the walk screen slides in. It is transitional and lasts under 0.5 s. Fix (optional): hide `half-sl` before the screen wipe, or accept.
7. **8 console warnings, index.html `[data-composition-id]`.** Not traced. The render has not been run, so the cause is unknown. Fix: check whether the warnings are the usual kit pattern on other videos before acting.

## What I did not change
Read-only review. No file other than this REVIEW.md was edited. No git or render commands were run.
