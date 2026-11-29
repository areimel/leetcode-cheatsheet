# Linear structures (`js/21-cells.js`, `css/cells.css`)

Arrays, windows, stacks, hash maps. Builders only create DOM (at build time) and return handles;
motion functions only add tweens. Everything is seek-safe: no DOM is created while the timeline plays.
Demo: `videos/demo-cells/`.

## LC.cells(stage, { id, values, y, x?, size=110, gap=0, index=true, label? })
Joined paper cells (gap 0 shares borders, one row shadow; gap > 0 gives separate tiles). `values` may be strings.
Long arrays: pass a smaller `size` (text shrinks for 3+ characters). Index numbers sit under the left of each
cell so a `down` tag stem does not hit them. `label` goes left of the row (or above cell 0 when there is no room).
Returns `{ cells, indexEls, label, y, size, pitch, n, cx(i), tx(i), lx(i), all() }`; `lx` = left edge, `tx = cx - 70`.
Row-compatible with `LC.tag` / `LC.hop`:
```js
const row = LC.cells('#s-stage', { id: 's-row', values: [2, 1, 5], y: 740, label: 'nums' });
const r = LC.tag('#s-stage', row, { id: 's-r', text: 'R', at: 0 });  LC.hop(tl, r, row.tx(2), t);
```

## LC.setCell(tl, row, i, value, t, { dur=0.22 })
Cross-fades the old text out and a new text in. Each call appends a fresh span at build time and fades
(autoAlpha) the previous one, so seeking backwards is exact; rewriting textContent in a callback would not be.
Call in time order per cell. `LC.setCell(tl, row, 4, 9, c.t(2));` It is `LC.swap` (see `docs/extras.md`) on the cell.

## LC.window(stage, row, { id, from, to, color }) -> W
Coloured frame (two bars, two posts, light tint) around cells from..to inclusive. Starts hidden:
`LC.show(tl, W.el, t)`. Returns `{ el, bars, posts, tint, from, to, row }`.
`LC.windowTo(tl, W, from, to, t, { dur=0.45, ease })` moves/resizes it; bars and tint use `scaleX`, posts use `x`
(no width/left animation), so growing and shrinking both work. `LC.windowSet(W, from, to)` places it at build time.

## LC.stack(stage, { id, x?, y, size=110, capacity=5, label?, initial? }) -> S
`initial: [values]` (bottom first) builds the tray already holding those cells: resting and visible at t=0, no drop;
`push`/`pop` continue from there. `S.label` is the label element (undefined without `label`). Open tray; `y` is the top of the tray, `x` the left of the cells. Cells are created by `push` at build time.
- `S.push(tl, value, t, { color })` -> cell element; drops in from above and bounces to rest.
- `S.pop(tl, t)` -> cell element; top cell lifts out and fades.
- `S.top()` element (build-order state), `S.depth()`, `S.el`, `S.floorY`, `S.cx`.
Call push/pop in time order. Capacity overflow throws.

## LC.map(stage, { id, x, y, rows=4, keyWidth=170, valWidth=170, title? }) -> M
Key | value table, 96 px rows, all pre-created and empty. `x,y` = top-left (title above).
- `M.put(tl, key, value, t)` fills the next row (text sharpens in).
- `M.hit(tl, key, t, { color })` flashes the row ochre for ~1 s and pops it slightly. Throws if the key was never put.
Returns `{ rows:[{el,k,v,key}], put, hit, cx, el }`.
- To change a value already put (a "last seen" index moving on): `LC.swap(tl, M.rows[i].v, newValue, t)`.
