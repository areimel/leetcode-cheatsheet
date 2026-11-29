# Brief: writing a video's story (script + spec)

You write the plan for one explainer video; a builder agent then animates it. You do not
write scene HTML and you do not run `voice`, `check` or `render`.

## Read first
1. `CLAUDE.md` § "Video explainers", then `videos/_kit/KIT.md`.
2. The reference video, complete: `videos/linked-list/script.json`, `STORYLINES.md`, `SPEC.md`,
   and skim `compositions/dummy.html` to see what one scene costs to build.
3. The article the video is for: `src/content/docs/patterns/<slug>/index.md` (and the problem
   articles it links, for a worked example). **Every claim, value and step must come from it.**
   Check each step of your worked example by hand; a wrong diagram is worse than none.
4. `~/.claude/skills/hyperframes/references/types/explainer.md` and `story.md` §1, §6, §8.

## The film shape (fixed for the series)
`hook` (no card) → three chapter scenes, each with a card (I, II, III) → `recap` (no card).
40-55 s, 90-110 spoken words in 12-16 lines, each line ≤ 12 words and one idea.
- **Hook:** frame 0 already shows the structure. State what makes this pattern different or
  what brute force wastes, show it failing or costing, then promise the three moves/ideas.
- **Chapters:** the three "When to reach for it" signals or the three parts of the template,
  whichever teaches better. One worked example (same small input) travels through all of them.
- **Recap:** the three names as rows, then one line to remember (`caption: false` on recap
  lines, because the scene prints the words).
Spoken lines are plain speech: write `say` when text has symbols ("O(n)" → "O of n",
"dummy.next" → "dummy dot next"). No "unlock", "seamless", "in seconds". First line is never "Introducing".

## Pictures you may ask for
Kit pieces (the builder gets exact APIs): linked list rows and pointer tags; array rows of cells
with index numbers, a sliding window frame, a stack tray with push/pop, a small key→value hash
table; binary trees from level-order arrays, general graphs (directed or not), tries, a ring
token for "current node"; 2-D grids/tables with row and column labels, a cell cursor and
"comes from" arrows; an interval timeline with bars on lanes; code plaques (1-2 short lines),
red strike-through, stamps, inked (coloured) cells/nodes, chapter chips.
Frame is vertical 1080x1920: a row holds at most ~8 cells of 110 px (more if smaller, min 80 px);
a tree at most 4 levels; a grid at most ~7 columns. Diagram zone is y 420-1180. Grounds:
`paper` for hook and recap, then pick from `night`, `dawn`, `dusk` for the chapters (vary them).

## Write three files in `videos/<slug>/`
1. `script.json` — schema in KIT.md. `seal`: one kanji that means the structure or idea
   (linked list uses 鎖 "chain"); pick a common, unambiguous character and say its meaning in
   STORYLINES.md. Cards: I `#d9776a`, II `#6fb0a2`, III `#d7a03a`; `sub` is "<pattern>, move one|two|three"
   (or "idea"/"step" if that reads better). Use `after` where the picture needs time to act.
2. `STORYLINES.md` — the picked storyline and two alternatives, 2-3 lines each (see linked-list).
3. `SPEC.md` — same blocks as linked-list's. LOOK is "the kit" plus anything specific. The SHOTS
   block is the builder's instructions, so make it exact, **one entry per narration line**:
   which kit pieces exist at scene start (with the actual values), what moves on this line, what
   colour, what text appears, and the end state. Name positions by index/key ("tag `lo` on cell 0").
   One hero move per line; nothing appears before it is named. Give QA: 5-6 timestamps-by-line
   ("end of speeds line 2") and what each must show.

## Report back
Per video: the 3 files written, word count and line count, the worked example with each step's
values (so the lead can re-verify), the kanji and its meaning, any kit piece you needed that is
not in the list above, and anything you were unsure about.
