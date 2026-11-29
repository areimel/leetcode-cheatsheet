# Reverse Linked List: spec

```text
GOAL:    The viewer can say: flip each arrow, save next first, return prev.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    50.8 s; narration is the clock (cues.json)
LOOK:    the kit; hook paper, I dawn, II dusk, III night, recap paper; prev indigo, head red, next ochre
OBJECTS: list 1..5 (LC.list), array row (LC.cells), code plaques (lc-code), return-prev stamp
MOTION:  LC.swing turns an arrow about its own node; LC.hop moves tags
SHOTS:   hook   frame 0 list 1-5 + head tag; line 1 array 1-5 pops, reverses via setCell, "extra O(n) space" chip, struck; line 2 arrow 1 swings, node 1 inks
         flip   I: all 5 arrows swing in turn (nodes ink, nullL pops, nullR leaves); line 2 prev tag on nullL + `prev = None`
         walk   II: head/prev/next tags + code; step 1 (save, swing, hop) in line 1; step 2 line 2; steps 3-5 line 3; return prev stamp
         trap   III: head.next = prev; arrow 1 swings, nodes 2-5 struck and gone; then fix plaque, `return head` struck -> `return prev`
         recap  three rows, then title, O(n) time, O(1) space, seal pressed
QA:      0.3 list + head tag · 4.5 array · 18.5 reversed list + prev · 30.8 5<-...<-1 + stamp · 35.5 struck nodes · 50.3 recap
```
