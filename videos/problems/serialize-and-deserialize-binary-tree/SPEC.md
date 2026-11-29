# Serialize and Deserialize Binary Tree: spec

```text
GOAL:    The viewer knows to write a marker for every null, that reading mirrors writing, and to use a delimiter.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps; 54.4 s from cues.json
LOOK:    the kit, as the trees overview. Ochre = null markers, coral = written, teal = rebuilt, indigo = read tag.
OBJECTS: TREE LC.tree [1,2,3,null,null,4,5], y 430, size 110, levelGap 200, width 700 (lib.js LC.serde.tree).
         STRING LC.cells, 11 tiles "1,2,#,#,3,4,#,#,5,#,#", size 78, gap 8, y 1010 (LC.serde.row).
BANNED:  as the trees overview
```
## SHOTS
```text
hook (paper): frame 0 tree + whole string. L0 arrows down/up pop. L1 node 2 ochre, "left?" then "right?". L2 questions out, six # tiles ink ochre.
nulls (dawn): L0 ring visits 1,2,3,4,5. L1 ring out; six ochre "#" pop under the empty child slots.
walk (dusk): L0 tiles 1,2,#,# pop, ring on 1 then 2. L1 tiles 3,4,#,#,5,#,# pop, ring follows. L2 tree clears, "read" tag on tile 0, hops to tile 2, "null" note.
  L3 tag walks all 11 tiles; node tokens rebuild their node and edge in teal. L4 tag out, stamp "same tree".
trap (night): L0 plaque "123", tiles 12|3, tiles 1|23, plaque struck. L1 plaques "12,3" and "1,23" pop.
recap (paper): three rows with mini plaques, title Codec, "O(n) time, O(n) space", seal 文.
```
```text
QA: 0.1 s tree+string · 6.5 s left?/right? · 10.5 s ochre hashes · 20 s ring on 2 · 28.5 s read tag + null · 30 s partial teal tree · 33.5 s same tree · 43 s commas · 54 s recap
```
