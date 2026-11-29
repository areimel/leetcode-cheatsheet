# Video explainers for the LeetCode Study Guide

## Context

The study guide is text and code only. We want a ~30-60 s explainer video on each of the
14 pattern overview pages now, and on each of the 50 problem pages later. All videos must
share one theme and one set of reusable Hyperframes assets, so they look like a series
and each new video is cheap to make.

Decisions made with Alec:

| Topic | Decision |
|---|---|
| Look | Woodblock look of the reference (`gps-explainer-v1.mp4`): paper, ink outlines, red seal, chapter cards, caption plaques. On screen are the **real data structures** (nodes, arrows, pointers, one short code line), not story metaphors. |
| Shape | Vertical 1080x1920, 30 fps, 40-55 s (same as the reference). |
| Sound | Narration + music + captions. Voice: local Kokoro (`npx hyperframes tts`, free). Music: one bed from the HeyGen catalog, shared by all videos. **Needs Alec to run `! npx hyperframes auth login` once** (currently not signed in). |
| Delivery | Player embedded on the page; web-compressed MP4 + poster committed in `public/videos/`. |
| Architecture | Shared kit + thin per-video folders (below). |
| Pilot story | "Three moves, one chain": hook, three chapter cards, recap card. This is the template for all pattern videos. |

Order of work: build kit + Linked List pilot → **stop for Alec's review** → apply feedback
→ wave of parallel subagents for the other 13 overviews. Problem videos are a later session.

## Architecture

```
videos/
  _kit/                    single source of truth, never copied by hand
    theme.css              palette + font variables, paper ground, ink line weights,
                           .lc-plaque .lc-seal .lc-node .lc-arrow .lc-tag .lc-cell .lc-code
    kit.js                 window.LC motion helpers: pop, draw (stroke-on), moveTo,
                           flipArrow, ink (highlight), strike, captions(tl, cues)
    scenes/                shared sub-compositions driven by data-variable-values:
                           title.html, chapter-card.html, recap.html, captions.html
    assets/                paper texture, fonts (if not bundled), music bed, 2-3 sfx
    KIT.md                 one-page reference: every class, helper and scene variable
  _template/               what `video new` copies: index.html, script.json, one example scene
  <slug>/                  one Hyperframes project per video (linked-list, trees, ...)
    script.json            title, chapters, narration lines (the only copy text)
    index.html             mounts kit scenes + own scenes, audio tracks
    compositions/*.html    3-4 diagram scenes: the only unique code per video
    SPEC.md                look/shot numbers per hyperframes spec.md (LOOK copied from kit)
    cues.json              generated: per-line audio file, start, end, word timings
scripts/video.mjs          new | sync | voice | check | render   (+ scripts/video/*.mjs if >300 lines)
public/videos/<slug>.mp4, <slug>.jpg
src/components/VideoExplainer.astro
```

- **Kit delivery:** `video sync <slug>` copies `_kit` into the project (`kit/`,
  `compositions/kit/`, `assets/kit/`), all gitignored. Copy, not symlink or `../`, because
  Hyperframes requires `assets/...` paths and its own project root. `voice`, `check` and
  `render` call `sync` first, so a kit change reaches every video on its next render.
- **Narration is data-driven:** `video voice <slug>` reads `script.json`, runs Kokoro per
  line (one fixed voice for the series), transcribes for word timings, writes `cues.json`.
  `captions.html` and each scene read cue times from it, so pictures land on the words and
  nobody hand-types timings.
- **Diagrams are hand-written HTML/SVG** using kit classes, animated with `LC.*` helpers.
  Timed elements stay in HTML (Studio-editable); helpers only add tweens.
- **Render:** `video render <slug>` = sync → `hyperframes check` → render → ffmpeg compress
  (H.264, faststart, target ≤ 8 MB) + poster frame → `public/videos/`.
