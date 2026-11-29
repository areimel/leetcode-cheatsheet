/* LC cells: array rows, window frames, stacks and hash maps. Builders make DOM at build time; only tweens run later. */
(function () {
  const fit = (s, size) => { const n = String(s).length; return Math.round(size * 0.56 * (n <= 2 ? 1 : Math.max(0.5, 2 / n))); };
  const span = (parent, text, size, style) => LC.el('span', '', parent, String(text), { fontSize: fit(text, size) + 'px', ...style });

  /**
   * Array row of joined paper cells. Row-compatible with LC.tag / LC.hop (y, size, tx(i)).
   * o: { id, values, y, x?, size=110, gap=0, index=true, label? }
   * Returns { cells, indexEls, label, y, size, pitch, n, cx(i), tx(i), lx(i), all() }.
   */
  LC.cells = function (stage, o) {
    const host = LC.$(stage), size = o.size || 110, gap = o.gap || 0, n = o.values.length;
    const pitch = size + gap - (gap ? 0 : 5), total = (n - 1) * pitch + size;
    const left = o.x ?? Math.round((1080 - total) / 2);
    const R = { y: o.y, size, pitch, n, cells: [], indexEls: [], lx: (i) => left + i * pitch };
    R.cx = (i) => R.lx(i) + size / 2;
    R.tx = (i) => R.cx(i) - 70;
    const extra = [];
    if (!gap) extra.push(LC.el('div', 'lc-cells-shadow', host, '', { left: left + 7 + 'px', top: o.y + 7 + 'px', width: total + 'px', height: size + 'px' }));
    o.values.forEach((v, i) => {
      const c = LC.el('div', 'lc-cell' + (gap ? ' lc-cell--solo' : ''), host, '', { left: R.lx(i) + 'px', top: o.y + 'px' });
      c.id = `${o.id}-c${i}`;
      c.style.setProperty('--s', size + 'px');
      if (!gap) c.style.borderRadius = i === 0 ? '12px 0 0 12px' : i === n - 1 ? '0 12px 12px 0' : '0';
      c._cur = span(c, v, size);
      R.cells.push(c);
      if (o.index !== false) {
        const e = LC.el('div', 'lc-cells-index', host, i, { left: R.lx(i) + 10 + 'px', top: o.y + size + 32 + 'px' });
        e.id = `${o.id}-i${i}`;
        R.indexEls.push(e);
      }
    });
    if (o.label) {
      const side = left >= 190; // room at the left: sit beside the row, else above its first cell
      R.label = LC.el('div', 'lc-cells-label', host, o.label, side ? { left: left - 200 + 'px', width: '170px', textAlign: 'right', top: o.y + size / 2 - 20 + 'px' }
        : { left: left + 'px', top: o.y - 56 + 'px' });
      R.label.id = `${o.id}-label`;
    }
    R.all = () => [...extra, ...R.cells, ...R.indexEls, R.label].filter(Boolean);
    return R;
  };

  /**
   * Change a cell's text at time t. Seek-safe: every call adds a new span (built now) and cross-fades
   * old -> new, so no text is ever rewritten at runtime. Call in time order per cell.
   */
  LC.setCell = function (tl, row, i, value, t, o = {}) {
    const c = row.cells[i];
    return LC.swap(tl, c, value, t, { dur: o.dur, style: { fontSize: fit(value, row.size) + 'px' } });
  };

  /**
   * Coloured frame around cells from..to (inclusive) of a row. Starts hidden: reveal with LC.show(tl, win.el, t).
   * o: { id, from, to, color }. Returns { el, bars, posts, tint, from, to, row }.
   */
  LC.window = function (stage, row, o) {
    const pad = 8, th = 14, el = LC.el('div', 'lc-win', LC.$(stage));
    el.id = o.id;
    el.style.setProperty('--c', o.color || LC.C.coral);
    const top = row.y - pad - th, h = row.size + 2 * (pad + th);
    const mk = (cls, style) => LC.el('div', cls, el, '', style);
    const W = { el, row, from: o.from, to: o.to, color: o.color, tint: mk('lc-win-tint', { top: row.y - pad + 'px', height: row.size + 2 * pad + 'px' }),
      bars: [mk('lc-win-bar', { top: top + 'px' }), mk('lc-win-bar', { top: row.y + row.size + pad + 'px' })],
      posts: [mk('lc-win-post', { top: top + 'px', height: h + 'px' }), mk('lc-win-post', { top: top + 'px', height: h + 'px' })] };
    gsap.set(el, { opacity: 0 });
    LC.windowSet(W, o.from, o.to);
    return W;
  };
  // Span geometry: L = left post x, R = right post x.
  function geo(row, a, b) {
    const L = row.lx(a) - 8 - 14, R = row.lx(b) + row.size + 8, full = R + 14 - L;
    return { L, R, bar: { x: L, scaleX: full / 100 }, tint: { x: L + 14, scaleX: (R - L - 14) / 100 } };
  }
  /** Place a window on a span instantly (build time). */
  LC.windowSet = function (W, a, b) {
    const g = geo(W.row, a, b);
    gsap.set(W.bars, g.bar); gsap.set(W.tint, g.tint);
    gsap.set(W.posts[0], { x: g.L }); gsap.set(W.posts[1], { x: g.R });
    W.from = a; W.to = b;
  };
  /** Move / resize the window to span from..to at time t (transforms only; works for growing and shrinking). */
  LC.windowTo = function (tl, W, a, b, t, o = {}) {
    const g = geo(W.row, a, b), d = o.dur || 0.45, ease = o.ease || 'power2.inOut';
    tl.to(W.bars, { ...g.bar, duration: d, ease }, t);
    tl.to(W.tint, { ...g.tint, duration: d, ease }, t);
    tl.to(W.posts[0], { x: g.L, duration: d, ease }, t);
    tl.to(W.posts[1], { x: g.R, duration: d, ease }, t);
    W.from = a; W.to = b;
    return tl;
  };

  /**
   * Open-topped stack. Cells are created by push() at build time; nothing is created while playing.
   * o: { id, x?, y, size=110, capacity=5, label?, initial?:[values] }  y = top of the tray. x = left of the cells (centred if omitted).
   * `initial` cells (bottom first) rest in the tray from t=0. Returns { push(tl, value, t, {color}), pop(tl, t), top(), depth(), el, label, floorY, cx }.
   */
  LC.stack = function (stage, o) {
    const host = LC.$(stage), size = o.size || 110, cap = o.capacity || 5, pitch = size - 5, pad = 14;
    const x = o.x ?? Math.round((1080 - size) / 2), floor = o.y + cap * pitch + 5 + 6;
    const tray = LC.el('div', 'lc-tray', host, '', { left: x - pad - 6 + 'px', top: o.y - 20 + 'px', width: size + 2 * (pad + 6) + 'px', height: floor - o.y + 20 + 'px' });
    tray.id = o.id;
    const lab = o.label && LC.el('div', 'lc-stack-label', host, o.label, { left: x - pad - 6 + 'px', top: floor + 28 + 'px', width: size + 2 * (pad + 6) + 'px' });
    const items = [];
    const S = { el: tray, label: lab, floorY: floor, cx: x + size / 2, depth: () => items.length, top: () => items[items.length - 1] };
    const yAt = (k) => floor - 6 - size - k * pitch;
    const make = (value, color) => {
      const c = LC.el('div', 'lc-cell', host, '', { left: x + 'px', top: yAt(items.length) + 'px', borderRadius: '8px' });
      c.id = `${o.id}-s${S._n = (S._n || 0) + 1}`;
      c.style.setProperty('--s', size + 'px');
      if (color) c.style.background = color;
      c._cur = span(c, value, size);
      items.push(c);
      return c;
    };
    (o.initial || []).forEach((v) => make(v));   // already resting, visible from t=0
    S.push = function (tl, value, t, p = {}) {
      if (items.length >= cap) throw new Error(`LC.stack ${o.id}: over capacity`);
      const y = yAt(items.length), c = make(value, p.color);
      tl.fromTo(c, { opacity: 0, y: -(y - o.y + 260) }, { opacity: 1, y: 0, duration: 0.55, ease: 'bounce.out' }, t);
      return c;
    };
    S.pop = function (tl, t) {
      const c = items.pop();
      tl.to(c, { y: -150, opacity: 0, duration: 0.4, ease: 'power2.in' }, t);
      return c;
    };
    return S;
  };

  /**
   * Hash-map table (key | value). All rows exist from the start; put() fills the next empty one.
   * o: { id, x, y, rows=4, keyWidth=170, valWidth=170, title? }  x,y = top-left of the table. Row height 96.
   * Returns { rows, put(tl, key, value, t), hit(tl, key, t), cx, el }.
   */
  LC.map = function (stage, o) {
    const host = LC.$(stage), rows = o.rows || 4, kw = o.keyWidth || 170, vw = o.valWidth || 170, rh = 96, w = kw + vw - 5;
    const ty = o.y + (o.title ? 56 : 0);
    const M = { rows: [], cx: o.x + w / 2, titleEl: null };
    if (o.title) M.titleEl = LC.el('div', 'lc-map-title', host, o.title, { left: o.x + 'px', top: o.y + 'px', width: w + 'px' });
    for (let r = 0; r < rows; r++) {
      const row = LC.el('div', 'lc-map-row', host, '', { left: o.x + 'px', top: ty + r * (rh - 5) + 'px', width: w + 'px', height: rh + 'px' });
      row.id = `${o.id}-r${r}`;
      const k = LC.el('div', '', row, '', { width: kw + 'px' }), v = LC.el('div', '', row, '', { width: vw + 'px' });
      M.rows.push({ el: row, k, v, key: null, kt: LC.el('span', '', k), vt: LC.el('span', '', v) });
    }
    M.el = M.rows.map((r) => r.el);
    let next = 0;
    M.put = function (tl, key, value, t) {
      const r = M.rows[next++];
      if (!r) throw new Error(`LC.map ${o.id}: out of rows`);
      r.key = String(key);
      r.kt.textContent = key; r.vt.textContent = value;
      tl.fromTo([r.kt, r.vt], { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.25, ease: 'power2.out' }, t);
      return r;
    };
    M.hit = function (tl, key, t, p = {}) {
      const r = M.rows.find((x) => x.key === String(key));
      if (!r) throw new Error(`LC.map ${o.id}: no key ${key}`);
      const bg = p.color || LC.C.ochre;
      [[r.k, '#dcd0b2'], [r.v, '#f4ecd6']].forEach(([c, base]) => {
        tl.fromTo(c, { backgroundColor: base }, { backgroundColor: bg, duration: 0.18, ease: 'power1.out', immediateRender: false }, t);
        tl.to(c, { backgroundColor: base, duration: 0.3, ease: 'power1.in' }, t + 0.7);
      });
      tl.fromTo(r.el, { scale: 1 }, { scale: 1.04, duration: 0.14, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, t);
      return r;
    };
    return M;
  };
})();
