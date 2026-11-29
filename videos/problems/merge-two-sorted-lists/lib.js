/* Merge Two Sorted Lists: the picture shared by hook, fronts and walk (two input rows, the result row with its dummy). */
LC.msl = {
  A: [1, 2, 4], B: [1, 3, 4], OUT: [1, 1, 2, 3, 4, 4],
  X: 117, SIZE: 90, GAP: 36, YA: 440, YB: 580, YR: 900,
  TEAL: { bg: LC.C.teal, fg: LC.C.ink }, OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  /**
   * o: { result: true, tags: true }. Returns { a, b, r, tail, fa, fb }.
   * r is the result row (dummy + 6 slots; only the dummy tile is kept, the other tiles are the input nodes that move in).
   * Everything is visible; hide what enters later.
   */
  setup(stage, id, o = {}) {
    const M = LC.msl, R = {}, base = { x: M.X, size: M.SIZE, gap: M.GAP };
    R.a = LC.list(stage, { id: id + '-a', values: M.A, y: M.YA, nulls: 'right', ...base });
    R.b = LC.list(stage, { id: id + '-b', values: M.B, y: M.YB, nulls: 'right', ...base });
    [['list1', M.YA], ['list2', M.YB]].forEach(([t, y]) => {
      const e = LC.el('div', 'lc-code', LC.$(stage), t, { left: '610px', top: y + 'px', padding: '8px 20px 10px', fontSize: '38px', background: 'none', color: LC.C.ink, border: 'none', boxShadow: 'none' });
      e.id = id + '-lbl-' + t;
    });
    if (o.result !== false) {
      R.r = LC.list(stage, { id: id + '-r', values: M.OUT, y: M.YR, dummy: true, ...base });
      R.r.nodes.slice(1).forEach((n) => n.remove());
      gsap.set(R.r.arrows, { opacity: 0 });
      R.tail = LC.tag(stage, R.r, { id: id + '-tail', text: 'tail', color: LC.C.indigo, at: 0 });
    }
    if (o.tags !== false) {
      R.fa = LC.tag(stage, R.a, { id: id + '-fa', text: 'front', color: LC.C.ochre, at: 0, light: true });
      R.fb = LC.tag(stage, R.b, { id: id + '-fb', text: 'front', color: LC.C.ochre, at: 0, dir: 'down', light: true });
    }
    return R;
  },
};
