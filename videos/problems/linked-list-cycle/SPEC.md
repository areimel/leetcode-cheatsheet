# Linked List Cycle: spec

```text
GOAL:    The viewer can run slow and fast on 3 -> 2 -> 0 -> -4 (back to 2) and say why they meet, and why nodes, not values.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps; 51.74 s, narration is the clock (cues.json)
LOOK:    the kit; seal 輪 (ring, loop); slow teal (tag above), fast red (tag below); ink arc below the row = -4 back to 2
SHOTS:   hook   list + back arc at frame 0; head tag; nodes inked teal as `seen` fills, node 2 red on the repeat; seen struck; "slow + fast: O(1)" plaque
         speeds ring nodes 2, 0, -4 inked ochre; slow+fast pop on 2; slow hops 1, fast hops 2; "gap shrinks by 1 a turn"
         walk   both on 3; turn 1 slow 2 fast 0; turn 2 slow 0 fast 2; turn 3 both -4 (inked red), "true" stamp
         trap   [1,1,1] with slow on 2nd, fast on 3rd; `1 == 1` struck; `slow is fast ?` and "false" stamp
         recap  three rows, then title, loop list, cost plaque, seal
QA:      0.3 list + arc · 30.1 turn 2 · 32.3 both on -4 + true · 39.6 false stamp · 50.9 recap complete
```
