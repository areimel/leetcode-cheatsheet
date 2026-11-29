# Valid Palindrome: spec (as built)

```text
GOAL:    The viewer can say how to test a palindrome in O(1) space: pointers at both ends, skip what
         doesn't count, compare the rest, and remember that digits count.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    54.263 s (cues.json is the clock). Poster 29 s (walk, pointers stepping in).
SEAL:    鏡 "mirror": the two ends reflect each other.
LOOK:    the kit. Grounds: hook paper, mirror dawn, walk dusk, trap night, recap paper.
OBJECTS: row  = LC.cells ["A"," ","b",","," a"], size 130, y 700, label "s", index numbers on
                (LC.validPalindrome.row; trap uses "0","P" size 150, y 660, `light` index numbers)
         left = LC.tag red, up; right = LC.tag indigo, down, lowered below the index numbers
         plaque = lc-code box centred at y 1000; stamp = lc-stamp "true" / "false" at y 1150
         colours: ochre = compared, teal = kept, coral = mirrored end pair, red = wrong
SHOTS:
  hook (paper; frame 0: row, seal)
    L1 "Does this string read the same both ways?"  cells ripple.
    L2 "Ignore case, spaces and punctuation."       space (cell 1), then comma (cell 3) fade to 0.35.
    L3 "Brute force builds a clean reversed copy."  row `copy` a b a (size 90, y 1010) pops.
    L4 "That costs O(n) space. Pointers need none." red strike through the copy; then tags left on 0,
                                                    right on 4 pop.
  mirror (dawn; row + tags left 0, right 4)
    L1 "A palindrome matches at mirrored positions." dashed axis through cell 2; cells 0,4 coral, 1,3 teal.
    L2 "So compare the two ends, then move inward."  plaque `a = a`; both tags hop to 1 and 3.
  walk (dusk; row + tags 0 and 4)
    L1 "Left on A, right on a. ..."  cells 0,4 ochre; plaque `a = a`.
    L2 "Step in. A space and a comma both skip."  cells 0,4 teal; tags hop to 1 and 3; space dims, left
                                                 hops to 2; comma dims, right hops to 2.
    L3 "Both land on b. Pointers meet: true."    cell 2 ochre; plaque `left = right`; stamp "true".
  trap (night; empty)
    L1 "Now zero P. Digits count as characters." row "0P" pops, tags pop (left 0, right 1); cell 0 ochre.
    L2 "Skipping the zero wrongly says true."     cell 0 dims, left hops to 1; plaque `letters only: true`, struck red.
    L3 "Zero and p differ: false."                plaque out, cell 0 restored, left back to 0, cell 1 ochre;
                                                 plaque `0 ≠ p`; stamp "false".
  recap (paper): three rows (chip + name + mini row), then title `O(n) time / O(1) space`, full row, seal.
BANNED:  skipping the compare-after-skip order; a trap that is not "0P"; a true answer for "0P".
QA:      13.5 s hook L4 caption on one line, tags on 0 and 4 · 21 s tags on 1 and 3 · 29 s tags both on
         cell 2 · 33 s `left = right` + true · 42.9 s `0 ≠ p` + false · 54 s title, seal, three rows
```

Worked example, checked against `solutions/valid-palindrome/solution.py`: `"A b,a"` -> l=0 'A' / r=4 'a' match
-> l=1 ' ' skip -> l=2 'b' / r=3 ',' skip -> r=2 -> l == r, return True. `"0P"` -> '0' != 'p', return False.
