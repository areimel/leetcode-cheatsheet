# Trees: review

- **Calls made:** storyline A (see STORYLINES.md); seal 木; one tree `[10, 5, 15, null, null, 6, 20]` at size 120, levelGap 230, width 600 in every scene. Kit pieces only (`LC.tree`, `LC.token`, `LC.label`, `LC.cells`, `LC.ink/strike/stamp/draw`); no kit gaps.
- **Local to scenes:** red "deeper side" / "path" edges are `cloneNode` copies of the tree edges coloured red (recursion, bounds); the green tick circles in bounds are a small local CSS piece; the recap's mini bands and `(10, 15)` tag are plain divs / `.lc-code`.
- **Deviations from SPEC:** number labels sit beside a node on the side away from its edges (left of 5, 6; right of 15, 20), not always up-right, to avoid the edges; the root's "3" is right of 10. "size N" sits right of the queue (not above its left end) to stay clear of leaf 6. Queue is size 110 at y 1060 (tree bottom is about y 1020). "6 < 10" sits left of 6 and is swapped for "(10, 15)" in the same spot.
- **script.json:** only `after` pauses trimmed (recursion L2 1.0 -> 0.8, bounds L0 0.4 -> 0.3, bounds L2 1.2 -> 1.0) so the film is 55.9 s; `poster` = 43 (the "false" stamp). No spoken words changed.
- **Measured:** `check` 0 errors, 23 warnings, all `outside_safe_zone`, kept on purpose (docs-site video). Narration 55.925 s, 104 words.
- **Looked at:** review beats sheet plus QA frames at 0.1, 7.1, 18.6, 31, 43.2, 55.8 s (hook start, hook end, labels 1/1/1/2/3 and "depth 3", three level inks with empty queue, ranges and "false", title + tree + seal). The `(10, 15)` offset was nudged 22 px after the last snap and not re-snapped. Seam and phone sheets were generated but not individually read.
- **Not done:** not watched at full speed; no render.
- **Weakest shot:** the number labels are small italic against a 120 px node; the 3-level tree leaves the lower diagram zone (y 1020-1180) mostly empty outside the queue and stamps.
