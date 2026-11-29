# Intervals: review

- **Calls made:** story from STORYLINES.md/SPEC.md unchanged (script.json only got `poster: 46`, the "2 rooms" stamp). Timeline x(t) = 90 + 50 t, axis at y 1080, lanes at y 560/660/760/860, result lane y 980. Worked example: input [8,10] [1,3] [15,18] [2,6]; sweep counts 1,2,1,0,1,0,1,0.
- **Built locally (kit needs):** (1) vertical sweep rule with a count tile riding on it (tile number cross-fades stacked spans, seek-safe); (2) `+1`/`-1` event flags on the axis (crowd, recap mini); (3) overlap strip / peak column as plain rectangles; (4) tags on bars use `LC.tag` with a fake row object. A kit `LC.sweep` and `LC.flag` would serve Meeting Rooms II and similar.
- **Measured:** `check` 0 errors, 37 warnings. Narration 57.5 s (above the 40-55 s target, under the 70 s music limit). Bars are placed with fractional lane rows so the kit's `rowY` lands on the spec's y values.
- **Looked at:** beats sheet, seam sheets listed by `snap --review`, and QA frames at 0.1, 6.5, 17.3, 21, 32, 39.6, 55 s. Not played at full speed.
- **Warnings kept:** `outside_safe_zone` (expected; right-edge 15-18 bars and flags, left-edge recap text). Four `contrast_aa_failure` in sort.html: false positives, the bar labels are dark ink on cream bars but the checker samples the night ground behind the bar's separate label layer.
- **Facts:** all match the article (`next.start <= cur.end`, max extend, +1/-1 sweep, peak 2). Bar labels use "1–3" (not "[1, 3]") so short bars fit.
- **Weakest shot:** hook h1, the six links cross bars and the strike sits on a lane of labels, so it reads busy; and the diagram sits in the upper-middle with a big empty band between lanes and caption on the crowd scene.

## Second pass (phone legibility)
- **Bars:** `LC.intervals` has no bar-height option (`H = 64` is hard-coded inside; `rowGap` and `ticks` exist but not `height`). Each scene rebuilds its bars 90 px tall locally: sets `--bh` on the bar and re-fits the stretchable middle and right cap (`mkBar`), and a small local `move` replaces `barTo` where bars move (sort, merge). Needed kit option: `height`. Labels 40 px (inset 14 px so "8–10" fits the 102 px bar), tick numbers 38 px, lanes 110 px apart from y 520, axis at y 1105, result lane y 985. Timeline now x(t) = 70 + 51.1 t.
- **Night scene:** bar body forced to full opacity so bars are cream with ink text; colour only as the inked left edge.
- **Crowd:** flags 48 x 52 px with 34 px text (their width is capped by the 51 px spacing of the t = 1 and 2 starts), count tile 110 px, stamp 56 px, sweep rule from y 495 to the axis; the flags fill the band under the lanes.
- **Hook:** n² plaque moved to x 860, y 440 (sun no longer in the way). **Recap:** minis scaled 1.5x (CSS scale), names 60 px.
- **Measured vs looked at:** sizes come from the code values above; I looked at the beats and phone sheets (`snapshots/25848fe0-.../review-phone.jpg` and `snapshots/560ab794-.../review-beats.jpg`), not a full-speed playback. The phone sheet was viewed for the first of the two re-snaps only.
- **Still weak:** the cur/next tags and the 2 <= 3 plaque were not re-snapped at full size after the move to 90 px lanes.
