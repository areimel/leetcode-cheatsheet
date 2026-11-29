# Two Sum: spec

```text
GOAL:    The viewer can say why Two Sum drops from O(n^2) to O(n): every number has a known partner
         (target - num), so one pass asks a map instead of rescanning, and you ask before you store.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    54.2 s (cues.json: hook 0-11.7, partner 11.7-20.5, walk 20.5-34.0, trap 34.0-44.0, recap
         44.0-52.6 + tail); narration is the clock. Poster = 32 s, the answer stamp in walk L4.
LOOK:    the kit (videos/_kit/css), as arrays-hashing: paper, ink 5 px lines, vermilion rationed to the
         seal, brute-force marks, strikes and the answer stamp. Specific: an array row of cells, a
         "partner" row under it, the small map `seen` (num | index). Seal 補 (complement) top-right.
         Colour roles: indigo = current item i, ochre = looked up / compared, teal = recorded or
         the partner, red = brute force, wrong, answer stamp.
OBJECTS: all shared setup is LC.twoSum.setup in lib.js.
         nums  = LC.cells values [11, 15, 2, 7], size 170, x 346, y 440, index on, label "nums / target 9"
                 (hook: size 190, x 266, y 560; trap: [3, 5, 1], label "nums / target 6")
         wants = LC.cells [-2, -6, 7, 2], size 170, x 346, y 690 (under nums), index off, label "9 − num";
                 partner scene shows only the one cell `7` under nums[2] (x 686)
         seen  = LC.map, title "seen", rows 3 (hook, partner, walk), 1 and 2 (trap), keyWidth 190,
                 valWidth 190 (375 px wide), x 54, y 880 (num | index)
         i     = LC.tag on nums, text "i", indigo, dir up
         arcs  = LC.arc, width 5, head false, from y 550 (hook); trap self-loop from y 432, height 110
         plaques: class ts-q, x 470, y 1000, 556 x 86, font 42; answer stamp class ts-ans at (600, 1110),
         font 64; hook stamp O(n²) at (600, 990), font 84
MOTION:  kit defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hops 0.42 s with a
         40 px arc, map put = blur-in 0.25 s, map hit = ochre flash. LC.screen from: partner 'left',
         walk 'down', trap 'right', recap 'up'.
         Grounds: hook paper, partner dawn, walk dusk, trap night, recap paper.
SHOTS:   ("L2" = line 2 of that scene)
  hook (paper; frame 0 already shows nums [11, 15, 2, 7] with label and index numbers, seal 補)
    L1 "Find two numbers that add up to nine."
       plaque `target = 9` pops above the row centred at y 600; nothing else moves. End: nums + plaque.
    L2 "Brute force tries all six pairs, and the answer comes last."
       six arcs (ochre, head false) draw one after another, ~0.55 s apart, in this order:
       (0,1) (0,2) (0,3) (1,2) (1,3) (2,3), each from cell centre top (y 760-80) to the other.
       Heights: distance 1 -> 60, distance 2 -> 130, distance 3 -> 200.
       A small counter plaque "pairs: 1" ... "6" at (470, 1000) swaps via LC.swap as each arc lands.
       The last arc (2,3) is drawn red and cells 2 and 3 ink red; "6" is the answer pair.
       End: six arcs, counter 6, cells 2-3 red.
    L3 "That costs n squared. A map needs one pass."
       red stamp "O(n²)" pressed at centre y 1000; on "one pass" the arcs and counter leave (0.16 s)
       and an empty map `seen` (3 rows) pops at (54, 880). End: nums, stamp, empty map.
  partner (dawn; start: nums row only at y 560, target label)
    L1 "Each number has one partner: target minus itself."
       plaque `partner = 9 − num` (em on `9 − num`) pops centred at y 940.
    L2 "For 2, that is 7. Ask a map, don't rescan."
       tag i (indigo, up) pops on nums cell 2; wants cell 2 (value 7) drops in under it, inked teal;
       plaque swaps to `9 − 2 = 7`. At the words "Ask a map" (about c.t(1)+1.8 s) the empty map `seen`
       pops at (54, 880) and an ochre arc runs from wants cell 2 to the map's top. End: i on 2,
       wants[2] = 7 teal, plaque, map empty.
  walk (dusk; start: nums, full wants row [-2, -6, 7, 2] already teal, empty map seen 3 rows, no tag)
    L1 "Walk once. Ask the map, then record."
       tag i pops on cell 0; plaques `ask` then `record` are not needed: one plaque `ask → record`
       (em on `ask`) pops at (470, 1000). Wants cells show faint (no ink yet). End: i on 0.
    L2 "11, 15 and 2 find nothing. Record each."
       three beats, evenly across the line:
       cell 0: wants[0] -2 inks ochre, map stays empty ("no"), seen.put(11, 0), cell 0 inks teal;
       i hops 1: wants[1] -6 ochre, seen.put(15, 1), cell 1 teal;
       i hops 2: wants[2] 7 ochre, seen.put(2, 2), cell 2 teal.
       Ochre flashes are brief (0.3 s) and clear before the put. End: i on 2, map 11|0 15|1 2|2.
    L3 "7 needs 2, and the map has it."
       i hops 3; wants[3] (2) inks ochre; plaque swaps to `2 in seen?`; seen.hit('2') (ochre flash on
       row 2); an arc (teal) curves from map row 2 back to nums cell 2. End: i on 3, row 2 flashed.
    L4 "Return indices 2 and 3."
       cells 2 and 3 ink ochre; red stamp `[2, 3]` pressed at (600, 1110). End: stamp.
  trap (night; start: nums [3, 5, 1] target 6 only, empty map seen 2 rows)
    L1 "Try 3, 5, 1 with target 6."
       the row drops in (cells land 0.2 s apart); label "nums · target 6"; plaque `6 − 3 = 3`
       pops at (470, 1000) while tag i pops on cell 0.
    L2 "Store 3 first, and it pairs with itself."
       seen.put(3, 0) happens FIRST (cell 0 inks teal); then seen.hit('3') flashes row 0 and an arc
       loops from cell 0 back to itself (height 110, red); plaque swaps to `[0, 0]`, then LC.strike
       (red) through it; cell 0 flashes red. End: struck `[0, 0]`, map 3|0.
    L3 "Ask first, then store."
       the strike, plaque, red arc and map row clear (0.16 s). Plaque `ask → store` (em on `ask`)
       pops at (470, 1000). Fast fixed run inside the line (put 3|0 at +0.45, hop 1 at +0.65, put 5|1 at +0.9, hop 2 at +1.1, hit +1.4, stamp +1.6): i hops 0 -> 1 -> 2; 3 and 5 each record after asking
       (map 3|0, 5|1), at cell 2 (value 1) wants 5 hits row 1 (ochre); red stamp `[1, 2]` pressed at
       (600, 1110). Hold to scene end.
  recap (paper; start: empty stage, seal 補 waiting unpressed)
    L1 "Name the partner."  row r0 slides in at y 590: chip I + "Name the partner" + mini plaque `9 − num`.
    L2 "Walk once."         row r1 at y 770: chip II + "Walk once" + mini nums row [11, 15, 2, 7] (size 80).
    L3 "Ask, then store."   row r2 at y 950: chip III + "Ask, then store" + mini plaque `ask → store`.
    L4 "O(n) time, O(n) space."
       title "Two Sum" blurs in at top (108, 300); `O(n) time · O(n) space` plaque pops at y 1130;
       seal 補 stamped onto the sun at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; the map filled
         before put() is named; the overview's [3, 2, 4] example and its chapter titles; seal 鍵
QA:      0.3 nums [11, 15, 2, 7] visible with label (thumbnail) · end of hook L2: six arcs, counter 6,
         cells 2-3 red · end of partner L2: i on 2, 7 under it, empty map · end of walk L2: map
         11|0 15|1 2|2, i on 2 · end of walk L4: row 2 flashed, `[2, 3]` stamped · end of trap L2:
         `[0, 0]` struck, map 3|0 · end of trap L3: `[1, 2]` stamped, map 3|0 5|1 · last frame: title
         + time/space plaque + seal
```

