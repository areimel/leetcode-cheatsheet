# Extras (`js/10-motion.js` swap, `js/24-extras.js`)

Builders only create DOM at build time; the motion functions only add tweens. All seek-safe.
Demo: `videos/demo-extras/` (throwaway; contact sheet in `docs/demo-extras.jpg`).

## LC.swap(tl, el, value, t, { dur=0.22, mode='drop', cls='lc-swap', style? }) -> tl
Changes any element's text. At build time it appends a new absolutely-centred `<span>` (the element's existing
content becomes the first span); at `t` the old span fades out and the new one fades in. Never rewrites textContent
at runtime, so scrubbing backwards is exact. Call in time order per element. `el` needs a size (a tile, plaque, chip);
a static element is made `position: relative`. Because the spans are absolute, a box sized only by its text
collapses after the first swap: give a plaque an explicit `width` and `height` (or line-height) before swapping it. `mode: 'pop'` scales the new text in instead of dropping it. `style`
is CSS for the span (`{ fontSize: '40px' }`). `LC.setCell` and `LC.setGrid` are this function.
```js
LC.swap(tl, '#s-count', 3, c.t(1));      // count tile 2 -> 3
```

## LC.arc(stage, { id, from, to, height=90, color, width=5, head=true }) -> el
Curved "comes from" arrow. `from`/`to` are `{x, y}` stage px. A quadratic curve bulging upward by `height` (apex distance
from the chord; negative = downward) with an open arrowhead at `to` (`head: false` for none). `color` defaults to
`var(--lc-line)`. Hidden at build time; the path has `pathLength=1` and its dasharray set at build time.
`LC.out(tl, arc, t)` fades it (the element is a stage-sized wrapper).

## LC.arcDraw(tl, arc, t, { dur=0.45 })
Draws the curve with a stroke-dashoffset `fromTo`; the arrowhead fades in over the last moments.
```js
const a = LC.arc(S, { id: 's-a', from: { x: best.cx(2), y: 860 }, to: { x: best.cx(3) - 16, y: 860 }, height: 62, color: LC.C.teal });
LC.arcDraw(tl, a, c.t(0) + 0.7, { dur: 0.35 });
```

## LC.bars(stage, { id, values, x?, baseY, width=860, maxHeight=380, gap=0, labels=true }) -> B
Bar chart row: ink-bordered paper bars (`.lc-cell`), height proportional to value (the tallest is `maxHeight` px),
bottom-aligned on `baseY`, value printed under each bar. `width` is the total span (centred unless `x`). `gap: 0` joins
bars with a shared 5px border. `labels: false` omits the value labels.
Returns `{ bars[], labelEls[], n, pitch, barW, unit, values, cx(i), tx(i), top(i), baseY, y, size, all() }`.
`unit` = px per value 1 (`maxHeight / max`). `B` works with `LC.tag` / `LC.hop`: `y` and `size` are set so an `up` tag
sits above the tallest bar and a `down` tag below the value labels.
```js
const B = LC.bars(S, { id: 's-b', values: [1, 8, 6, 2, 5, 4, 8, 3, 7], baseY: 860, maxHeight: 288 });  // 36 px per unit
LC.tag(S, B, { id: 's-l', text: 'left', at: 1 });  LC.tag(S, B, { id: 's-r', text: 'right', dir: 'down', at: 8 });
```

## LC.water(stage, B, { id, color=teal }) -> el, LC.waterTo(tl, W, i, j, t, { dur=0.4 })
`water` is a flat rectangle, created hidden (create it after the bars so it sits on top). `waterTo` spans it from bar
`i` to bar `j` (centre to centre) at height `min(values[i], values[j])`, fading it in to 60%; call it again to move or
resize. Transforms only (`x`, `scaleX`, `scaleY`; origin bottom-left). Fade it out with `tl.to(W, { autoAlpha: 0 }, t)`.
```js
const W = LC.water(S, B, { id: 's-w' });  LC.waterTo(tl, W, 1, 8, c.t(1));  LC.waterTo(tl, W, 1, 7, c.t(2));
```
