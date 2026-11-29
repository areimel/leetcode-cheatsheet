# Binary Search (problem): spec

Built from `script.json` + `cues.json` (51.847 s, 15 lines, 107 spoken words). Example: article's
`nums = [-1, 0, 3, 5, 9, 12]`, target 9 -> 4; trap row `[5]`, target 5. Seal 中 "middle". Poster 30.4 s (return 4 stamp).
Grounds: hook paper, range dawn, walk dusk, trap night, recap paper. Setup shared in `lib.js` (`LC.bsp`).

## SHOTS
- hook: frame 0 row with indices. L1 target plaque. L2 ring sweeps cells 0-5, tick under each, cell 4 inks green, staircase + "sorted". L3 clears; frame 0-5, mid on 2, cells 0-2 dim, frame to 3-5.
- range (I): L1 lo on 0, hi on 5, frame 0-5. L2 plaques "smaller: drop left", "larger: drop right".
- walk (II): L1 mid drops on 2, `mid = 0 + (5 - 0) // 2 = 2`. L2 "3 < 9", strike + dim 0-2, lo hops to 3, frame 3-5, `lo = mid + 1`. L3 `mid = 3 + (5 - 3) // 2 = 4`, mid hops to 4, cell 4 green, stamp "return 4".
- trap (III): L1 one cell [5], target 5, hi above, lo below. L2 `while lo < hi:` struck, "0 < 0 is false", stamp "returns -1". L3 `while lo <= hi:`, cell green, stamp "return 0".
- recap: three rows with mini pictures (framed row, mid tag, green one cell), then time/space, seal 中.
