# Brief: building a video from its spec

You animate one video. Its story is already written: `videos/<slug>/script.json`,
`STORYLINES.md` and `SPEC.md`. You are a subagent: stay inside `videos/<slug>/`, never run git,
never edit `videos/_kit/` or `scripts/`, never run `npm run video -- render`.

## Read first
1. `CLAUDE.md` § "Video explainers", then `videos/_kit/KIT.md` and the primitive references it
   links (`videos/_kit/docs/cells.md`, `graph.md`, `grid.md`): use these pieces, do not re-draw them.
2. The reference video's five scenes in `videos/linked-list/compositions/` (copy their structure:
   skeleton, backdrop, `LC.screen` on every scene but the first, cue-driven timing with `LC.scene`).
3. Your video's `SPEC.md` (the SHOTS block is your instruction list) and `script.json`, and the
   article `src/content/docs/patterns/<slug>/index.md` to sanity-check the facts.

## Build
1. One file per scene id: `compositions/<id>.html`. Ids inside are prefixed with the scene id.
2. Time every move from `c.t(i)` / `c.end(i)` (narration line i of that scene). One hero move
   per line, on its cue. Nothing visible before it is named, except frame 0 of the hook.
3. Layout: chapter card occupies y 118-240 (generated, do not draw it), diagram y 420-1180,
   captions y 1236-1400 (generated), x inside 54-1026. Text meant to be read ≥ 28 px.
4. Scene files ≤ 150 lines; if three scenes repeat the same setup, put it in one small
   `<script>` helper at the top of each scene only if it is short, otherwise report it as a kit need.
5. If the spec asks for something no kit piece does, build it locally in the scene with kit CSS
   variables and say so in your report. If the spec is wrong about a fact, fix the picture to
   match the article and report it; do not change spoken lines unless a line is false
   (then fix `script.json`, re-run `voice`, and report).

## Verify (heavy commands: other agents run them too, so no loops)
1. `npm run video -- voice <slug>` once (re-run only if script lines change).
2. `npm run video -- check <slug>` until `0 errors`. `outside_safe_zone` warnings are expected;
   fix or explain any other warning.
3. `npm run video -- snap <slug> --review`, then Read the beats sheet, two seam sheets and the
   phone sheet it lists. Also `snap <slug> --at <the QA times from SPEC.md, converted with cues.json>`.
   Look for: overlap, clipped or tiny text, pieces outside the frame, anything on screen before
   its line, a frame that contradicts the article, a caption or card covering the diagram.
   Fix, then re-snap only what changed. Aim for ≤ 5 check/snap runs in total.
4. Write `REVIEW.md` (see linked-list's): calls you made, what you measured vs only looked at,
   the weakest shot, warnings kept on purpose.

## Report back
Files written, the final `check` summary line (pasted), paths of the final contact sheets, any
kit need, any fact you changed, anything you were unsure about. Say plainly what failed or was skipped.
