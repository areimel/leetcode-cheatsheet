/* Product of Array Except Self: the [1, 2, 3, 4] picture and code plaques shared by every scene. */
LC.productExceptSelf = {
  NUMS: [1, 2, 3, 4], SIZE: 200, X: 226, NY: 500, RY: 760,   // rows hug the right edge; plaques live in the left column
  OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  RED: { bg: LC.C.red, fg: LC.C.paper }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  /** Build nums (+ result row, + tag i). o: { result: [values], tag: cell index }. Returns { nums, result?, i? }. */
  setup(stage, id, o = {}) {
    const P = LC.productExceptSelf, R = {};
    if (!document.getElementById('pes-css')) {
      const s = document.createElement('style');
      s.id = 'pes-css';
      s.textContent = '.pes-code { font-size: 46px; text-align: center; box-sizing: border-box; padding: 0; height: 100px; width: 640px; line-height: 1.2; }' +
        '.pes-code .lc-swap { padding: 0 20px; }';
      document.head.appendChild(s);
    }
    R.nums = LC.cells(stage, { id: id + '-nums', values: P.NUMS, x: P.X, y: P.NY, size: P.SIZE, label: 'nums' });
    R.nums.label.style.top = R.nums.y + P.SIZE / 2 - 24 + 'px';
    if (o.result) {
      R.result = LC.cells(stage, { id: id + '-result', values: o.result, x: o.resultX ?? P.X, y: P.RY, size: P.SIZE, index: false, label: o.resultLabel || 'result' });
      R.result.label.style.top = P.RY + P.SIZE / 2 - 24 + 'px';
    }
    if (o.tag != null) R.i = LC.tag(stage, R.nums, { id: id + '-i', text: 'i', color: LC.C.indigo, at: o.tag });
    return R;
  },
  /** A navy code plaque (hidden). html may hold <em>. At most `width` px wide, text centred; change it with LC.swap. */
  code(stage, id, html, left, top, width) {
    const e = LC.el('div', 'lc-code pes-code', LC.$(stage), html, { left: left + 'px', top: top + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center' });
    if (width) e.style.width = width + 'px';
    e.id = id;
    LC.hide(e);
    return e;
  },
};
