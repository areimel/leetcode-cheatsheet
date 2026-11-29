# Video kit

Shared theme and code for every explainer video. One Hyperframes project per video in
`videos/<slug>/`, where `<slug>` is a pattern slug or `problems/<problem slug>`; everything reusable lives here. Reference video: `videos/linked-list/`.

## Workflow

```
npm run video -- new <slug>         # copy videos/_template
# write script.json, then compositions/<scene-id>.html for every scene
npm run video -- voice <slug>       # narrate → assets/narration.mp3 + cues.json, then build
npm run video -- check <slug>       # must print "0 errors"
npm run video -- snap <slug> --review        # or: --at 3,9.5,14
npm run video -- render <slug>      # → public/videos/<slug>.mp4 + .jpg (lead only)
```

Generated and gitignored, never edit: `index.html`, `kit/`, `assets/kit/`, `compositions/kit/`.
Committed per video: `script.json`, `cues.json`, `assets/narration.mp3`, `compositions/*.html`,
`STORYLINES.md`, `SPEC.md`, `REVIEW.md`. Re-run `voice` after any change to script lines.
The 31-ish `outside_safe_zone` warnings (TikTok/Reels UI) are expected: these play on the docs site.

## script.json

| Field | Meaning |
|---|---|
| `seal` | One kanji for the red seal (linked list: 鎖 chain). |
| `poster` | Second used for the poster frame. |
| `voice`, `speed` | Kokoro voice (default `bm_george`, 1). Do not change: one voice for the series. |
| `scenes[].id` | Also the file name `compositions/<id>.html`, the root's `data-composition-id` and the timeline key. |
| `scenes[].card` | Optional chapter card: `{ numeral, title, sub, color }`. Colours: I `#d9776a`, II `#6fb0a2`, III `#d7a03a`, IV `#9b88c2`. |
| `scenes[].lead`, `tail` | Silence before the first / after the last line (defaults 0.9 / 0.7 s). |
| `lines[].text` | Spoken line and caption. ≤ 12 words. `say` overrides the spoken text (`"dummy dot next"`). |
| `lines[].after` | Extra silence after the line, for action the viewer must watch. |
| `musicVolume` | Bed level under the voice (default 0.4). The bed is `_kit/assets/music.mp3` (75 s; keep videos under 70 s). |
| `lines[].caption: false` | No caption plaque (when the scene itself prints the words). |

Film shape: `hook` (no card) → 3 chapter scenes with cards → `recap` (no card). 40-55 s, 90-110 words.

## Frame (1080x1920)

| Zone | y |
|---|---|
| Chapter card (generated) | 118-240 |
| Diagram | 420-1180 (main row at y = 740) |
| Caption plaque (generated) | 1236-1400 |
| Scenery | below 1420 and above 520 at the sides |

Keep x inside 54-1026.

## CSS pieces (`css/pieces.css`)

`.lc-ground` + `.lc-stage` (scene skeleton) · `.lc-node` (`--s` size, `.lc-node--dummy`) · `.lc-arrow` ·
`.lc-null` · `.lc-tag` (`--up`/`--down`, `--light`, `--c` colour) · `.lc-plaque` · `.lc-seal` (`--small`) ·
`.lc-chip` (`--c`) · `.lc-code` (`<em>` highlights) · `.lc-stamp` · `.lc-title`.
Colours: `var(--lc-ink | paper | paper-hi | indigo | sky | red | coral | teal | ochre | lavender | green)`,
in JS `LC.C.<name>`. Fonts: `var(--lc-serif)` EB Garamond, `var(--lc-mono)` IBM Plex Mono.

## JS helpers (`js/*.js`, all on `window.LC`)

| Helper | Use |
|---|---|
| `LC.scene(id)` → `c` | `c.t(i)` / `c.end(i)` start/end of narration line i in scene time; `c.dur`. Time every move from these. |
| `LC.backdrop(ground, kind)` | Scenery + paper fibre. `paper`, `night` (light lines), `dawn`, `dusk`. |
| `LC.screen(tl, ground, { from })` | Sliding-screen entrance over the previous scene. Every scene but the first. Vary `from`. |
| `LC.list(stage, { id, values, y, dummy, nulls, size, gap, x })` | Linked list row. Returns `nodes`, `arrows`, `nullL/R`, `cx(i)`, `tx(i)`, `pitch`, `size`. |
| `LC.tag(stage, row, { id, text, color, dir, at, light })` | Pointer tag on a row; move with `LC.hop(tl, tag, row.tx(i), t)`. |
| `LC.pop` `LC.stamp` `LC.draw` `LC.blurIn` `LC.show` | Entrances: paper piece, pressed seal, ink line, text, plain fade. |
| `LC.out` `LC.hide` | Exit; hide before a later entrance. |
| `LC.hop` `LC.slide` `LC.swing` | Move to absolute x along an arc; slide; half-turn an arrow about a node. |
| `LC.ink` `LC.strike` | Flood a tile with colour; red brush stroke through something wrong. |
| `LC.el` `LC.$` `LC.rng(seed)` | DOM helpers; seeded random (never `Math.random`). `LC.el(tag, cls, parent, html, style)`: the last argument is CSS only, so `{ id }` there is silently ignored; set `el.id = ...` on the result. |

Signature is always `(tl, target, time, options)`.

## More pieces (read the one your video needs)

| Reference | Pieces |
|---|---|
| `docs/cells.md` | `LC.cells` array row (works with `LC.tag`/`LC.hop`), `LC.setCell`, `LC.window`/`windowTo`/`windowSet`, `LC.stack` push/pop, `LC.map` put/hit |
| `docs/graph.md` | `LC.tree` (level-order array), `LC.graph`, `LC.trie`, `LC.token`/`tokenTo`, `LC.label` |
| `docs/grid.md` | `LC.grid`, `LC.setGrid`, `LC.cursor`/`cursorTo`, `LC.link`, `LC.intervals` with `bar`/`barTo` |
| `docs/extras.md` | `LC.swap` (any text change), `LC.arc`/`arcDraw` (curved "comes from" arrow), `LC.bars` + `LC.water`/`waterTo` (bar chart row with water) |
| `docs/STORY-BRIEF.md`, `docs/BUILD-BRIEF.md` | Briefs for the agents that write and build a video |
| `docs/PROBLEM-BRIEF.md` | Addendum for problem videos (source article, film shape, look) |

## Rules

- A scene file is `<template>` → `<style>` (root styled as `#root`) → root div → `<script>`; ids prefixed with the scene id.
- Use `fromTo` (the helpers do) or `to` with absolute values; never `from`, never `repeat: -1`, no timers, no `Math.random`.
- One hero move per narration line, started on its cue. Nothing on screen before it is named, except frame 0 of the hook, which already shows the subject.
- Setup that two or more scenes of ONE video share (its worked example's diagram, a local helper) goes in `videos/<slug>/lib.js`, written once as `LC.<slug-in-camelCase> = { ... }`; the build appends it to the kit script. Never paste the same helper into several scenes.
- A new primitive or motion that a second video would also need goes in the kit, not in the scene or `lib.js`. Subagents: report the need to the lead, do not edit `_kit`.
