# Linked List: spec

```text
GOAL:    The viewer can name the three linked-list moves and when each applies.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    50.6 s = 1518 frames; narration is the clock (cues.json), no beat grid
LOOK:    the kit (videos/_kit/css): paper #eadfc4 with fibre at 55% multiply, ink #26221f 5 px lines,
         vermilion #b3362b rationed to the seal, head/fast/cur tags and strikes; EB Garamond 500-600
         (titles 84 px, captions 46 px, tags 38 px), IBM Plex Mono 44 px for code; hard 7 px offset
         shadows at 28%, no blur shadows, no glow
OBJECTS: node = cream paper tile 110 px with ink border; dummy = dashed darker tile; arrow = ink line
         with open head in the 48 px gap; pointer = small flag with a stem touching its node; ∅ = end
MOTION:  enter back.out(1.7) 0.42 s (paper lands) or power4.out 0.24 s (stamp); move power2.inOut hop
         0.42 s with a 40-90 px arc; scene change = sliding screen power3.inOut 0.55 s; exits 0.16 s
SHOTS:   hook   0.0- 9.8  chain already there; list[3] struck out; "you" tag hops 1→4 inking nodes; I II III stamped
         dummy  9.8-19.2  dummy tile drops in front; node 1 struck and falls, rest closes up; `return dummy.next`
         speeds 19.2-30.2 slow hops 1, fast hops 2, twice; fast on 5, slow on 3 inked + "the middle" stamp
         flip   30.2-41.7 prev/cur/next tags; each arrow swings back around its node, nodes ink, head lands on 5
         recap  41.7-50.6 three named rows with mini pictures; title, full chain, seal pressed on the sun
BANNED:  dark void with small floating UI, glow, gradients as decoration, everything fading up,
         three cards in a row, bullet slides, a diagram dropped on screen all at once
QA:      0.3 chain visible (thumbnail) · 5.2 walker mid-walk · 17.5 node 1 gone, head on 2 ·
         29.5 slow on 3, fast on 5 · 39 arrows 1-3 reversed · 50.3 title + seal + chain
```
