# Binary Search: review

- **Calls made:** storyline from STORYLINES.md; seal 半; voice Kokoro `bm_george`; row of six cells at size 145 (spec said 120) so it fills the width; target plaque back at top right (x 760, y 430, same spot in every scene) now that the scenery sits above y 400, built once in `lib.js` with the row and the lo/hi/mid tags; "III" chip offset right of "II" (both centre on cell 4) so the chips step right; poster set to 30 s (half scene: cell 4 green, "return 4"). No spoken line changed.
- **Local builds (not in the kit):** the ink staircase and "sorted" label in the hook (inline SVG path + `LC.label`, wiped with `LC.draw`); tick marks under scanned cells; the typed second line in the code plaque (clip-path steps); the vertical rule in chapter III (clip-path wipe); strike wrappers spanning cells 0-2 (div over the cells, `LC.strike` inside it).
- **Measured:** `check` 0 errors, 37 `outside_safe_zone` warnings kept on purpose (docs-site video; the 6-cell row and right-hand cells sit near the right edge). Narration 55.1 s, under the 56 s limit; no `after` trimmed.
- **Looked at:** beats sheet, seam sheets list, and `snap --at` frames at 9.8, 17.6, 23.3, 30.5, 44.2, 52 s (all QA beats from SPEC.md). Phone sheet read.
- **Not done:** not watched at full speed; no render run.
- **Polish pass:** shared setup moved to `lib.js` (`LC.bs`); recap ring enlarged (token size 44) so the T reads; beats and phone sheets re-read after the changes, nothing overlaps. No text is changed in place (code plaques are separate pieces that fade in and out), so `LC.swap` was not needed.
- **Weakest shot:** the middle-scene window tint greys the whole row; the recap ring still sits over the edges of its neighbours.
