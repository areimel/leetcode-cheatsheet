/* Longest Substring Without Repeating Characters: setup shared by the scenes (letter row, windows, tags, last-seen map). */
LC.longestSub = (() => {
  const S = 'abcabcbb', Y = 640, SIZE = 118, MAP = { x: 54, y: 880 };
  const KIND = { paper: { bg: '#f4ecd6', fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, red: { bg: LC.C.red, fg: '#f4ecd6' }, ochre: { bg: LC.C.ochre, fg: LC.C.ink } };

  /** Letter row with indexes inside each cell's bottom-right corner and an optional label (o.label = text). */
  const row = (stage, id, o = {}) => {
    const R = LC.cells(stage, { id, values: [...(o.values || S)], y: o.y ?? Y, size: o.size ?? SIZE, index: false });
    const base = R.all;
    R.indexEls = [];
    if (o.index) [...R.cells].forEach((_, i) => {
      const e = LC.el('div', 'lc-cells-index', LC.$(stage), i, { left: R.lx(i) + R.size - 36 + 'px', top: R.y + R.size - 44 + 'px', color: LC.C.ink, opacity: 0.8, fontSize: '28px', zIndex: 2 });
      e.id = `${id}-i${i}`;
      R.indexEls.push(e);
    });
    if (o.label) {
      R.label = LC.el('div', 'lc-cells-label', LC.$(stage), o.label, { left: R.lx(0) + 'px', top: R.y - 200 + 'px' });
      R.label.id = `${id}-label`;
    }
    R.all = () => [...base(), ...R.indexEls, R.label].filter(Boolean);
    return R;
  };

  const win = (stage, R, id, from, to, o = {}) => {
    const W = LC.window(stage, R, { id, from, to, color: o.color || LC.C.coral });
    if (o.shown) gsap.set(W.el, { opacity: 1 });
    return W;
  };

  /** left (red, up) and right (indigo, down) tags; pass null to skip one. */
  const tags = (stage, id, R, l, r) => ({
    left: l == null ? null : LC.tag(stage, R, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    right: r == null ? null : LC.tag(stage, R, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  });

  const paint = (R, idx, kind) => idx.forEach((i) => gsap.set(R.cells[i], { backgroundColor: KIND[kind].bg, color: KIND[kind].fg }));
  const ink = (tl, R, idx, kind, t, dur) => idx.forEach((i) => LC.ink(tl, R.cells[i], t, { ...KIND[kind], dur }));
  /** Cells left behind: paper, faded. */
  const leave = (tl, R, idx, t) => idx.forEach((i) => { ink(tl, R, [i], 'paper', t); tl.to(R.cells[i], { opacity: 0.35, duration: 0.3 }, t + 0.1); });

  /** The "last seen" map (letter | index). rows = how many letters it will hold. */
  const map = (stage, id, rows) => LC.map(stage, { id, rows, title: 'last seen', keyWidth: 130, valWidth: 130, ...MAP });
  /** Change the index shown for map row k: old number fades, a fresh one fades in (seek-safe). */
  const upd = (tl, M, k, text, t) => {
    const r = M.rows[k], prev = r._cur || r.vt;
    const s = LC.el('span', '', r.v, text, { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0 });
    tl.to(prev, { opacity: 0, duration: 0.2 }, t);
    tl.to(s, { opacity: 1, duration: 0.2 }, t + 0.1);
    r._cur = s;
  };
  /** Fixed-size code plaque (so LC.swap can change its text). */
  const plaque = (stage, id, text, x, y, o = {}) => {
    const e = LC.el('div', 'lc-code', LC.$(stage), text, { left: x + 'px', top: y + 'px', width: (o.w || 300) + 'px', height: (o.h || 84) + 'px',
      boxSizing: 'border-box', fontSize: (o.fs || 40) + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, ...(o.style || {}) });
    e.id = id;
    gsap.set(e, { opacity: 0 });
    return e;
  };
  return { S, row, win, tags, paint, ink, leave, map, upd, plaque };
})();