- **Site:** `VideoExplainer.astro` (poster, `preload="none"`, max-height so the tall
  player doesn't push the article down, Starlight CSS variables). Mounted from the existing
  `src/components/PageTitle.astro` override whenever `public/videos/<id>.mp4` exists
  (pattern slug for overviews, problem slug later). No per-page edits.
- **Rule of three:** anything a third video needs (a new primitive, a motion) moves into
  `_kit`; subagents report the need, the lead adds it. Files stay under 300 lines.

## Pilot: Linked List ("Three moves, one chain")

Source of every claim: `src/content/docs/patterns/linked-list/index.md`. One list
`1→2→3→4→5` travels through the whole film. ~110 spoken words.

| Beat | ~Time | Picture |
|---|---|---|
| Hook | 0-7 s | The chain is drawn node by node; an index `[3]` is tried and struck through. "No index. You can only walk." |
| Bridge | 7-10 s | "Three moves solve almost all of it." |
| I · The Dummy Head | 10-22 s | A blank node is placed before the head; removing node 1 is no longer a special case; `return dummy.next`. |
| II · Two Speeds | 22-35 s | Slow and fast tags walk the chain; fast hits the end, slow sits on the middle (3). |
| III · The Flip | 35-48 s | Save `next`, then each arrow turns around while walking forward; the chain reads 5→1. |
| Recap | 48-55 s | Three thumbnails, "Three moves, one chain", seal lands. |

Follows the Hyperframes loop: `STORYLINES.md` (the three considered) → `SPEC.md` →
build → `check` → `snapshot --review` → `REVIEW.md` → Studio preview → render.

## Steps and commits

Design doc first (`docs/superpowers/specs/2026-11-28-video-explainers-design.md`), then:

1. `docs:` design spec for video explainers
2. `chore:` scaffold `videos/`, gitignore synced kit + render scratch; 20-minute spike confirming a scene can load the synced `theme.css`/`kit.js` (fallback: inline them at sync time)
3. `feat:` kit theme (palette, paper, plaque, seal, node, arrow, tag, code)
4. `feat:` kit motion helpers (`kit.js`) + `KIT.md`
5. `feat:` kit shared scenes (title, chapter card, recap, captions)
6. `feat:` `scripts/video.mjs` (new, sync, voice, check, render) + npm script `video`
7. `content:` linked-list script, storylines and spec
8. `feat:` linked-list scenes (hook, dummy head, two speeds, flip)
9. `feat:` narration, captions, music bed and sfx for the pilot
10. `feat:` `VideoExplainer` component + PageTitle hook; pilot MP4 and poster
11. `docs:` Video contract section in `CLAUDE.md` (subagent rules for videos)
— **stop: Alec reviews the pilot** —
12. `fix:` pilot feedback applied to kit and linked-list
13. `feat:` kit primitives for the other patterns (array/window/stack cells, tree/graph/trie nodes, grid, interval bars, heap)
14-17. `content:` overview videos in four batches (3-4 patterns each)
18. `fix:` cross-video consistency pass; `check-content` warns on a pattern without a video

## Subagent wave (after pilot approval, ≤ 45 agents)

Each agent owns named files only, never runs git, never edits `_kit`, `scripts/` or
`CLAUDE.md`; reports files written, pasted check output, and doubts.

| Stage | Agents | Model | Job |
|---|---|---|---|
| A. Kit primitives | 3 | Sonnet | One primitive family each (linear cells; node-edge structures; grid + intervals + heap), each with a demo snapshot. Lead merges and commits before stage B. |
| B. Story teams | 4 | Opus | Each takes 3-4 patterns: writes `script.json`, `STORYLINES.md`, `SPEC.md` shot list from the pattern's `index.md`, checks every claim against it. |
| C. Builders | 13 | Sonnet | One video each, own folder: scenes from the spec using kit only, `video voice`, `video check`, snapshots, `REVIEW.md`. No final renders. |
| D. Mechanical QA | 13 | Haiku | One video each: word count and line lengths, cue/caption alignment, lint output clean, facts match `index.md`, banned-defaults checklist. |
| E. Fixers | up to 6 | Sonnet | Only for videos that fail D or the lead's visual review. |

Lead (me): todo list tracking every video through A-E, visual review of every snapshot
sheet, final renders run 2-3 at a time (13 parallel renders would starve the machine),
all commits.

## Verification

- `npm run video -- check linked-list`: `hyperframes check` with zero errors.
- Snapshot review sheet looked at frame by frame against `SPEC.md` QA lines; `REVIEW.md` written.
- `npx hyperframes audio public/videos/linked-list.mp4 --json`: narration present, loudness about -16 to -14 LUFS.
- `ffprobe`: 1080x1920, 30 fps, 40-55 s, ≤ 8 MB.
- `npm run build` passes; `npm run dev` and open `/patterns/linked-list/` in the browser: player shows poster, plays, works in light and dark; a page without a video shows nothing.
- `npm run verify` and `npm run check-content` still pass (no solution or article changes).
