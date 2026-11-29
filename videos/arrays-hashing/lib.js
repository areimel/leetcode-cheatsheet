/* Arrays & Hashing: the Two Sum picture (nums, wants, seen) shared by hook, key, ask and record. */
LC.ah = {
  NUMS: [3, 2, 4], WANTS: [3, 4, 2],
  SIZE: 190, X: 460,                 // the rows hug the right edge; plaques live in the left column
  OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  RED: { bg: LC.C.red, fg: LC.C.paper }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  /**
   * Build the pieces a scene needs. o: { wants: true | 'teal', seen: true, tag: true }.
   * Returns { nums, wants?, seen?, i? }. Everything is visible; hide what enters later.
   */
  setup(stage, id, o = {}) {
    const A = LC.ah, R = {};
    if (!document.getElementById('ah-css')) {
      const s = document.createElement('style');
      s.id = 'ah-css';
      s.textContent = '.ah-q { left: 54px; top: 1015px; font-size: 40px; } .ah-mid { left: 0; right: 0; margin: 0 auto; width: fit-content; }';
      document.head.appendChild(s);
    }
    R.nums = LC.cells(stage, { id: id + '-nums', values: A.NUMS, x: A.X, y: 470, size: A.SIZE, label: 'nums<br/>target 6' });
    R.nums.label.style.top = R.nums.y + A.SIZE / 2 - 40 + 'px';
    if (o.wants) {
      R.wants = LC.cells(stage, { id: id + '-wants', values: A.WANTS, x: A.X, y: 735, size: A.SIZE, index: false, label: '6 − num' });
      if (o.wants === 'teal') gsap.set(R.wants.cells, { backgroundColor: LC.C.teal });
    }
    if (o.seen) R.seen = LC.map(stage, { id: id + '-seen', x: 440, y: 945, rows: 2, keyWidth: 290, valWidth: 290, title: 'seen' });
    if (o.tag) R.i = LC.tag(stage, R.nums, { id: id + '-i', text: 'i', color: LC.C.indigo, at: 0 });
    return R;
  },
};
