/* LC.grid / LC.cursor / LC.link: a 2-D table of paper cells. LC.intervals: a time axis with stretchable bars. */
(function () {
  const BORDER = 5;

  /** Fade `html` in over the previous span of `host` at time t. `host._last` tracks the visible span. Build time only. */
  function swapText(tl, host, html, t, dur = 0.25) {
    const next = LC.el('span', 'lc-gv', host, html);
    gsap.set(next, { opacity: 0 });
    const prev = host._last;
    tl.fromTo(next, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: dur, ease: 'back.out(1.6)', immediateRender: false }, t);
    if (prev) tl.fromTo(prev, { opacity: 1 }, { opacity: 0, duration: dur * 0.8, ease: 'power1.in', immediateRender: false }, t);
    host._last = next;
  }

  /**
   * o: { id, rows, cols, y, x?, size=120, values?:[[..]] (null = empty), rowLabels?:[..], colLabels?:[..] }
   * Cells share 5px borders. Nothing is animated here.
   */
  LC.grid = function (stage, o) {
    const host = LC.$(stage), size = o.size || 120, step = size - BORDER;
    const w = o.cols * step + BORDER, h = o.rows * step + BORDER;
    const x = o.x ?? Math.round((1080 - w) / 2);
    const G = { id: o.id, rows: o.rows, cols: o.cols, size, x, y: o.y, w, h, cells: [], rowLabelEls: [], colLabelEls: [], _step: step };
    G.el = LC.el('div', 'lc-grid', host, '', { left: x + 'px', top: o.y + 'px', width: w + 'px', height: h + 'px' });
    G.el.id = o.id;
    G.el.style.setProperty('--gs', size + 'px');
    for (let r = 0; r < o.rows; r++) {
      G.cells.push([]);
      for (let c = 0; c < o.cols; c++) {
        const cell = LC.el('div', 'lc-gcell', G.el, '', { left: c * step + 'px', top: r * step + 'px', width: size + 'px', height: size + 'px' });
        cell.id = `${o.id}-r${r}c${c}`;
        const v = o.values && o.values[r] ? o.values[r][c] : null;
        if (v != null) cell._last = LC.el('span', 'lc-gv', cell, String(v));
        G.cells[r].push(cell);
      }
    }
    const label = (txt, left, top, w2, h2, id) => {
      const e = LC.el('div', 'lc-glabel', host, String(txt), { left: left + 'px', top: top + 'px', width: w2 + 'px', height: h2 + 'px' });
      e.style.setProperty('--gs', size + 'px');
      e.id = id;
      return e;
    };
    (o.colLabels || []).forEach((t, c) => G.colLabelEls.push(label(t, x + c * step, o.y - size * 0.55, size, size * 0.5, `${o.id}-cl${c}`)));
    (o.rowLabels || []).forEach((t, r) => G.rowLabelEls.push(label(t, x - size * 0.6, o.y + r * step, size * 0.5, size, `${o.id}-rl${r}`)));
    G.cell = (r, c) => G.cells[r][c];
    /** Centre of cell (r,c) in stage px. */
    G.pos = (r, c) => ({ x: x + c * step + size / 2, y: o.y + r * step + size / 2 });
    G.all = () => [G.el, ...G.colLabelEls, ...G.rowLabelEls];
    return G;
  };

  /** Write `value` into a cell at time t (cross-fade of stacked spans: seek-safe both ways). value null/'' clears it. */
  LC.setGrid = function (tl, grid, r, c, value, t) {
    swapText(tl, grid.cell(r, c), value == null ? '' : String(value), t);
    return tl;
  };

  /** A thick frame the size of one cell. Starts hidden at (0,0): show it with LC.pop, move it with LC.cursorTo. */
  LC.cursor = function (stage, grid, o) {
    const cur = LC.el('div', 'lc-cursor', LC.$(stage), '', { width: grid.size + 'px', height: grid.size + 'px' });
    cur.id = o.id;
    cur.style.setProperty('--c', o.color || LC.C.red);
    cur._grid = grid;
    const p = grid.pos(0, 0);
    gsap.set(cur, { x: p.x - grid.size / 2, y: p.y - grid.size / 2, opacity: 0 });
    return cur;
  };
  LC.cursorTo = function (tl, cur, r, c, t, o = {}) {
    const p = cur._grid.pos(r, c), s = cur._grid.size;
    return tl.to(cur, { x: p.x - s / 2, y: p.y - s / 2, duration: o.dur || 0.4, ease: 'power2.inOut' }, t);
  };

  /** Arrow from near the centre of cell `from` toward cell `to` ([r,c] each). Reveal it with LC.draw(tl, link, t). */
  LC.link = function (stage, grid, o) {
    const a = grid.pos(...o.from), b = grid.pos(...o.to), s = grid.size;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), pad = s * 0.28, len = Math.max(30, d - 2 * pad);
    const ux = dx / d, uy = dy / d;
    const svg = `<svg viewBox="0 0 ${len} 28"><line x1="4" y1="14" x2="${len - 8}" y2="14"/><path d="M${len - 20} 3 L${len - 6} 14 L${len - 20} 25"/></svg>`;
    const e = LC.el('div', 'lc-link', LC.$(stage), svg, { left: a.x + ux * pad + 'px', top: a.y + uy * pad - 14 + 'px', width: len + 'px' });
    e.id = o.id;
    e.style.color = o.color || LC.C.ink;
    gsap.set(e, { rotation: (Math.atan2(dy, dx) * 180) / Math.PI, transformOrigin: '0 50%' });
    return e;
  };

  /**
   * Time axis with lanes above it. o: { id, y (axis line), x=110, width=860, min, max, rows=1, ticks=true, rowGap=84, step=1 }
   * Returns { bar(), x(t), rowY(row), barTo(), all(), bars }.
   */
  LC.intervals = function (stage, o) {
    const host = LC.$(stage), x0 = o.x ?? 110, width = o.width || 860, H = 64, gap = o.rowGap || 84;
    const X = (t) => x0 + ((t - o.min) / (o.max - o.min)) * width;
    const I = { id: o.id, bars: [], axisEls: [], x: X, H };
    /** Top y of lane `row` (0 = nearest the axis). */
    I.rowY = (row) => o.y - 14 - H - row * gap;
    const axis = LC.el('div', 'lc-axis', host, '', { left: x0 - 4 + 'px', top: o.y - 2 + 'px', width: width + 8 + 'px' });
    axis.id = `${o.id}-axis`;
    I.axisEls.push(axis);
    if (o.ticks !== false) {
      for (let t = o.min; t <= o.max; t += o.step || 1) {
        const tk = LC.el('div', 'lc-tick', host, '', { left: X(t) + 'px', top: o.y + 'px' });
        const nm = LC.el('div', 'lc-ticknum', host, String(t), { left: X(t) + 'px', top: o.y + 28 + 'px' });
        I.axisEls.push(tk, nm);
      }
    }
    /** o: { id?, start, end, row=0, label?, color? }. Starts hidden; reveal with LC.pop. */
    I.bar = function (b) {
      const n = I.bars.length, row = b.row || 0, len = Math.max(H, X(b.end) - X(b.start));
      const el = LC.el('div', 'lc-bar', host);
      el.id = b.id || `${o.id}-b${n}`;
      el.style.setProperty('--bh', H + 'px');
      if (b.color) el.style.setProperty('--bc', b.color);
      const body = LC.el('div', 'lc-bar-body', el);
      const capL = LC.el('div', 'lc-bar-cap lc-bar-cap--l', body), mid = LC.el('div', 'lc-bar-mid', body), capR = LC.el('div', 'lc-bar-cap lc-bar-cap--r', body);
      const label = LC.el('div', 'lc-bar-label', el);
      label._last = LC.el('span', 'lc-gv', label, b.label ?? `[${b.start}, ${b.end}]`);
      gsap.set(mid, { scaleX: len - H });
      gsap.set(capR, { x: len - H / 2 });
      gsap.set(el, { x: X(b.start), y: I.rowY(row), opacity: 0 });
      el._iv = { mid, capR, label };
      el.fill = [capL, mid, capR];
      /** Flood the bar with colour (and recolour its label). */
      el.ink = (tl, t, oo = {}) => {
        LC.ink(tl, el.fill, t, { bg: oo.bg, fg: LC.C.ink, dur: oo.dur });
        tl.to(label, { color: oo.fg || LC.C.paper, duration: oo.dur || 0.22 }, t);
        return tl;
      };
      I.bars.push(el);
      return el;
    };
    /** Move a bar to { start, end, row } with transforms only. Optional `label` cross-fades to new text. */
    I.barTo = function (tl, bar, to, t, oo = {}) {
      const d = oo.dur || 0.6, len = Math.max(H, X(to.end) - X(to.start)), v = bar._iv, ease = 'power2.inOut';
      tl.to(bar, { x: X(to.start), y: I.rowY(to.row ?? 0), duration: d, ease }, t);
      tl.to(v.mid, { scaleX: len - H, duration: d, ease }, t);
      tl.to(v.capR, { x: len - H / 2, duration: d, ease }, t);
      if (to.label != null) swapText(tl, v.label, String(to.label), t + d * 0.5);
      return tl;
    };
    I.all = () => [...I.axisEls, ...I.bars];
    return I;
  };
})();
