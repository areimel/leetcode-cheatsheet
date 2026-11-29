# Brief: polish pass on a built video

Second pass on the video you built. Same rules: stay in `videos/<slug>/`, no git, no `render`,
do not edit `videos/_kit/`. At most 3 `check` runs and 2 `snap` runs (other agents are running).

## What changed in the kit since you built
Re-read `videos/_kit/KIT.md` (rules section) and `videos/_kit/docs/*.md`, especially the new
`docs/extras.md`. New pieces: `LC.arc`/`LC.arcDraw` (curved arrow), `LC.bars` + `LC.water`/`waterTo`,
`LC.swap` (seek-safe text change on any element), `LC.intervals` `barHeight`/`labelSize` and `y`,
`LC.trie` `ends: false` + `LC.trieEnd`, `LC.stack` `initial` and `S.label`, `LC.grid` `labelColor`.
Sky scenery (sun, moon, clouds) now sits above y 400 at the frame edges.
The build now appends `videos/<slug>/lib.js` to the kit script.

## Do
1. **Write shared setup once.** Anything two or more of your scenes repeat (the worked example's
   row/tree/grid setup, a local helper, constants, repeated CSS) moves to `videos/<slug>/lib.js`
   as one namespace, e.g. `LC.twoPointers = { H: [...], walls(stage, id) {...} }`. Scenes call it.
   Where a new kit piece does the job, use the kit piece and delete the local one, as long as the
   picture stays the same or gets better. Shared CSS can be injected once from `lib.js`
   (a `<style>` element appended to `document.head`, guarded so it is added once).
2. **Ids.** Every element id in a scene starts with that scene's full id (`minutes-grid`, not `mn-g`).
3. **Fix the findings listed in your message.**
4. **Fill the frame.** The diagram is the hero: it should use most of the width and the zone
   y 420-1180; text meant to be read ≥ 34 px where you have room (28 px is the floor).
5. Keep every scene file ≤ 150 lines and `lib.js` ≤ 200.

## Verify
`npm run video -- check <slug>` → `0 errors`. Then `npm run video -- snap <slug> --review` and
Read BOTH the beats sheet and the phone sheet. Compare with what you had: nothing lost, nothing
overlapping, nothing visible before its line. Update `REVIEW.md`.

## Report
The final check line, the beats sheet path, lines of code before → after (sum of
`compositions/*.html` + `lib.js`), which kit pieces replaced local code, each finding with
fixed / not fixed and why, and anything you did not look at.
