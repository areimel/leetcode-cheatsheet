# Top K Frequent Elements: review

Calls: no nums row in chapter I (map + buckets fill the zone); buckets size 134 spans the width;
chapter III uses two separate rows (2 and 3 cells, same x) with a dashed outline for the missing
slot, because a 3-cell row cannot show a square-ended 2-cell row. Hook chips are I and II only
("two ideas"). Pre-filled count map is written at build time in `lib.js` (no tween).

Measured: `check` 0 errors; voice 107 words, 16 lines, 57.98 s (over the 55 s target).
Looked at: beats sheet, phone not opened, six QA frames (5.4, 20.6, 26.2, 32.3, 41.5, 57.5 s).
Fixed after first snap: count map text invisible in chapter I (opacity), walk plaque clipped on the right.
Weakest shot: hook below y 1100 is empty; the recap seal overlaps the title area slightly (by design, on the sun).
Warnings kept: outside_safe_zone only.

## Polish pass
Scene `index` renamed `count`. Duration 57.98 -> 55.08 s (afters trimmed, chapter lead 0.7 / tail 0.5; one voice run; poster 31.5).
Recap now ends with a `top 2 → [1, 2]` plaque under the nums row. Offsets over 1.2 s pulled in (count buckets drop +1.0, extra rows +1.0, strike +2.0, cell +0.9).
Hook enlarged (nums 160, map 240 wide). Looked at: beats and phone sheets, a final frame at 54.6 s. Hook between y 1100 and the caption stays empty. Check: 0 errors.
