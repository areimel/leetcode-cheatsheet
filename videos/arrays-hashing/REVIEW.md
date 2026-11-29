# Arrays & Hashing: review

- **Calls made:** followed SPEC.md shot by shot with the lead's Two Sum example (nums [3, 2, 4], target 6). Array cells use size 140 (not 120) and the `seen` map uses 230 + 230 px columns at x 520 so the diagram fills the width. Rows: nums y 520, wants y 750, map y 930; plaques sit left of the map at y 990, the answer stamp at y 1150 (spec had 940/1070/910, moved down to clear the larger rows). Labels are two lines ("nums / target 6") so they fit left of the row. The plaque `3 + 3 → [0, 0]` is 36 px (the kit's 44 px collided with the map). Seal 鍵 on hook and recap.
- **Script:** only `after` pauses trimmed (hook 0.1/0.2/0.3, key L2 0.5, record L3 0.5, L4 0.7) to bring 56.6 s down to 55.45 s; no words changed. `poster` set to 41 (the "Done" moment).
- **Measured:** `check` 0 errors, 34 `outside_safe_zone` warnings kept on purpose (TikTok/Reels UI; this plays on the docs site). Duration 55.45 s from cues.json.
- **Looked at:** beat sheet from `snap --review`, then frames at the SPEC QA times (6.5, 12.9, 21.2, 29.4, 41.0, 44.2, 55.3 s). Did not open the seam or phone sheets individually beyond what the beat sheet showed.
- **Not done:** not watched at full speed; not rendered; no sound effects.
- **Weakest shot:** the diagram sits in the upper half and leaves air above the captions; the map and plaques are small next to the tall frame. The "not yet" stamp and the final strike are static presses, with no motion after landing.

## Polish pass
- Setup shared in `lib.js` (`LC.ah.setup`, colour constants, injected `.ah-q` plaque CSS); scenes call it. Rows now size 190 at x 460 (nums y 470, wants y 735), map 290+290 px at x 440, y 945, so the diagram spans about y 400-1190 and x 260-1020. Plaques sit in the left column (x 54).
- Seen: beats and phone sheets (both read), `check` 0 errors, 41 safe-zone warnings. The "not yet" stamp and the strike stay still after landing, on their cues (unchanged timing).
- Looked at, not measured: left column is empty until the plaques arrive; the key scene's plaque is centred below the wants row.
