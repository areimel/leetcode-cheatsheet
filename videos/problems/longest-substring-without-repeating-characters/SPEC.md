# Longest Substring Without Repeating Characters: spec (as built)

```text
GOAL:    Viewer can say: keep a duplicate-free window, store each letter's last index so left jumps to
         last + 1 in one move, and only react when that old copy is inside the window (>= left).
TIME:    54.2 s (hook 0-10.6, window 10.6-18.5, walk 18.5-31.5, inside 31.5-42.3, recap 42.3-54.2). Poster 29.4 s.
LOOK:    the kit, as sliding-window. Seal 唯 (only/unique). Row y 640, size 118, setup in lib.js (LC.longestSub).
         Colours: coral window, red left tag and brute scan, indigo right tag, teal best plaque (map cells stay paper), ochre = the duplicate being compared (hook, II and III).
SHOTS:   hook   L1 a's flash ochre; L2 red brute scan, restart, stamp O(n²); L3 coral window [0,2] -> [1,3].
         window L1 window [0,2] + tags; L2 last-seen map a0 b1 c2, plaque left = last_seen[ch] + 1.
         walk   L1 right 0,1,2 (len/best 1,2,3, map puts); L2 right 3, a's ochre, left hops 1, a->3;
                L3 right 4..7, left 2,3,5,7, map b4 c5 b6 b7, len 3,3,2,1, best 3, stamp 3.
         inside "abba" at state after "abb" (left=right=2, map a0 b2); L2 right to 3, arc 3->0, plaque 0 < left 2;
                L3 left hops back to 1 (len 3, struck), returns to 2, len 2, stamp 2.
         recap  rows No repeats / Jump left / Only inside with mini rows; title O(n) time, O(k) space; seal.
QA:      7 s hook: brute on [1,2], O(n²) stamp · 29.4 s walk: window [5,6], map b6 · 41.7 s inside: len 2, stamp 2.
```

Worked trace: see STORYLINES.md.
