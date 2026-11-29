# Addendum: problem videos

The story, build, QA and polish briefs were written for pattern overviews. For a **problem**
video read them with these changes.

**Paths.** A problem video's id is `problems/<slug>` (`<slug>` = the LeetCode slug, e.g.
`problems/group-anagrams`). Wherever a brief says `videos/<slug>/`, read
`videos/problems/<slug>/`, and pass `problems/<slug>` to every `npm run video --` command.
The article and solution paths below use the bare LeetCode slug.

## Source
- The article is `src/content/docs/patterns/<pattern>/<slug>.mdx`, and the code is
  `solutions/<slug>/solution.py`. Every claim, value, step and Big-O comes from them.
- The pattern's overview video (`videos/<pattern>/`) is the closest reference: same pieces,
  same colour roles, same feel. Read its `SPEC.md`, `lib.js` and scenes before your own.

## Film shape (fixed for problem videos)
`hook` (no card) → I **Key insight** → II **Walk the example** → III **Watch out** → `recap`.
40-55 s (Hard problems may run to ~58 s), 90-110 spoken words, 12-16 lines, each ≤ 12 words.
- **hook**: frame 0 shows the whole example input, including any target value (no pop-in on line 1). Line 1-2 say what the problem asks; then why brute
  force wastes, with its cost ("n squared"). If the article frames the waste differently (Trapping Rain
  Water: prefix arrays cost O(n) space), use the article's framing, never an invented brute force (Valid Parentheses: counting fails;
  Min Stack: scanning for the min is O(n)); then promise the fix in one line.
- **I Key insight**: the one observation from "Key insight" that removes the waste.
- **II Walk the example**: one small input travels through the real algorithm, one hero move per
  step, ending on the answer stamp. Use the article's own example when it fits on screen (≤ 8
  cells); otherwise a smaller one. Work every step by hand against `solution.py`.
- **III Watch out**: one bullet from "Watch out for", shown failing (red strike) then fixed.
- **recap**: three rows (the chapter ideas in 2-4 words each), then a last line with the
  time and space from the frontmatter (`caption: false` on recap lines). A recap picture shows the right
  idea, never a struck or wrong state, and row I echoes chapter I.
- Cards: `{ numeral, title, sub, color }` with `sub` = "<problem title>, idea one|two|three".
  Card titles are short and concrete ("Sorted Letters Key", not "Key Insight").

## Look (consistency inside one pattern)
- Grounds: hook `paper`, I `dawn`, II `dusk`, III `night`, recap `paper` (or rotate, but vary them).
- Colour roles as the overview: indigo = the pointer/current item, ochre = looked up / being
  compared, teal = recorded / kept, red = wrong, brute force, or the final answer stamp.
- Pointer tags keep the overview's colours (two-pointers: `left` red, `right` indigo), even though red also
  means wrong; mark wrong values with a strike or stamp so the two never blur.
- Seal: one common kanji for the problem's core idea, different from the pattern's seal and from
  the other problems in the pattern. Say its meaning in `STORYLINES.md`.
- Problem videos are short and specific: one worked example, no "next time" teasers, no mention
  of other problems except a variation named in the article.

## Pipeline
Same commands, with the problem id: `npm run video -- new|voice|check|snap problems/<slug>`. The
render lands at `public/videos/problems/<slug>.mp4` and appears on the problem page automatically.
Voice lines are cached per text, so re-running `voice` after a trim is fast; seven first-time `voice` runs in
parallel share the CPU and take ~10 min each.

## QA for problem videos
The QA reviewer may run `npm run video -- check|snap problems/<slug>` (they only write generated
files) and writes its findings to `REVIEW.md`. This overrides QA-BRIEF's "read only, no npm" line.
Never `render`, never git.
