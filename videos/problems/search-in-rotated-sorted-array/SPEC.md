# Search in Rotated Sorted Array: spec (as built)

Row `[4, 5, 6, 7, 0, 1, 2]`, target 0 (`LC.rot` in `lib.js`), size 135, y 620. Tags: lo teal and hi ochre below, mid red above.
Grounds: hook paper, half dawn, walk dusk, trap night, recap paper. Seal 転 (turn, rotate).

- hook: 1 target plaque pops, the 0 inks green. 2 mid on the 7, plaque "left or right?". 3 stamp "O(log n)".
- half (I): 1 range frame 0-6, lo/hi, red rule between 7 and 0 labelled "rotation point". 2 mid on 7, teal frame on 0-3, label "sorted".
- walk (II): 1 teal frame on the left half 0-3. 2 plaque "4 <= 0 < 7" struck, cells 0-3 dim, lo hops to 4, range frame 4-6. 3 mid hops to 5, teal frame 4-5, plaque "0 <= 0 < 1", hi hops to 4, cells 5-6 dim. 4 mid hops to 4, cell 4 green, stamp "return 4".
- trap (III): row `[3, 1]`, target 1. 1 tags land. 2 plaque "3 < 3" struck, "returns -1". 3 plaque "3 <= 3", teal frame on cell 0, lo and mid hop to 1, cell 1 green.
- recap: three rows with mini pictures, answer row, "O(log n) time, O(1) space.", seal.
