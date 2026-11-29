# Intervals: spec

Source: `src/content/docs/patterns/intervals/index.md` (sort by start, then sweep; after
sorting the overlap check is `next.start <= current.end`; merge = extend the running end with
`max`; count concurrent = starts +1, ends -1, running total) and `merge-intervals.mdx`
(`[[1,3],[2,6],[8,10],[15,18]]` → `[[1,6],[8,10],[15,18]]`, input in any order). The count
"how many at once" is the overview's sweep line; Meeting Rooms II says that count is the rooms.

Worked values. Input order shown: `[8,10] [1,3] [15,18] [2,6]`.
Sorted by start: `[1,3] [2,6] [8,10] [15,18]`.
Merge: running `[1,3]`; `[2,6]` 2 ≤ 3 → end max(3, 6) = 6 → `[1,6]`; `[8,10]` 8 > 6 → new;
`[15,18]` 15 > 10 → new. Result `[1,6] [8,10] [15,18]`.
Sweep events (no ties): 1 +1 → 1, 2 +1 → 2, 3 −1 → 1, 6 −1 → 0, 8 +1 → 1, 10 −1 → 0,
15 +1 → 1, 18 −1 → 0. Peak 2, between t = 2 and t = 3 (`[1,3]` and `[2,6]` both running).

```text
GOAL:    The viewer knows to sort intervals by start, then sweep once to merge or to count overlaps.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~53 s (estimate; narration is the clock, cues.json), no beat grid. 16 lines, 105 words
LOOK:    the kit (videos/_kit/css), as linked-list. Specific: the kit's interval timeline, 0-18,
         x(t) = 90 + 50 t (18 -> 990), axis at y 1080 with tick numbers 0 5 10 15 under it; bars are
         cream paper with ink border, 64 px tall, label "start–end" inside in IBM Plex Mono 30 px.
         Starts / merged bars teal, overlap and ends coral, the peak ochre. Vermilion only for the
         seal, the h1 strike and the "2 rooms" stamp.
OBJECTS: lanes at y 560, 660, 760, 860 (lane 0-3); result lane "merged" at y 980 (merge scene only);
         sweep rule = vertical ink line 5 px from y 530 to 1080; count tile = 80 px paper tile riding
         the top of the sweep rule at y 450; event flags = small 44 px flags on the axis, "+1" teal
         above it, "−1" coral below it; tags via LC.tag-style flags on bars ("cur", "next").
MOTION:  as the kit: paper lands back.out(1.7) 0.42 s, stamps power4.out 0.24 s, hops power2.inOut 0.42 s;
         bar stretch = width tween power2.inOut 0.5 s; scene change = LC.screen 0.55 s. Grounds and
         entrances: hook paper, sort night from 'down', merge dusk from 'left', crowd dawn from 'up',
         recap paper from 'right'.
SHOTS:   (one entry per narration line; "->" = end state)
  hook (paper). Frame 0: axis 0-18 and four bars in input order: lane 0 [8,10], lane 1 [1,3],
       lane 2 [15,18], lane 3 [2,6].
    h0 "Four meetings, in no order. Which overlap?"
         a ring token hops across the four bars in lane order (0 -> 3), ~0.35 s each.
    h1 "Checking every pair costs n squared."
         six thin ink links drawn between bar centres, one per pair, 0.15 s apart; a plaque `n²` pops
         at x 860, y 470; then a red LC.strike across the web. -> links + strike + plaque.
    h2 "Sort once, sweep once. Three ideas do the rest."
         links, strike and plaque leave; the sweep rule enters at x(0) and slides to x(18) (1.2 s),
         then exits; chips I II III stamp in a row at y 450. -> bars in input order + chips.
  sort (night, card I "Sort by Start"). Start: axis + four bars in input order, no chips.
    s0 "One: sort by start."
         each bar's left edge inks teal, then bars hop vertically into start order:
         lane 0 [1,3], lane 1 [2,6], lane 2 [8,10], lane 3 [15,18] (x never changes).
    s1 "Now overlaps sit right next door."
         a coral strip covers x(2)-x(3) on lanes 0 and 1 (the shared span of [1,3] and [2,6]).
    s2 "One check: does the next start by the time this ends?"
         flags "cur" on [1,3] and "next" on [2,6]; plaque `next.start <= cur.end` centred at y 420
         (above lane 0), then a second plaque `2 <= 3` at y 970 (the empty result-lane band, clear of
         the axis) with a small teal tick stamp. -> held.
  merge (dusk, card II "Stretch the End"). Start: axis + sorted bars on lanes 0-3; label "merged" on
       the result lane, empty.
    m0 "Two: to merge, keep one running interval."
         a teal copy of [1,3] drops from lane 0 into the result lane.
    m1 "Overlap? Stretch its end to the later one."
         [2,6] inks coral; the result bar's right end stretches x(3) -> x(6), its label crossfades to
         "1–6"; plaque `max(3, 6)` beside its end.
    m2 "No overlap? Start a new one."
         plaque leaves; [8,10]'s left edge flashes (8 > 6) and a new teal bar 8-10 drops into the result
         lane; then [15,18] the same (15 > 10). Lane bars dim to 40%.
         -> result lane [1,6] [8,10] [15,18].
  crowd (dawn, card III "Count the Crowd"). Start: axis (no tick numbers) + sorted bars on lanes 0-3.
    k0 "Three: to count rooms, split each into start and end."
         bars dim to 35%; from each bar a "+1" flag drops to the axis at its start (1, 2, 8, 15) and a
         "−1" flag at its end (3, 6, 10, 18).
    k1 "Starts add one. Ends take one away."
         count tile pops reading 0; the sweep rule slides x(0) -> x(18) over 3.8 s from the line's start;
         as it passes each flag the flag inks and the tile changes: 1, 2, 1, 0, 1, 0, 1, 0.
    k2 "The peak count is the rooms you need: two."
         an ochre column covers x(2)-x(3) across lanes 0-3; the rule and tile hop back to x(2.5) with
         the tile reading 2; red stamp "2 rooms" at x 820, y 450. -> held.
  recap (paper). Rows appear one per line, a name in EB Garamond 600 with a mini picture to its right.
    p0 "Sort by start."     row 1: name + three short bars stepping right, starts inked teal.
    p1 "Stretch the end."   row 2: name + one bar with an arrow on its right end.
    p2 "Count the crowd."   row 3: name + "+1" and "−1" flags and a tile reading 2.
    p3 "Sort once, then never look back."
         title "Intervals" lands above the rows; the merged timeline [1,6] [8,10] [15,18] on one lane
         lays in under them; seal 間 pressed last.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once,
         a bar moving sideways when it is sorted (x is time), a count shown before k1
QA:      (times by line; convert with cues.json)
         start of h0: four unsorted bars on the timeline, readable as a thumbnail
         end of h1: six links + strike + `n²`
         end of s2: sorted lanes, coral 2-3 strip, `2 <= 3` plaque
         end of m2 + after: result lane [1,6] [8,10] [15,18]
         mid k1 (sweep between 2 and 3): tile reads 2
         end of p3: title + rows + merged timeline + seal 間
```
