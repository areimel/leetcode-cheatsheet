# Brief: mechanical QA of one video (read-only)

You check one built video by READING files. Do not run any `npm`, `npx` or git command, and do
not edit anything. Slug `<slug>`: files are in `videos/<slug>/`, the article is
`src/content/docs/patterns/<slug>/index.md` (plus the problem articles it links, in the same folder).

Read: `videos/<slug>/script.json`, `cues.json`, `SPEC.md`, `REVIEW.md`, every
`compositions/*.html`, the article, and `videos/_kit/KIT.md` for the rules.

Check each item and answer PASS or FAIL with the evidence (file, line, quoted text):

1. **Facts.** Every spoken line in `script.json` and every number, label, code snippet and stamp
   text written in the scene files is supported by the article (or is plain arithmetic on the
   worked example). Re-work the worked example yourself, step by step, and compare with the
   values hard-coded in the scenes. List anything the article does not say.
2. **Script limits.** Each `text` ≤ 12 words; total words 85-112; `cues.json` `total` ≤ 58 s;
   recap lines have `"caption": false`; no line starts with "Introducing"; none of: unlock,
   seamless, supercharge, game-changer, effortless, "in seconds".
3. **Captions vs speech.** Where a line has `say`, the `say` text speaks the same words as `text`
   (only symbols/letters respelled).
4. **Scene contract.** Every scene id in `script.json` has `compositions/<id>.html`; in each file
   the root `data-composition-id`, `LC.scene('<id>')` and `window.__timelines['<id>']` all equal
   the file's id; element ids are prefixed with the scene id; every scene except the first calls
   `LC.screen(`; the first scene does not.
5. **Banned code.** No `Math.random`, `Date.now`, `setTimeout`, `setInterval`,
   `requestAnimationFrame`, `repeat: -1`, `.from(` (gsap from-tweens; `fromTo` is fine), `fetch(`,
   and no tween of `width`, `height`, `left` or `top`.
6. **Timing discipline.** Moves are timed from `c.t(i)` / `c.end(i)`; flag any hard-coded
   absolute second (a bare number like `12.5` used as a tween time) other than small offsets
   added to a cue and the `0`-`0.6` window at scene start.
7. **Sizes.** Flag any `font-size` / `font:` under 28px on text meant to be read, and any scene
   file over 150 lines.
8. **Duplication.** List any helper function or block of ≥ 8 similar lines that appears in two
   or more scene files of this video (name the files and lines).

Report: a table of the 8 items with PASS/FAIL, then a list of findings ranked P0 (wrong fact,
broken contract), P1 (rule broken, unreadable), P2 (polish). Be exact and brief. If everything
passes, say so plainly.
