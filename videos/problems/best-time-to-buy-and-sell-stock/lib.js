/* Best Time to Buy and Sell Stock: setup shared by the scenes. A price row with indexes and label, cell inks, tags. */
LC.stock = (() => {
  const PRICES = [7, 1, 5, 3, 6, 4], Y = 760, SIZE = 118;
  const KIND = { paper: { bg: '#f4ecd6', fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, red: { bg: LC.C.red, fg: '#f4ecd6' }, ochre: { bg: LC.C.ochre, fg: LC.C.ink }, indigo: { bg: LC.C.indigo, fg: LC.C.paper } };

  /** The price row. Indexes sit inside each cell's bottom-right corner, clear of tags. `label: false` omits the label. */
  const row = (stage, id, o = {}) => {
    const values = o.values || PRICES;
    const R = LC.cells(stage, { id, values, y: o.y ?? Y, size: o.size ?? SIZE, index: false });
    const base = R.all;
    R.indexEls = [];
    if (o.index !== false) values.forEach((_, i) => {
      const e = LC.el('div', 'lc-cells-index', LC.$(stage), i, { left: R.lx(i) + R.size - 36 + 'px', top: R.y + R.size - 44 + 'px', color: LC.C.ink, opacity: 0.55, fontSize: '28px', zIndex: 2 });
      e.id = `${id}-i${i}`;
      R.indexEls.push(e);
    });
    if (o.label !== false) {
      R.label = LC.el('div', 'lc-cells-label', LC.$(stage), o.label || 'prices', { left: R.lx(0) + 'px', top: R.y - 150 + 'px' });
      R.label.id = `${id}-label`;
    }
    R.all = () => [...base(), ...R.indexEls].filter(Boolean);
    return R;
  };

  /** Colour cells with no tween (start state) or with one (kind: paper | teal | red | ochre | indigo). */
  const paint = (R, idx, kind) => idx.forEach((i) => gsap.set(R.cells[i], { backgroundColor: KIND[kind].bg, color: KIND[kind].fg }));
  const ink = (tl, R, idx, kind, t, dur) => idx.forEach((i) => {
    LC.ink(tl, R.cells[i], t, { ...KIND[kind], dur });
    if (R.indexEls[i]) tl.to(R.indexEls[i], { color: KIND[kind].fg, duration: dur || 0.22 }, t); // index number follows the cell
  });

  /** Pointer tags: `lowest` (teal, above) and `today` (indigo, below). Created hidden. */
  const tag = (stage, id, R, kind, at) => {
    const t = kind === 'lowest'
      ? LC.tag(stage, R, { id, text: 'lowest', color: LC.C.teal, at, light: true })
      : LC.tag(stage, R, { id, text: kind, color: LC.C.indigo, dir: 'down', at });
    LC.hide(t);
    return t;
  };

  /** Stack several plaques in one grid cell so they cross-fade in place. */
  const variants = (host) => [...LC.$(host).querySelectorAll('.lc-code')];
  /** Cross-fade from plaque a to plaque b at time t. */
  const cross = (tl, a, b, t) => { if (a) LC.out(tl, a, t, { dur: 0.18 }); LC.blurIn(tl, b, t + 0.1, { dur: 0.25 }); };

  return { PRICES, row, paint, ink, tag, variants, cross };
})();
