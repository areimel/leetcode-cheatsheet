# Merge Two Sorted Lists: spec

```text
GOAL:    The viewer can merge two sorted lists by relinking: dummy head, attach the smaller front, splice the leftover.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    52.6 s; narration is the clock (cues.json)
LOOK:    the kit; ochre = fronts being compared, teal = attached/kept, indigo = tail, red = struck or answer
SHOTS:   hook     0.0-10.0  list1 [1,2,4] and list2 [1,3,4] on screen at frame 0; line 2 copy row of six new nodes struck out; line 3 original nodes inked teal
         fronts  10.0-17.7  rows pop; fronts inked ochre with "front" tags; dummy drops into result row with tail tag
         walk    17.7-31.2  five splices (a1, b1, a2, b3, b4) with compare then move; a4 spliced on as leftover; return dummy.next + answer stamp
         leftover 31.2-40.3 chain 1,1,2,3,4 ending at null, leftover 4 struck; code plaque, 4 drops into the slot
         recap   40.3-52.6  three rows with minis, title O(n + m) time, O(1) space, merged chain, seal
QA:      0.3 both lists · 5.5 copy row struck · 22.2 mid-walk · 27.2 leftover attached · 36.8 4 struck · 51 poster
```
