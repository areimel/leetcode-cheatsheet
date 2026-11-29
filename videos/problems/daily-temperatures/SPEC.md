# Daily Temperatures: spec

```text
GOAL:    The viewer can run the monotonic stack on the article's 8-day example and say why it is one pass.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps; 53.5 s, 91 spoken words, 15 lines (cues.json is the clock)
LOOK:    the kit, as videos/stack/. Waiting days ochre, answered waits teal, wrong coral, answer stamp red.
         Stack holds INDICES; each index's temperature is a mono label right of its slot.
OBJECTS: temps = LC.cells [73,74,75,71,69,72,76,73] y 450 size 92, index numbers, label "temp"
         wait  = LC.cells ["?" x 8] y 650 size 92, no index, label "wait"
         tray  = LC.stack y 840 size 100 capacity 3, label "waiting"; today = LC.tag red on temps
         shared setup: lib.js LC.dailyTemps (setup, carry, tlabel, sub)
GROUNDS: hook paper, waiting dawn, walk dusk, trap night, recap paper
```

## SHOTS
- hook: wait row lands; ring scans day 2 -> 76 and day 3 -> 72; arcs from days 3 and 4 to day 5; chips I II III drop in the tray.
- waiting (state after day 4: days 0, 1 dimmed, waits 1 1): push 2, 3, 4 with ochre inks; labels 75 71 69; arrow up the stack.
- walk: today to 72 and two plaques (72 > 69, 72 > 71); pop 4 and 3 writing 1 (5-4) and 2 (5-3); 72 < 75 struck, push 5; today to 76, pop 5 (1) and 2 (4); push 6; today to 73, push 7; waits 6, 7 set 0; stamp [1,1,4,2,1,1,0,0].
- trap ([70, 70]): wrong rule `70 <= 70` pops day 0, wait 1 in coral with strike; then `top < today`, strike clears, day 0 and 1 both stay, waits 0 0.
- recap: three rows with mini pictures, last line O(n) time, O(n) space, seal.

QA times: 3.2 wait row; 5.6 ring; 9.9 arcs + chips; 14.3 push; 17.8 arrow; 22.8 plaques; 26.4 pops; 29.5 push 5; 33.2 day 6; 35.0 stamp (poster); 38.3 wrong pop; 41.8 fixed; 48 recap.
