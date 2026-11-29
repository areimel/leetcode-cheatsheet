# Min Stack: spec

```text
GOAL:    The viewer can run push/pop/getMin on (value, minSoFar) pairs and say why one min variable fails.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps. 53.2 s (narration is the clock, cues.json)
LOOK:    the kit. Tray (LC.stack, size 150, capacity 3, x 200, y 520) holds pairs "(v,min)" in teal;
         ochre = being read; red = wrong (strike, O(n) stamp); mono plaques (lib.js LC.minStack) right of the tray.
GROUNDS: hook paper, below dawn, walk dusk, trap night, recap paper
SEAL:    低 "low": each pair stores the lowest value so far
```

## SHOTS
- hook: tray holds plain -2, 0, -3 at frame 0. L1 ring scans down the items, stamp O(n). L2 ring and stamp clear; each cell swaps to its pair, teal; stamp O(1).
- below: tray of pairs. L0 middle pair ochre, arc down to the pair below, plaque "what is below". L1 arc and plaque clear; plaque "(value, min so far)" over the tray.
- walk: empty tray. L0 push (-2,-2), (0,-2), (-3,-3), with a calc plaque swapping "first one: min -2" / "min(0, -2) = -2" / "min(-3, -2) = -3". L1 top pair ochre, "getMin() = -3". L2 pop, "top() = 0". L3 "getMin() = -2".
- trap: tray of plain -2, 0, -3. L0 plaque "min = -3". L1 pop; plaque struck; "real min: -2". L2 cells swap to pairs; top pair ochre; "getMin() = -2".
- recap: three rows with mini pictures; stamps O(1) time, O(n) space; seal.

QA: 0.3 s hook frame; 6.5 s ring + O(n); 21.5 s three pairs (poster 21.6); 26.8 s after pop; 36.9 s strike + real min; 40.5 s pairs fixed; 51.4 s recap.
