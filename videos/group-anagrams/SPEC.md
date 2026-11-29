# Group Anagrams: spec

```text
GOAL:    The viewer can say: give every word a key that anagrams share (letter counts), put words in
         a map from key to list, one pass; and the two key mistakes (list as key, counts joined
         without a separator).
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    about 50 s (estimate); narration is the clock (cues.json). Poster = end of walk L4 (about
         38 s; reset `poster` from cues.json).
LOOK:    the kit, as videos/arrays-hashing (paper, ink 5 px lines, vermilion rationed to the seal,
         the brute-force tag, strikes and the answer stamp). Specific: a row of TEXT cells (words)
         and a key -> group map. Colour roles: indigo = current word (tag i), ochre = being
         compared / looked up, teal = recorded in a group, red = wrong / brute force / answer stamp.
         Seal 組 (group), top-right on paper scenes, as arrays-hashing. Shared setup in lib.js:
         LC.groupAnagrams = { words, keys, row(stage), map(stage) } so walk/key/hook build the same row.
OBJECTS: words = LC.cells values ["eat","tea","tan","ate","nat","bat"], size 130, gap 12, y 540,
                 index numbers on, label "words". Cell text uses a smaller font (about 44 px) so
                 3 letters fit; builder may need a style override (see kit needs).
         keys  (hand-checked, count form, only non-zero letters, alphabetical):
                 eat, tea, ate -> "a1 e1 t1"; tan, nat -> "a1 n1 t1"; bat -> "a1 b1 t1"
         keyplaque = .lc-code at (centred, y 700), text "key(eat) = a1 e1 t1" (em on the key part);
                 a second small line under it reads "other 23 letters: 0" (mono, 30 px)
         groups = LC.map, title "groups", rows 3, keyWidth 330, valWidth 440, x 150, y 860.
                 Row 0 shows key "a1 e1 t1"; value grows by LC.swap on rows[i].v:
                 "eat" -> "eat, tea" -> "eat, tea, ate" (swap style fontSize 40px)
         i     = LC.tag on words, text "i", indigo, dir up
MOTION:  kit defaults: paper pops back.out(1.7) 0.42 s, stamps power4.out 0.24 s, tag hop 0.42 s with
         40 px arc, map put = blur-in 0.25 s, map hit = ochre flash. Scene change = LC.screen:
         key from 'left', walk from 'down', trap from 'right', recap from 'up'.
         Grounds: hook paper, key dawn, walk dusk, trap night, recap paper.
SHOTS:   (one entry per narration line; "L3" = line 3 of that scene)
  hook (paper; frame 0 already shows the words row with label and index numbers, seal 組 top-right)
    L1 "Group the words made from the same letters."
       the cells ink in three pale pairings, one hue per eventual group: eat, tea, ate teal; tan,
       nat ochre; bat lavender, stagger 0.12 s across the line. End: six cells inked by group
       (this is the answer shown first; nothing else on screen).
    L2 "Brute force compares every word with every other."
       inks clear (0.16 s); tag i (indigo, up) pops on cell 0, tag j (red, dir down) pops on cell 1;
       j then hops 1 -> 2 -> 3 -> 4 -> 5 evenly across the line; each cell j touches inks ochre
       briefly then returns. End: i on 0, j on 5.
    L3 "That is O(n²) comparisons, mostly wasted."
       i hops to cell 1 and j to 2 (a second sweep begins); red stamp "O(n²)" pressed centred at
       y 860. End: stamp, tags i 1, j 2.
    L4 "Three ideas make one pass enough."
       j, stamp, i leave (0.16 s); empty map `groups` (3 rows) pops at (150, 860); then chips I II
       III (#d9776a, #6fb0a2, #d7a03a) stamped in a row at y 1090, 0.28 s apart. End: words row
       (no ink), empty groups, three chips.
  key (dawn; start: words row only, no ink)
    L1 "One: anagrams should share a single key."
       cells eat, tea, ate ink teal together (0.12 s stagger); plaque `same letters = same key`
       (em on `same key`) pops centred at y 760. End: three teal cells, plaque.
    L2 "Sorted letters work. Counts skip the sort."
       two mini plaques pop side by side at y 900: left `eat → aet` (label "sorted") , 0.9 s
       later right `eat → a1 e1 t1` (label "counts", em, with a small teal dot: "the code uses this").
       Nothing else moves. End: both plaques.
  walk (dusk; start: words row no ink, empty groups at (150, 860); no tag yet)
    L1 "Two: eat counts as a1 e1 t1. New group."
       tag i (indigo, up) pops on cell 0; keyplaque `key(eat) = a1 e1 t1` pops at y 700; then
       groups.put("a1 e1 t1", "eat") (row 0) and cell 0 inks teal. End: i on 0, row 0, cell 0 teal.
    L2 "Tea has the same key, so it joins."
       i hops to cell 1; keyplaque swaps to `key(tea) = a1 e1 t1`; groups.hit("a1 e1 t1") ochre
       flash; value swaps to "eat, tea"; cell 1 inks teal. End: row 0 "eat, tea".
    L3 "Tan gets a new key, a new group."
       i hops to cell 2; keyplaque swaps to `key(tan) = a1 n1 t1`; groups.put("a1 n1 t1", "tan")
       (row 1); cell 2 inks ochre (second hue; used here for group 2, a legend: cell colour = its
       group) . End: row 0 "eat, tea", row 1 "tan".
    L4 "Ate and nat join; bat opens a third."
       three quick hops, 0.7 s apart evenly across the line: i to cell 3 (ate): row 0 value
       "eat, tea, ate", cell 3 teal, key plaque swaps; i to cell 4 (nat): row 1 "tan, nat", cell 4
       ochre; i to cell 5 (bat): groups.put("a1 b1 t1", "bat") (row 2), cell 5 lavender. Then red
       stamp `[[eat,tea,ate],[tan,nat],[bat]]` (mono 34 px, may wrap in two lines) pressed at
       y 1130. End: all three rows full, stamp.
  trap (night; start: empty stage)
    L1 "Three: a Python list cannot be a key."
       plaque `groups[[1, 1, 0]]` pops at y 600 (centred); red strike through it; then LC.show of
       plaque `groups[(1, 1, 0)]` at y 740 with a teal tick-colour (em on `(1, 1, 0)` showing a
       tuple). Label above both: "Python: use a tuple". End: struck list, kept tuple.
    L2 "Join counts without commas and they collide."
       two plaques pop at y 900, 0.5 s apart: `[1, 11]` then `[11, 1]`; both arrows `→ "111"`
       appear under them in red; a red `=` pops between; LC.strike through the pair. Then 0.6 s
       later a teal plaque `"1,11"  "11,1"` pops at y 1060 with `,` em (separator fixes it).
       End: struck collision, fixed pair.
  recap (paper; start: empty stage, seal 組 waiting unpressed)
    L1 "Share a key."      row r0 slides in at y 590: chip I + "Share a key" + mini plaque `a1 e1 t1`
                           at x 700.
    L2 "Walk the words."   row r1 at y 770: chip II + "Walk the words" + one mini map row
                           "a1 e1 t1 | eat, tea" (LC.map rows 1, small) at x 640.
    L3 "Guard the key."    row r2 at y 950: chip III + "Guard the key" + mini plaque `(1, 1, 0)`.
    L4 "Time and space: n times k."
       title "O(n·k) time<br/>O(n·k) space" blurs in at top (108, 300); full words row (inked by
       group) pops at y 1130; seal 組 stamped onto the sun at the line's end.
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once; the groups
         map filled before put() is named; any key other than the count form (sorted form appears
         ONLY in key L2); numbers or words not in the article
QA:      0.3 hook: words row with label, index numbers, six cells inked by group, seal ·
         end of hook L2: i on 0, j on 5, ochre trail · end of key L2: `eat → aet` and
         `eat → a1 e1 t1` side by side · end of walk L2: row 0 "eat, tea" flashed ·
         end of walk L4: three rows (eat,tea,ate / tan,nat / bat), all six cells inked, answer stamp ·
         end of trap L1: list struck, tuple kept · end of trap L2: `[1, 11]` vs `[11, 1]` both
         "111" struck, then the comma fix · last frame: title + seal + inked words row
```

