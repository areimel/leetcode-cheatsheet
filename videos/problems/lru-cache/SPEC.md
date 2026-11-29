# LRU Cache: spec

```text
GOAL:    The viewer can say why LRU Cache is O(1): a map finds the node, a doubly linked list between two
         sentinels moves it to the front, and each node stores its key so eviction can delete the map entry.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps, 52.9 s (narration is the clock, cues.json)
LOOK:    the kit; seal 古 ("old": the oldest entry is evicted); colours: ochre = looked up, teal = key/kept, red = wrong/answer
OBJECTS: list of 5 fixed tiles (lib.js LC.lru.board): head, keys 1-3 (slide between slots), tail; map table; op plaque
SHOTS:   hook   0.0-11.5  whole example in a code block; empty 2-slot cache; map fills, "order ?" stamp; list lands, O(1) stamp
         pair  11.5-21.1  list head,2,1,tail with newest/oldest tags; map rows with arcs to nodes; node 1 lifts to the front
         walk  21.1-35.2  put 1, put 2, get 1 -> 1, put 3 (strike + drop node 2, map row struck), get 2 -> stamp -1
         trap  35.2-42.6  node 2 drops, map row 2 red, `del nodes[?]`; teal key arc, `del nodes[lru.key]`, row struck
         recap 42.6-52.9  three rows with mini lists, O(1) per operation, list, seal 古
QA:      9.5 list + map in hook · 24.8 head,2,1,tail · 26.8 node 1 ochre at front · 31.8 head,3,1,tail, map 1,3 ·
         33.2 get(2) + -1 stamp · 37.8 red map row 2 · 41.2 key arc · 49.5 recap + seal
```
