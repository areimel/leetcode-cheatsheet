# Lowest Common Ancestor of a Binary Tree: spec

```text
GOAL:    The viewer can say what each call returns (target, children's find, null) and why two reports mean a split.
OUTPUT:  HyperFrames 1080 x 1920, 30 fps, 53.96 s (narration is the clock, cues.json)
LOOK:    the kit, as the trees overview. Round paper nodes; p coral, q teal, answer red; report badges are small round paper chips (dashed = null).
OBJECTS: TREE = LC.tree [3,5,1,6,2,0,8,null,null,7,4], x 540, y 450, width 800, levelGap 175, size 100 (lib.js LC.lca.tree). Same place in every scene.
         badges, red edges, verdict stamp: lib.js. Token ring = LC.token size 100.
```

## SHOTS
```text
hook (paper): frame 0 = tree, "p = 7, q = 1", 7 coral + badge p, 1 teal + badge q.
  L0 holds. L1 plaque "left < root < right" pops, struck. L2 plaque out, ring on 3, "?" badge.
report (dawn): L0 7 inks, badge 7, red edge 2-7, badge 7 on 2. L1 badge 7 on 5, 1 inks + badge 1, red edges 3-5, 3-1, 3 inks red, stamp "split".
walk (dusk): L0 7/1 inked with p/q, ring on 3. L1 ring 5, 6 (null badge), 2, 7 (badge 7).
  L2 ring 4 (null), 2 (badge 7), 5 (badge 7), 1 (badge 1). L3 ring 3, red edges, badges 7 and 1 on 3, 3 red, stamp "answer: 3".
stop (night): L0 5 and 4 inked, p/q. L1 ring 3 -> 5, badge 5. L2 plaque "search below 5" struck, red edge 3-5, badge 5 on 3, 5 red, stamp "answer: 5".
recap (paper): rows with mini trees; L3 rows out, title, small tree, time/space plaque, seal.
QA: 0.3 s tree + p/q; end hook; end report (split); 25 s null + 7; 32.6 s answer 3; 42 s answer 5; 53.7 s final.
```
