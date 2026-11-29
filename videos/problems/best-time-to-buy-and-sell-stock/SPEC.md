# Best Time to Buy and Sell Stock: spec

```text
GOAL:    The viewer can say: carry the lowest price seen so far, profit today is price minus lowest,
         keep the best, and the low must come before the high.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    54.3 s (cues.json is the clock). Poster 31 s: walk, best has just become 5.
LOOK:    the kit, as sliding-window (paper, ink lines, red rationed to seal, strikes, stamps). Row of six
         118 px price cells at y 760 with index numbers inside the bottom-right corner (lib.js LC.stock.row).
         Teal = lowest/recorded, ochre = being compared/sell day, indigo = today pointer, red = wrong/answer.
OBJECTS: row = prices [7,1,5,3,6,4] (order scene: [2,4,1]); tags `lowest` (teal, up) `today` (indigo, down);
         plaques lowest N (teal, 108,468), best N (ochre, 660,468), profit `a - b = c` (centred y 1030).
MOTION:  kit defaults. Scene change = LC.screen: lowest 'down', walk 'left', order 'right', recap 'up'.
         Grounds: hook paper, lowest dawn, walk dusk, order night, recap paper.
SHOTS:
  hook   frame 0: six price cells, label, indexes, seal 買.
    L1 tag buy on cell 1 (teal ink), tag sell on cell 4 (ochre ink).
    L2 buy at 0 and sell sweep every later day, buy at 1 sweeps again; red stamp n² on "n squared".
    L3 pairs go; tag lowest on cell 1 (teal); today tag walks cells 1..5 once.
  lowest start: row. L1 sell tag on 4; lavender window on cells 0-3; cell 1 inks teal.
    L2 lowest tag on 1, plaque `lowest = 1`, teal arc from cell 1 to cell 4 (below row); `look back` plaque struck.
  walk   start: row. Day 0: today and lowest tags on 0, cell 0 teal, `lowest 7`, `7 - 7 = 0`, `best 0`.
    L2 today to 1; lowest tag to 1, `lowest 1`, cell 1 teal, `1 - 1 = 0`.
    L3 today 2: `5 - 1 = 4`, best 4; today 3: `3 - 1 = 2`.
    L4 today 4: `6 - 1 = 5`, best 5, cell 4 ochre; today 5: `4 - 1 = 3`; red stamp 5.
  order  L1 plaque `max - min` struck. L2 row [2,4,1], cell 1 ochre, cell 2 teal, `4 - 1 = 3` struck, then cell 0 teal and `4 - 2 = 2`.
    L3 buy tag on 0, sell tag on 1, plaque `low, then high`.
  recap  three rows each with a plaque (lowest 1, 6 - 1 = 5, low then high), then time O(n), space O(1), seal pressed.
QA:      hook end of L2 (n² stamp); lowest end of L1; walk end of L2, L3, L4; order end of L2; recap end.
```
