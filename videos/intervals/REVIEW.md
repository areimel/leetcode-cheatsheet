# Intervals: review

- **Calls made:** story from STORYLINES.md/SPEC.md unchanged (script.json only got `poster: 46`, the "2 rooms" stamp). Timeline x(t) = 90 + 50 t, axis at y 1080, lanes at y 560/660/760/860, result lane y 980. Worked example: input [8,10] [1,3] [15,18] [2,6]; sweep counts 1,2,1,0,1,0,1,0.
- **Built locally (kit needs):** (1) vertical sweep rule with a count tile riding on it (tile number cross-fades stacked spans, seek-safe); (2) `+1`/`-1` event flags on the axis (crowd, recap mini); (3) overlap strip / peak column as plain rectangles; (4) tags on bars use `LC.tag` with a fake row object. A kit `LC.sweep` and `LC.flag` would serve Meeting Rooms II and similar.
- **Measured:** `check` 0 errors, 37 warnings. Narration 57.5 s (above the 40-55 s target, under the 70 s music limit). Bars are placed with fractional lane rows so the kit's `rowY` lands on the spec's y values.
- **Looked at:** beats sheet, seam sheets listed by `snap --review`, and QA frames at 0.1, 6.5, 17.3, 21, 32, 39.6, 55 s. Not played at full speed.
- **Warnings kept:** `outside_safe_zone` (expected; right-edge 15-18 bars and flags, left-edge recap text). Four `contrast_aa_failure` in sort.html: false positives, the bar labels are dark ink on cream bars but the checker samples the night ground behind the bar's separate label layer.
- **Facts:** all match the article (`next.start <= cur.end`, max extend, +1/-1 sweep, peak 2). Bar labels use "1–3" (not "[1, 3]") so short bars fit.
- **Weakest shot:** hook h1, the six links cross bars and the strike sits on a lane of labels, so it reads busy; and the diagram sits in the upper-middle with a big empty band between lanes and caption on the crowd scene.

## Second and third pass (phone legibility, polish)
- **Kit pieces now used:** `LC.intervals` `barHeight`/`labelSize`/absolute `y` on `bar`/`barTo` (the local 90 px bar rebuild and `move` helper are deleted) and `LC.swap` for the count tile. One local override remains, in `lib.js`: the bar-label inset is 14 px instead of `barHeight * 0.375`, so "8–10" fits the 107 px bar.
- **Shared setup:** `videos/intervals/lib.js` (`LC.ivx`: lane tops, spans, `make`, `lanes`, `flagRow`, shared CSS). Scenes dropped from 375 lines to about 300 plus 29 in `lib.js`.
- **Bar size, measured:** bars are 100 px tall = 5.2% of the 1920 px frame (on the sheets a bar is about 5% of a tile's height), labels 40 px, tick numbers 38 px. Lanes at y 440/574/708/842, result lane 976, axis 1105; timeline x(t) = 60 + 53.3 t spans x 60-1020. The diagram runs y 440-1160.
- **Night scene:** bars are full cream with ink text; colour only as inked state.
- **Crowd:** tile 110 px (via `LC.swap`), flags 48 x 52 px with 34 px text (width limited by the 53 px spacing of t = 1 and 2), stamp 56 px.
- **Sort tags and plaque:** looked at at 17.3 and 21 s. `cur`/`next` sit clear of the bars; the `next.start <= cur.end` plaque was touching the chapter card (the card really ends near y 300, not 240), so it moved right and down (centre x 660, top 332). That last move was not re-snapped.
- **Hook:** chips moved up to y 310 (above the lanes); n² plaque at x 860, y 440.
- **Contrast warnings:** four `contrast_aa_failure` in sort.html kept: the checker reads the night ground behind the cream bars.
- **Weakest shot:** the hook link web, and the recap minis, which are still small next to the diagram.