## Worked example (checked by hand)

`strs = ["eat","tea","tan","ate","nat","bat"]`; key = 26-slot letter count (shown as the non-zero
letters only); `groups` = key -> list, insertion order = order of first appearance.

| i | word | count key (non-zero) | key in groups? | groups after |
|---|------|----------------------|----------------|--------------|
| 0 | eat | a1 e1 t1 | no, new | {a1e1t1: [eat]} |
| 1 | tea | a1 e1 t1 | yes | {a1e1t1: [eat, tea]} |
| 2 | tan | a1 n1 t1 | no, new | + {a1n1t1: [tan]} |
| 3 | ate | a1 e1 t1 | yes | {a1e1t1: [eat, tea, ate]} |
| 4 | nat | a1 n1 t1 | yes | {a1n1t1: [tan, nat]} |
| 5 | bat | a1 b1 t1 | no, new | + {a1b1t1: [bat]} |

Result: `[["eat","tea","ate"],["tan","nat"],["bat"]]` (matches the article). Sorted-letter keys
(`aet`, `ant`, `abt`) are named only on key L2.
Trap facts from the article: list can't be a Python dict key (use a tuple); `[1, 11]` and
`[11, 1]` both join to `"111"` without a separator; the empty string is also valid input (not
in the video).
Big-O (frontmatter): time O(n·k), space O(n·k).

## Notes for the builder
- Narration is about 49 s of speech; keep every move on its cue and trust cues.json.
- Walk L3 and L4 recolour cells to show group membership: teal = group 1, ochre = group 2,
  lavender = group 3 (a legend is not needed; the map rows are inked with the same hue
  via a small coloured left edge on each row, if the builder can; otherwise skip the edge).
- The count key is shown compactly ("a1 e1 t1": only the non-zero letters); the keyplaque's
  second line says the other 23 slots are 0, so it stays true to the 26-slot code.
