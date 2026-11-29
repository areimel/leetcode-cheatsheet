/* Minimum Window Substring: setup shared by the scenes. The "ABDOBAC" row, window, tags, cell inks, plaques. */
LC.minWindow = (() => {
  const KIND = { paper: { bg: '#f4ecd6', fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, red: { bg: LC.C.red, fg: '#f4ecd6' }, ochre: { bg: LC.C.ochre, fg: LC.C.ink } };

  /** The example row; indexes sit inside each cell's bottom-right corner. o: { s, y, size, label } */
  const row = (stage, id, o = {}) => {
    const s = o.s || 'ABDOBAC';
    const R = LC.cells(stage, { id, values: [...s], y: o.y ?? 760, size: o.size ?? 118, index: false });
    R.indexEls = [...s].map((_, i) => {
      const e = LC.el('div', 'lc-cells-index', LC.$(stage), i, { left: R.lx(i) + R.size - 36 + 'px', top: R.y + R.size - 44 + 'px', color: LC.C.ink, opacity: 0.55, fontSize: '28px', zIndex: 2 });
      e.id = `${id}-i${i}`;
      return e;
    });
    R.label = LC.el('div', 'lc-cells-label', LC.$(stage), 's = "' + s + '"', { left: R.lx(0) + 'px', top: R.y - 150 + 'px' });
    R.label.id = `${id}-label`;
    const base = R.all;
    R.all = () => [...base(), ...R.indexEls, R.label].filter(Boolean);
    return R;
  };

  const win = (stage, R, id, from, to, color) => LC.window(stage, R, { id, from, to, color: color || LC.C.coral });

  /** left (red, up) and right (indigo, down) tags at the given cells. */
  const tags = (stage, id, R, l, r) => ({
    left: LC.tag(stage, R, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    right: LC.tag(stage, R, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  });

  const paint = (R, idx, kind) => idx.forEach((i) => gsap.set(R.cells[i], { backgroundColor: KIND[kind].bg, color: KIND[kind].fg }));
  const ink = (tl, R, idx, kind, t, dur) => idx.forEach((i) => LC.ink(tl, R.cells[i], t, { ...KIND[kind], dur }));
  /** Cell left behind: paper, faded. */
  const leave = (tl, R, idx, t) => idx.forEach((i) => { ink(tl, R, [i], 'paper', t); tl.to(R.cells[i], { opacity: 0.35, duration: 0.3 }, t + 0.1); });

  /** A code plaque at stage px (left, top); text may hold <em>. */
  const plaque = (stage, id, html, left, top, width) => {
    // a fixed size keeps the box when LC.swap moves the text into spans
    const e = LC.el('div', 'lc-code', LC.$(stage), html, { left: left + 'px', top: top + 'px', ...(width ? { width: width + 'px', height: '88px', boxSizing: 'border-box' } : {}) });
    e.id = id;
    return e;
  };

  return { row, win, tags, paint, ink, leave, plaque };
})();