## Worked example (checked by hand against solution.py)

Main: `nums = [11, 15, 2, 7]`, `target = 9`, `seen` = num -> index, ask before store.
Brute force: pair sums 11+15=26, 11+2=13, 11+7=18, 15+2=17, 15+7=22, 2+7=9: six pairs, only the last works.

| i | num | wants (9 − num) | in seen? | then | seen after |
|---|---|---|---|---|---|
| 0 | 11 | -2 | no (empty) | record 11 -> 0 | {11: 0} |
| 1 | 15 | -6 | no | record 15 -> 1 | {11: 0, 15: 1} |
| 2 | 2 | 7 | no | record 2 -> 2 | {11: 0, 15: 1, 2: 2} |
| 3 | 7 | 2 | yes, index 2 | return [2, 3] | n/a |

Trap: `nums = [3, 5, 1]`, `target = 6` (the only valid pair is 5 + 1 -> `[1, 2]`; 3+5=8, 3+1=4).
Store first: i=0 stores 3 -> 0, then wants 3, finds itself: `[0, 0]`, wrong.
Ask first: i=0 wants 3, seen empty, record 3 -> 0; i=1 wants 1, not in {3: 0}, record 5 -> 1;
i=2 (value 1) wants 5, seen at 1, return `[1, 2]`.
(The article's own trap input is `[3, 2, 4]`; it is used by the overview, so this film uses `[3, 5, 1]`.)
