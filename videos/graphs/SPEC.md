# Graphs: spec

```text
GOAL:    The viewer can name the three graph ideas (spot the graph, mark when you add, levels are
         minutes) and why BFS gives the shortest number of steps.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~50 s estimated (104 words, 14 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper #eadfc4 with fibre, ink #26221f 5 px lines,
         vermilion #b3362b rationed to the seal, cursor, strikes and the loop stamp.
         Orange states by ink: fresh (1) = ochre cell, rotten (2) = teal cell, empty (0) = cream.
OBJECTS: GRID = LC.grid rows 3, cols 3, size 160, y 470 (centred), values
           [[2, 1, 1],
            [1, 1, 0],
            [0, 1, 1]]  rendered with their digits; inks as above. Cell (r, c), row 0 on top.
         Same grid, same place, in every scene. Bottom ~ y 950.
         OVERLAY (hook only) = LC.graph, undirected, size 40 (plain dots, no labels), nodes at
           GRID.pos(r, c) for the 7 non-empty cells, edges: (0,0)-(0,1) (0,1)-(0,2) (0,0)-(1,0)
           (0,1)-(1,1) (1,0)-(1,1) (1,1)-(2,1) (2,1)-(2,2).
         QUEUE = LC.cells 2 slots, label "queue", y 1050, size 120, index false; slot text "r,c".
         links = LC.link between cells; minute labels in chapter III = cell text via LC.setGrid.
MOTION:  enter back.out(1.7) 0.42 s or power4.out 0.24 s (stamp); cursor 0.4 s; links LC.draw;
         rotting = LC.ink to teal + LC.setGrid "2" together, 0.3 s. Ground / screen-from per scene:
         hook paper · neighbours night, from left · mark dusk, from right · minutes dawn, from up ·
         recap paper, from left
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a legend box for the colours, rot spreading
         before chapter II
```

## SHOTS (one entry per narration line)

```text
hook (paper)
  start   GRID with digits and inks (thumbnail): (0,0) teal, (1,2)/(2,0) cream, the rest ochre.
  L0 "This grid of oranges is secretly a graph."
          OVERLAY dots pop on the 7 orange cells, then its 7 edges draw one after another.
  L1 "Walk it without marking, and you circle forever."
          Red token ring (size 40) lands on (0,0) and loops (0,0) -> (0,1) -> (1,1) -> (1,0) ->
          (0,0) twice, faster the second time; stamp "∞" lands at (840, 1060). End: token on (0,0).
  L2 "Three ideas make the walk safe and short."
          Token and overlay exit; chips I, II, III stamped at y 1080 (the "∞" exits first).

neighbours (night) — card I "Spot the Graph"
  start   GRID as in the hook start. No overlay.
  L0 "One: a cell's neighbours are the four around it."
          Cursor (red) pops on (1,1); four links draw from (1,1) to (0,1), (2,1), (1,0), (1,2) in
          turn (the one to empty (1,2) is drawn too: neighbours are positions, not oranges).
  L1 "Rot moves only along those links, once a minute."
          The four links exit; cursor moves to (0,0); links (0,0)->(1,0) and (0,0)->(0,1) draw
          teal. End: rotten corner pointing at its two fresh neighbours. Nothing rots yet.

mark (dusk) — card II "Mark When You Add"
  start   GRID as in the hook start. No queue yet.
  L0 "Two: mark a cell the moment it joins the queue."
          QUEUE pops with "0,0" in slot 0. "0,0" leaves; (1,0) rots as "1,0" drops into slot 0, then
          (0,1) rots as "0,1" drops into slot 1 (solution order: down before right).
          End: queue [1,0 | 0,1]; (0,0), (1,0), (0,1) teal.
  L1 "Two rotten oranges touch the centre. It joins once."
          "1,0" leaves (queue shifts to [0,1 | ]); link (1,0)->(1,1) draws, (1,1) rots, "1,1" enters
          slot 1. Then "0,1" leaves; link (0,1)->(1,1) draws and is struck red (already marked, not
          queued again); link (0,1)->(0,2) draws, (0,2) rots, "0,2" enters.
          End: queue [1,1 | 0,2]; five teal cells; one struck link.
          Check: grid[1][1] is set to 2 when (1,0) queues it, so (0,1) skips it.

minutes (dawn) — card III "Levels Are Minutes"
  start   GRID after mark: (0,0) (1,0) (0,1) (1,1) (0,2) teal, (2,1) (2,2) ochre, digits cleared
          (colour alone shows state). Label "minute" above the grid. No queue.
  L0 "Three: each pass over the queue is one minute."
          Minute numbers write into the rotten cells by pass: "0" in (0,0); "1" in (1,0) and (0,1);
          "2" in (1,1) and (0,2).
  L1 "The first arrival at a cell is the shortest way."
          (2,1) rots with "3", then (2,2) rots with "4"; red links trace the BFS arrival path
          (0,0) -> (1,0) -> (1,1) -> (2,1) -> (2,2).
  L2 "The last orange rots at minute four."
          Cursor lands on (2,2); stamp "4" at (840, 1060). End: every orange teal with its minute.
          Check: minutes 0,1,1,2,2,3,4; fresh count 6 -> 0; answer 4 (article).

recap (paper)
  start   empty paper.
  L0 "Spot the graph."     Row 1 at y 520: words + mini 2x2 grid with dots and links on it.
  L1 "Mark when you add."  Row 2 at y 720: words + one queue cell "1,1" with a teal tick.
  L2 "Levels are minutes." Row 3 at y 920: words + cells 0 1 2 3 4 inked lighter to darker teal.
  L3 "Mark once, then spread one ring at a time."
          Rows fold away; title "Graphs", the GRID small (size 110) with minutes 0-4, 網 seal pressed.
```

```text
QA:      start of hook: grid with digits and inks (thumbnail) · end of hook L1: token mid-loop
         or on (0,0), "∞" · end of neighbours L0: cursor on (1,1), four links · end of mark L1:
         queue [1,1 | 0,2], struck link (0,1)->(1,1) · end of minutes L2: minutes 0-4, cursor on
         (2,2), stamp "4" · last frame: title + grid + seal
```
