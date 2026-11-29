/* Two Sum: the picture shared by partner, walk and trap (nums row, wants row, seen map, tag i). */
LC.twoSum = {
  NUMS: [11, 15, 2, 7], WANTS: ['-2', '-6', 7, 2],
  SIZE: 170, X: 346,                 // rows hug the right edge; label on the left, map and plaques below
  MAP: { x: 54, y: 880, keyWidth: 190, valWidth: 190 },
  OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  RED: { bg: LC.C.red, fg: LC.C.paper }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  /**
   * o: { values, label, size, x, y, wants: true | 'teal' | 'one', seen: rows, tag: true }. Returns { nums, wants?, seen?, i? }.
   * Everything is visible; hide what enters later.
   */
  css() {
    if (document.getElementById('ts-css')) return;
    const s = document.createElement('style');
    s.id = 'ts-css';
    s.textContent = '.ts-q { left: 470px; top: 1000px; width: 556px; height: 86px; box-sizing: border-box; font-size: 42px; display: flex; align-items: center; justify-content: center; }'
      + ' .ts-ans { left: 600px; top: 1110px; font-size: 64px; }';
    document.head.appendChild(s);
  },
  setup(stage, id, o = {}) {
    const T = LC.twoSum, R = {};
    T.css();
    const size = o.size || T.SIZE, x = o.x ?? T.X, y = o.y ?? 440;
    R.nums = LC.cells(stage, { id: id + '-nums', values: o.values || T.NUMS, x, y, size, label: o.label || 'nums<br/>target 9' });
    R.nums.label.style.top = y + size / 2 - 40 + 'px';
    if (o.wants === 'one') {  // only the partner of the number at index 2 (value 7)
      R.wants = LC.cells(stage, { id: id + '-wants', values: [7], x: T.X + 2 * T.SIZE, y: 690, size: T.SIZE, index: false, label: '9 − num' });
      R.wants.label.style.top = 690 + T.SIZE / 2 - 20 + 'px';
    } else if (o.wants) {
      R.wants = LC.cells(stage, { id: id + '-wants', values: T.WANTS, x: T.X, y: 690, size: T.SIZE, index: false, label: '9 − num' });
      if (o.wants === 'teal') gsap.set(R.wants.cells, { backgroundColor: LC.C.teal });
    }
    if (o.seen) R.seen = LC.map(stage, { id: id + '-seen', rows: o.seen, title: 'seen', ...T.MAP });
    if (o.tag) R.i = LC.tag(stage, R.nums, { id: id + '-i', text: 'i', color: LC.C.indigo, at: o.tagAt || 0 });
    return R;
  },
};
