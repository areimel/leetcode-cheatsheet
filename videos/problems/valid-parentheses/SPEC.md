# Valid Parentheses: spec (as built)

Seal 対 (pair, match). 52.7 s, 16 lines, 92 words; narration is the clock (cues.json). Look: the kit.
Objects (lib.js `LC.vp`): `row` = LC.cells of the string "([)]" (y 450, label "string"); `tray` = LC.stack
(y 740, size 100, capacity 3, label "stack"); `ch` = red LC.tag on the row. Colours: ochre = opener pushed,
teal = read/counted, red = false/strike.
Grounds: hook paper, newest dawn, walk dusk, end night, recap paper.

- hook: row visible at 0; line 1 inks cells teal + count plaque, "invalid" stamp; line 2 strikes the plaque, chips I-III drop in the tray.
- newest: tray holds ( [; tag on ")"; arc from ")" to the top; "newest" plaque.
- walk: push ( then [; tag to ")"; pop, plaques "pop -> [" and ") needs ("; strike, stamp "false".
- end: row "((" pushed; "loop ends"; "return True" struck; "return not stack"; stamp "false".
- recap: three rows with mini pictures (tray, "( )" cells, empty tray), then "O(n) time, O(n) space." and the seal.
QA: 0.3 row + empty tray; 6 counts + stamp; 13 arc; 30.5 stamp false; 41.4 struck True + false; 52 recap.
