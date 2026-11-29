# Top K Frequent Elements: spec

```text
GOAL:    The viewer can say how to get the top k in O(n): count, put each number in bucket[count],
         walk buckets from n down until k numbers, and make n + 1 buckets.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    55.1 s (cues.json); narration is the clock (cues.json). Poster = the "[1, 2]" stamp of
         walk line 3 (poster 31.5 s).
LOOK:    the kit, as videos/arrays-hashing (paper, ink lines, vermilion rationed to the seal, strikes,
         stamps, the answer stamp). Colour roles: indigo = tag f (current bucket), ochre = counted /
         being looked at, teal = recorded / kept, red = wrong or answer stamp. Seal 頻.
         Row y values below follow arrays-hashing (nums y 540 etc.). If y is a cell's top vs centre
         makes rows collide, keep >= 200 px between rows and index numbers inside 420-1180.
OBJECTS: nums    = LC.cells values [1, 1, 1, 2, 2, 3], size 110, index on, label "nums · k = 2"
         count   = LC.map, title "count", rows 3, keyWidth 150, valWidth 150 (num | count);
                   final rows 1|3, 2|2, 3|1
         buckets = LC.cells values ['','','','','','',''] (7 cells, indices 0-6), size 110, index on,
                   label "buckets"; filled later with setCell: cell 1 "3", cell 2 "2", cell 3 "1"
         answer  = LC.cells values ['',''] (k = 2), size 110, index off, label "answer"
         f       = LC.tag on buckets, text "f", indigo, dir up
         plaques (lc-code), stamps, chips as in arrays-hashing
MOTION:  kit defaults (paper pop, stamps, tag hop 0.42 s arc, map put blur-in, hit ochre flash).
         Scene change = LC.screen: count from 'left', walk from 'down', extra from 'right', recap 'up'.
         Grounds: hook paper, count dawn, walk dusk, extra night, recap paper.
SHOTS:   (one entry per narration line)
  hook (paper; frame 0 already shows nums [1, 1, 1, 2, 2, 3] at y 560, size 110 (6 cells =
        660 wide, centred), with its label and index numbers, and the seal 頻 top-right)
    L1 "Find the two most frequent numbers."
       plaque `k = 2` (em on `2`) pops at (70, 720). Nothing else moves. End: nums, plaque.
    L2 "Counting them with a map is easy."
       map `count` (3 rows) pops at (560, 830) title "count"; then three puts spread over the line:
       put(1, 3) with nums cells 0-2 inking ochre, put(2, 2) with cells 3-4 ochre, put(3, 1) with
       cell 5 ochre. End: map 1|3, 2|2, 3|1; all six cells ochre.
    L3 "Sorting those counts costs n log n."
       red stamp "O(n log n)" pressed at (110, 960) left of the map. End: plus stamp.
    L4 "Two ideas get it down to O of n."
       stamp leaves (0.16 s out); chips I and II (#d9776a, #6fb0a2) stamped in the left column at
       y 960, 0.28 s apart. End: nums, map, two chips.
  count (dawn; scene id `count`, was `index`; start: nums y 480, map count at (70, 640) filled 1|3, 2|2, 3|1, all in place, no
        motion; cells ochre. Bucket row not yet built on screen)
    L1 "A count never exceeds n, the array length."
       plaque `count ≤ n = 6` (em on `n = 6`) pops at (560, 700). Then the empty buckets row (7
       cells, indices 0-6, label "buckets") drops in at y 960, cell by cell 0.08 s stagger, with
       cell 6 (the last, index n) edging out last. End: plaque + empty buckets.
    L2 "So bucket f holds every number seen f times."
       three moves in sequence across the line, each: map row hit (ochre) + setCell on buckets
       and the cell inked teal: row 1|3 -> buckets[3] "1" (first), row 2|2 -> buckets[2] "2",
       row 3|1 -> buckets[1] "3". Hold. End: buckets by index 0 "", 1 "3", 2 "2", 3 "1", 4-6 empty; cells 1-3 teal.
  walk (dusk; start: buckets row at y 680 with the filled state above (cells 1-3 teal), label
        "buckets"; empty answer row (2 cells) at y 960 labelled "answer · k = 2"; no tag yet)
    L1 "Walk the buckets from n down, skipping empties."
       tag f (indigo, up) pops on cell 6, hops to 5, then 4 evenly over the line; the cells it
       leaves (6, 5) get no ink. End: f on 4. (Buckets 6, 5, 4 are empty.)
    L2 "Bucket three holds one. Take it."
       f hops to cell 3; cell 3 inks ochre; setCell answer[0] = "1" and ink teal; plaque
       `have 1 of k = 2` (em on `1`) pops at (70, 1120). End: f on 3, answer [1, _].
    L3 "Bucket two holds two. That is k, so stop."
       f hops to cell 2; cell 2 ochre; setCell answer[1] = "2", ink teal; plaque swaps to
       `have 2 of k = 2`; at the line's end (during `after`) red stamp "[1, 2]" pressed at (110, 1120)
       beside it. Bucket 1 and 0 stay untouched. End: f on 2, answer [1, 2], stamp.
  extra (night; start empty stage. Tiny input, set apart from the main example)
    L1 "Make n plus one buckets, not n."
       nums row [4, 4] (2 cells, size 110, index on, label "nums") pops at y 560, then a row of 2
       cells (indices 0-1, label "n = 2 buckets") pops at y 860. End: nums, 2 buckets.
    L2 "Two fours need bucket two. Only zero and one exist."
       red plaque `buckets[2]` pops on the empty spot just right of bucket cell 1 (a dashed outline
       or none), then LC.strike through it, and cell 1's right border flashes red. Do not build
       more cells. End: struck plaque.
    L3 "Add one more, index n, and it fits."
       plaque leaves; the buckets row is really built with 3 cells where cell 2 starts hidden
       (label swaps "n = 2 buckets" -> "n + 1 = 3 buckets" via LC.swap); cell 2 pops, setCell "4",
       inks teal. End: buckets _, _, 4 with cell 2 teal.
  recap (paper; start: empty stage, seal 頻 waiting unpressed)
    L1 "Count as index."     row r0 at y 590: chip I + "Count as index" + mini plaque `buckets[count]`
    L2 "Walk n down."        row r1 at y 770: chip II + "Walk n down" + mini plaque `n → 1`
    L3 "Make n + 1 buckets." row r2 at y 950: chip III + "Make n + 1 buckets" + mini plaque `buckets[n]`
    L4 "O of n time, O of n space."
       title "O(n) time<br/>O(n) space" blurs in at top (108, 300); nums row [1, 1, 1, 2, 2, 3]
       pops at y 1130 (cells 0-4 teal, the answer values); seal 頻 stamped at the line's end.
BANNED:  glow, gradients, floating UI; the map or buckets filled before named; a heap picture;
         any value other than the checked example; `buckets[0]` ever used
QA:      0.3 nums + label (thumbnail) · end of hook L2: map 1|3, 2|2, 3|1, cells ochre · end of
         count L2: buckets 0 "", 1 "3", 2 "2", 3 "1" · end of walk L1: f on 4, nothing taken ·
         end of walk L3: answer [1, 2], stamp, f on 2 · end of extra L2: `buckets[2]` struck ·
         last frame: title + seal + nums row
```

