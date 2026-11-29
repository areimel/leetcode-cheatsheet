# Tries: spec

```text
GOAL:    The viewer can name the three trie ideas (shared paths, walk the prefix, the word flag)
         and why a trie beats a hash set on "starts with".
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    ~50 s estimated (103 words, 15 lines); narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css), as linked-list: paper #eadfc4 with fibre, ink #26221f 5 px lines,
         vermilion #b3362b rationed to the seal, the token ring, strikes and the "false" stamps.
         Round letter nodes and the root dot from LC.trie. Inks: inserted coral, shared/prefix teal,
         word flags ochre.
OBJECTS: TRIE = LC.trie words ["car", "card", "care", "cat", "dog"], y 440, levelGap 130, size 84.
         Prefix keys: '' (root dot), c, ca, car, card, care, cat, d, do, dog. Bottom ~ y 1044.
         Same trie, same place, in every chapter.
         End-of-word rings (on car, card, care, cat, dog) are built by the kit; HIDE them in hook,
         paths and prefix (scene-local rule `.lc-node--end::after { opacity: 0 }`); they first appear
         in flag L0.
         WORDS = LC.cells ["car", "card", "care", "cat", "dog"], index false. Hook: size 170, y 700.
         Chapters: size 104, gap 12, y 1066 (paths only).
         query label = LC.label 40 px at (230, 480), left of the root.
MOTION:  enter back.out(1.7) 0.42 s or power4.out 0.24 s (stamp); token power2.inOut 0.45 s per hop;
         scene change = LC.screen 0.55 s; exits 0.16 s. Ground / screen-from per scene:
         hook paper · paths dusk, from right · prefix night, from up · flag dawn, from left ·
         recap paper, from right
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, side-by-side set-vs-trie panels, the whole trie
         dropped on screen at once in paths
```

## SHOTS (one entry per narration line)

```text
hook (paper)
  start   WORDS row big (size 170, y 700): car, card, care, cat, dog (thumbnail).
  L0 "Does any stored word start with "da"?"
          Red pointer tag "da" (LC.tag, dir up) drops onto cell 0.
  L1 "A hash set must check every word."
          Tag hops cell 0 -> 1 -> 2 -> 3 -> 4; a red strike lands on each cell as the tag leaves it
          (none starts with "da"). Label "5 checks" pops under the row. End: five struck words.
  L2 "Three ideas let a trie check just two letters."
          Chips I, II, III stamped left to right at y 1080. End: struck row + three chips.

paths (dusk) — card I "Shared Paths"
  start   Root dot only (rest of TRIE hidden); WORDS row (size 104, y 1066) all cream.
  L0 "One: store each word one letter per node."
          "car" cell inks coral; edge + node c, then a, then r pop down from the root (0.25 s apart).
          Then "dog" inks coral; d, o, g pop the same way. End: two separate branches, 6 letters.
  L1 "Words that start the same share one path."
          For "card", "care", "cat" in turn: the word cell inks teal, nodes c and a (and r for
          card/care) flash teal, and only the new node pops: d under car, e under car, t under ca.
          End: full trie, 9 letter nodes; c and a teal, the rest coral; all WORDS cells inked.
          Check: car makes 3 nodes, dog 3, card 1 (d), care 1 (e), cat 1 (t) = 9.

prefix (night) — card II "Walk the Prefix"
  start   Full TRIE, all cream, end rings hidden. No WORDS row.
  L0 "Two: walk a prefix from the root."
          Query label "prefix ca" pops; token ring lands on root, hops to c, then to a; the two
          edges re-draw teal. End: token on a.
  L1 "Path exists? Then some word starts that way."
          The four nodes below a (r, d, e, t) ink teal; stamp "true" lands at (840, 1110).
  L2 "A missing letter means no word goes that way."
          "true" exits, query label swaps to "prefix da", teal clears to cream; token hops root -> d.
          A dashed ghost node "a" pops under d (one pitch left of o) with a dashed edge, then a red
          strike crosses it; stamp "false" lands at (840, 1110). End: token on d, ghost struck.
          Check: d's only child is o, so walk("da") returns None.

flag (dawn) — card III "The Word Flag"
  start   Full TRIE, all cream, end rings hidden.
  L0 "Three: a flag marks where a word ends."
          End rings appear (scale 0.6 -> 1, ochre ink) on car, card, care, cat, dog in turn.
  L1 "Search walks the word, then checks the flag."
          Query label "search car" pops; token walks root -> c -> a -> r; r inks ochre; stamp "true"
          at (840, 1110).
  L2 ""ca" is a path, but not a word."
          "true" exits, label swaps to "search ca"; token moves back up to a; a has no ring: red
          strike across a, stamp "false" at (840, 1110). End: token on a, a struck, five rings.
          Check: search("ca") false, startsWith("ca") true (prefix L1).

recap (paper)
  start   empty paper.
  L0 "Shared paths."    Row 1 at y 520: words + mini fork c-a splitting to r and t, c-a teal.
  L1 "Walk the prefix." Row 2 at y 720: words + three-node path with the token on the last node.
  L2 "The word flag."   Row 3 at y 920: words + one node with the double ring, ochre.
  L3 "Insert, search, prefix: one walk from the root."
          Rows fold away; title "Tries", the full TRIE small (size 64, levelGap 100) with rings,
          and the 字 seal pressed.
```

```text
QA:      start of hook: five words visible (thumbnail) · end of hook L1: tag on dog, five strikes ·
         end of paths L1: full 9-letter trie, c and a teal · end of prefix L1: token on a,
         r/d/e/t teal, "true" · end of prefix L2: ghost "a" under d struck, "false" ·
         last frame: title + trie + seal
```
