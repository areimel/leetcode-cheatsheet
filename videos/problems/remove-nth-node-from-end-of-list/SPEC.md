# Remove Nth Node From End of List: spec

```text
GOAL:    The viewer can open a gap of n between fast and slow, walk both to the end, and relink after slow.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    52.3 s; narration is the clock (cues.json)
LOOK:    the kit; fast = red tag above, slow = teal tag below; target coral, kept teal, final stamp red
SHOTS:   hook   0.0- 9.4  list 1..5 + chip n = 2 at frame 0; node 4 coral; count then walk tags; gap bracket under 3..5
         gap    9.4-17.6  dummy drops in; fast/slow land on it; fast hops 2; bracket "gap = n = 2"
         walk  17.6-30.7  3 synchronized hops, bracket slides; slow on 3 (teal), 4 coral; arc 3 -> 5, 4 struck and falls; return stamp [1, 2, 3, 5]
         trap  30.7-41.2  [1,2] n = 2; slow struck on the empty slot; dummy drops in, node 1 falls, `return dummy.next`
         recap 41.2-52.3  three rows with mini pictures; chips O(n) time / O(1) space; list 1,2,3,5; seal
QA:      0.1 whole input + n = 2 · 8.6 bracket · 16 gap open · 24.3 slow on 3 · 29.9 stamp · 36.4 struck slow · 40.4 dummy.next · 51.8 recap
```
