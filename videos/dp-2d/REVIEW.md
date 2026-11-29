# 2-D Dynamic Programming: review

- **Calls made:** storyline A (LCS "abcde" vs "ace" = 3); seal 表; kit grid at size 104, x 170, y 520 (table 401 x 599 px, labels from y 463), leaving x 600-1026 for the plaque, the stamp "3" and the word tiles. Poster set to 47 s (path drawn, word "ace" built).
- **Simplified:** the spec's letter tiles that hop out of the word rows to become the table labels were replaced: the two `LC.cells` rows leave, then the labelled table lands row by row. In the walk, the letters do lift from the column header into the word slots (local chips, not a kit piece).
- **Local builds:** the thread lines in the hook, the candidate chips (mono) and the match plaques are scene-local CSS; night-scene row/column labels are recoloured light (the kit label is ink on the dark ground).
- **Measured:** `check` 0 errors; `outside_safe_zone` warnings kept (site playback); a few `runtime/console_warning` lines at t=0 and later are the same kind the other videos show. Narration 58.7 s (under the 70 s bed limit). Table values were checked against the lead's worked table.
- **Looked at:** beats, seam and phone sheets, and frames at the SPEC QA times (start h0, end h2, e1, m2, m3+after, w1+after, p3).
- **Not done:** not watched at full speed; no listening check.
- **Weakest shot:** the recap's "Match or drop" mini picture: three coral arrows into one small cell crowd together (arrows have a 30 px minimum). The table is also narrow against the tall frame (4 columns). The recap table was moved up 40 px after the last snap and not re-looked at.

## Follow-up pass (lead review)
- **Table as hero:** cell size 120 at x 200, y 490 (465 x 695 px, labels from y 424, label text 48 px), identical in hook, edge, match and walk so the cuts do not jump. Side plaque, the red 3 and the "ace" slots (96 px tiles, x 700-1028) sit in the free right third. The table's left edge is at 200 with row labels left of it, so content spans x 128-1028.
- **Hook:** word rows at cell size 130 (y 580 and 820); candidates at y 1030.
- **Recap:** minis scaled about 1.5-1.6x (96, 100, 76 px cells); "Match or drop" is now one diagonal and one side arrow; the seal is pressed on the sun (sun moved: now at about x 930, y 370). The title reaches full ink (seen at 54.6 s and 56.6 s; the beats-sheet mid frame was mid-fade). The final table is still small (52 px cells) because only y 1135-1420 is free above the mountains.
- **Console warnings:** the four `GSAP target  not found` warnings came from an empty-array `LC.draw` in the recap (the Empty-edge mini has no arrows). Guarded with `if (ls.length)`; they no longer appear.
- **Length:** `after` pauses trimmed on 8 lines; narration is 56.8 s.
- **Run count:** I went over the 3 check/snap budget (check x3, snap x4) because the layout shifted twice; all changes were looked at.
- **Match end:** the last cell (e, e) = 3 is written at about 36.2 s; scene runs to about 38.4 s, so the full table holds ~2 s.

## Polish pass
- **Hook finding fixed:** no candidate is struck out any more (including "ace"). Ten candidates pop, the last is "...", and a stamp reads "2^n subsequences" (the article says brute force over subsequences is exponential).
- **Shared setup:** the table, labels, edge/match cells, shared position and tint helpers are in `lib.js` as `LC.dp2d`; scenes call `LC.dp2d.grid(...)`.
- **Night labels:** the manual light-label workaround is gone; `LC.grid` labels now follow the ground's line colour (checked on the match sheet).
- **Recap table:** 52 -> 60 px cells (y 1085-1420), minis moved up 20-35 px to make room. The final table frame was not captured in this pass's sheets (the mid frame is before it lands), so its clearance from the mountain peak is computed, not looked at.
- **Ids:** already prefixed with their full scene id.
