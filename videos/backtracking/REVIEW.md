# Backtracking: review

- **Calls made:** storyline A (one decision tree for Subsets of [1, 2, 3]); seal 戻 ("return"); voice Kokoro `bm_george`; captions are the spoken lines except in the recap, where the rows print the words. Decision tree is `LC.graph` (size 120, in-node font 32-38 px so `1,2,3` fits; spec said 104). Recap tree is label-free (scaled 0.8) so no text falls under 28 px. Poster set to 37 s (record scene, full tree plus results row).
- **Built locally (kit need):** the dashed never-built `2,1` node and dashed edge (`.lc-node--dummy` plus a `stroke-dasharray` rule in `right.html`; the throwaway parent node of the mini graph is removed). The 8-node tree setup (about 6 lines) is repeated in choose, right and record: a `LC.decisionTree` helper would serve any backtracking video. Muted "done" colours (`#d6cba9` / `#5a5247`) are inline; a kit `LC.ink` preset would help.
- **Measured:** `check` 0 errors, 20 warnings, all `outside_safe_zone` (kept: this plays on the docs site). First check showed two contrast failures (greyed cell, start tag); fixed by darkening the muted text and using the light tag. Film length 55.15 s (under the 56 s limit, nothing trimmed). 3 check runs, 3 snap runs.
- **Looked at:** beat sheet and the QA frames (hook start, hook end L1, choose L0, right L1, record L2, last frame). Seam sheets and the phone sheet were listed but only the beat sheet was read.
- **Facts:** the visit order and node set match the article's Subsets example; `[2,1]` is never built because the loop at `[2]` starts after 2.
- **Not done:** no sound check, not watched at full speed.
- **Weakest shot:** the hook is top-heavy (rows in y 560-930, empty paper below to the chips at 1080). The mini picture in recap row I (a V of two arrows) is small.

## Polish pass
- `lib.js` (`LC.bt`) holds the decision tree, muted/coral/teal inks, unbuilt-hiding and the token; choose, right, record and recap call it (about 260 lines before, 262 after incl. lib.js).
- Early-visibility claims were checked on real frames at scene start (+0.7 s) and in the recap rows: nothing shows before its line. Hiding is now explicit anyway (`hideUnbuilt`, `LC.hide`).
- Recap row II now matches the `right` scene: 1 greyed, 2 teal, `start` under 3.
- Hook enlarged and lowered (nums 170 px at y 470, slots 120 px at y 780, chips at y 1050). Recap row I is a larger down-and-up picture with "choose" / "undo" labels; its last placement was checked by `check` only, not re-snapped.