## Worked example (checked by hand against solution.py)

`nums = [1, 1, 1, 2, 2, 3]`, `k = 2`, `n = len(nums) = 6`, `buckets` has 7 slots (0-6).

Count: `{1: 3, 2: 2, 3: 1}` (Counter).
Fill: `buckets[3] = [1]`, `buckets[2] = [2]`, `buckets[1] = [3]`; 0, 4, 5, 6 empty.

| freq (6 down) | bucket | take | result | len == k? |
|---|---|---|---|---|
| 6 | empty | - | [] | no |
| 5 | empty | - | [] | no |
| 4 | empty | - | [] | no |
| 3 | [1] | 1 | [1] | no (1 != 2) |
| 2 | [2] | 2 | [1, 2] | yes, return |
| 1 | never visited | | | |

Answer `[1, 2]` matches the article.

Watch-out input: `nums = [4, 4]`, n = 2. Count `{4: 2}`. With n buckets (indices 0-1)
`buckets[2]` raises IndexError; `len(nums) + 1 = 3` slots (0-2) fits: `buckets[2] = [4]`.
(The code already uses `len(nums) + 1`; the video shows why.)

Doubts for the builder: the empty-string cells (`''`) in LC.cells with setCell fill; if setCell
cannot start from an empty cell, pass a non-breaking space.

## As built (polish pass)
Hook nums size 160 at y 500, map at (550, 810) widths 240; buckets size 134; chapter lead 0.7 / tail 0.5,
`after` pauses cut to 0.1-0.5 s. Recap adds a `top 2 → [1, 2]` plaque under the nums row (pops 1.5 s into line 4).
Chapter III uses two rows (2 and 3 cells) with a dashed red slot; hook chips are I and II only.
