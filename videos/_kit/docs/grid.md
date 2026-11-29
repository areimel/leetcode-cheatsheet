# Grids and interval timelines (`js/23-grid.js`, `css/grid.css`)

Builders only create DOM and return handles; they never animate. All positions are absolute px in the
1080x1920 stage. Animate with the normal helpers (`LC.pop`, `LC.ink`, `LC.draw`, `LC.out`).
Demo: `videos/demo-grid/`.

## LC.grid(stage, o) -> G
`o`: `{ id, rows, cols, y, x?, size=120, values?, rowLabels?, colLabels?, labelColor? }`. `values` is a 2-D array, `null`/missing = empty.
Cells are cream tiles with 5px borders shared between neighbours; one hard shadow on the whole table. Centred in 1080 when `x` is omitted.
Returns `{ el, cell(r,c), cells[r][c], rows, cols, size, x, y, w, h, pos(r,c) -> {x,y} centre, rowLabelEls, colLabelEls, all() }`.
`all()` = table + labels (pass to `LC.pop`). Labels use `var(--lc-line)` (ink, light on `night`); `labelColor` overrides. Labels sit above columns / left of rows (empty string = no label).
```js
const g = LC.grid('#s-stage', { id: 's-g', rows: 4, cols: 5, y: 560, colLabels: ['', 'c', 'u'], rowLabels: ['', 'a'] });
LC.pop(tl, g.all(), 0.1);
LC.ink(tl, g.cell(1, 1), t, { bg: LC.C.teal, fg: LC.C.ink });
```

## LC.setGrid(tl, grid, r, c, value, t)
Writes or changes a cell's text at `t` (`null` clears). Seek-safe: each call adds one stacked `<span>` to the cell at build time;
the new span fades/scales in and the previous span fades out (`immediateRender:false`, absolute values). No DOM or
`textContent` changes happen inside timeline callbacks, so scrubbing backwards just restores the earlier span.

## LC.cursor(stage, grid, { id, color=red }) -> el, LC.cursorTo(tl, cursor, r, c, t, { dur=0.4 })
Thick coloured frame the size of one cell, hidden at cell (0,0). Show it with `LC.pop`, move it with `cursorTo` (x/y transforms).
```js
const cur = LC.cursor('#s-stage', g, { id: 's-cur' }); LC.pop(tl, cur, t); LC.cursorTo(tl, cur, 2, 3, t + 1);
```

## LC.link(stage, grid, { id, from:[r,c], to:[r,c], color=ink }) -> el
Short ink arrow from near the centre of `from` toward `to` (up, left, diagonal, any direction). Pre-rotated with
`gsap.set(rotation)`, origin `0 50%`. Reveal with `LC.draw(tl, link, t)`; hide with `LC.out`.

## LC.intervals(stage, o) -> I
`o`: `{ id, y, x=110, width=860, min, max, rows=1, ticks=true, rowGap=84, step=1, barHeight=64, labelSize=32 }`. `y` is the axis line; lanes sit above it.
`barHeight` sets bar height everywhere (lanes, caps, `barTo`, `bar.ink`); `labelSize` sets the bar label font size.
Returns `{ bars[], x(time) -> px, rowY(row) -> top px (row 0 nearest axis), barTo(), bar(), axisEls, all() }`.

### I.bar({ id?, start, end, row=0, y?, label?, color=paper-hi }) -> el
`y` = absolute top px, overrides `row` (any fractional `row` also works). Rounded 64px (`barHeight`) bar from start..end; label defaults to `[start, end]` (32px, left-aligned so overlapping bars keep labels apart).
Starts hidden: reveal with `LC.pop`. Bars have 82% opacity, so overlaps on one lane show both edges.
Extra props: `el.fill` (the three coloured parts), `el.ink(tl, t, { bg, fg, dur })` to flood the bar and recolour its label
(do not use `LC.ink` on the bar itself).

### I.barTo(tl, bar, { start, end, row | y, label? }, t, { dur=0.6 })
Moves/resizes with transforms only. A bar is a left cap, a middle with `scaleX`, and a right cap moved with `x`, inside one
element moved with `x`/`y`; `width` is never animated. `y` is an absolute top px (use instead of `row`). If `label` is given it cross-fades at mid-move.
```js
const iv = LC.intervals('#s-stage', { id: 's-iv', y: 1090, min: 0, max: 12, rows: 2 });
const a = iv.bar({ start: 1, end: 5, color: LC.C.teal }); LC.pop(tl, a, t);
iv.barTo(tl, a, { start: 1, end: 8, row: 0, label: '[1, 8]' }, t + 2);
```

Notes: keep text >= 28px; minimum bar length is its height (64px); `LC.pop` on the grid pops the whole table including shadow.
