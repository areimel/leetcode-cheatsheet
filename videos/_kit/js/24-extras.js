/* LC extras: curved "comes from" arrows (arc) and bar-chart rows with a water level (bars, water).
   Builders only create DOM at build time; arcDraw / waterTo only add tweens. */
(function () {
  /**
   * Curved arrow from `from` to `to` ({x,y} stage px), bulging up by `height` (apex distance from the chord;
   * negative = down) with an open arrowhead at `to`. Starts hidden: reveal with LC.arcDraw.
   * o: { id, from, to, height=90, color=var(--lc-line), width=5, head=true }
   * Returns a stage-sized element ({ _path, _head }); LC.out / LC.show work on it.
   */
  LC.arc = function (stage, o) {
    const a = o.from, b = o.to, h = o.height ?? 90, color = o.color || 'var(--lc-line)', w = o.width || 5;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    let nx = dy / d, ny = -dx / d;                       // chord normal, flipped to point up
    if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
    const cx = (a.x + b.x) / 2 + nx * 2 * h, cy = (a.y + b.y) / 2 + ny * 2 * h;   // control point: apex is half-way to it
    const ang = Math.atan2(b.y - cy, b.x - cx), r = 28;
    const arms = [-0.5, 0.5].map((k) => `${b.x - r * Math.cos(ang + k)},${b.y - r * Math.sin(ang + k)}`);
    const el = LC.el('div', '', LC.$(stage), `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible;fill:none;stroke:${color};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round">` +
      `<path pathLength="1" style="stroke-dasharray:1 1" d="M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}"/>` +
      (o.head === false ? '' : `<path d="M${arms[0]} L${b.x},${b.y} L${arms[1]}"/>`) + '</svg>',
      { position: 'absolute', left: '0px', top: '0px', pointerEvents: 'none' });
    el.id = o.id;
    const [p, hp] = el.querySelectorAll('path');
    el._path = p; el._head = hp || null;
    gsap.set([p, hp].filter(Boolean), { opacity: 0 });
    return el;
  };

  /** Draw an arc at time t with stroke-dashoffset; the arrowhead fades in at the end. o: { dur=0.45 } */
  LC.arcDraw = function (tl, arc, t, o = {}) {
    const d = o.dur || 0.45;
    tl.fromTo(arc._path, { opacity: 0, strokeDashoffset: 1 }, { opacity: 1, strokeDashoffset: 0, duration: d, ease: 'power2.out' }, t);
    if (arc._head) tl.fromTo(arc._head, { opacity: 0 }, { opacity: 1, duration: 0.12 }, t + d - 0.05);
    return tl;
  };

  /**
   * Bar-chart row: ink-bordered paper bars, height proportional to value, bottom-aligned on baseY, value under each bar.
   * o: { id, values, x? (left edge; centred if omitted), baseY, width=860 (total span), maxHeight=380 (tallest bar), gap=0, labels=true }
   * gap 0 joins bars (shared 5px border). Row-compatible with LC.tag: an `up` tag sits above the tallest bar,
   * a `down` tag below the value labels. Returns { bars, labelEls, n, pitch, barW, unit (px per 1 value), cx(i), tx(i), top(i), baseY, y, size, values, all() }.
   */
  LC.bars = function (stage, o) {
    const host = LC.$(stage), n = o.values.length, gap = o.gap || 0, B = o.baseY, width = o.width || 860;
    const barW = gap ? (width - (n - 1) * gap) / n : (width - 5) / n + 5, pitch = gap ? barW + gap : barW - 5;
    const left = o.x ?? Math.round((1080 - width) / 2), unit = (o.maxHeight || 380) / Math.max(...o.values);
    const tall = Math.max(...o.values) * unit;
    const R = { n, pitch, barW, unit, baseY: B, values: o.values, bars: [], labelEls: [], cx: (i) => left + i * pitch + barW / 2 };
    R.tx = (i) => R.cx(i) - 70;
    R.top = (i) => B - o.values[i] * unit;
    R.y = B - tall - 16;
    R.size = B + 50 - R.y;
    o.values.forEach((v, i) => {
      const x = Math.round(left + i * pitch) + 'px';
      const b = LC.el('div', 'lc-cell', host, '', { left: x, top: R.top(i) + 'px', width: barW + 'px', height: v * unit + 'px', borderRadius: '6px 6px 0 0' });
      b.id = `${o.id}-b${i}`;
      R.bars.push(b);
      if (o.labels !== false) R.labelEls.push(LC.el('div', 'lc-barval', host, v, { left: x, width: barW + 'px', top: B + 12 + 'px' }));
    });
    R.all = () => [...R.bars, ...R.labelEls];
    return R;
  };

  /**
   * Flat tinted rectangle for water between two bars of a row. Hidden until LC.waterTo.
   * o: { id, color=teal }. Returns the element ({ _B: the row }). Create it after the bars so it sits on top.
   */
  LC.water = function (stage, B, o = {}) {
    const el = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: B.baseY - B.unit + 'px', width: B.pitch + 'px',
      height: B.unit + 'px', background: o.color || LC.C.teal, transformOrigin: '0% 100%', pointerEvents: 'none' });
    if (o.id) el.id = o.id;
    el._B = B;
    gsap.set(el, { x: B.cx(0), scaleX: 1, scaleY: 0.01, autoAlpha: 0 });
    return el;
  };

  /** Span the water from bar i to bar j at height min(values[i], values[j]), fading it in to 60%. Transforms only. o: { dur=0.4 } */
  LC.waterTo = function (tl, W, i, j, t, o = {}) {
    const B = W._B, l = Math.min(i, j), r = Math.max(i, j);
    return tl.to(W, { x: B.cx(l), scaleX: r - l, scaleY: Math.min(B.values[i], B.values[j]), autoAlpha: 0.6, duration: o.dur ?? 0.4, ease: 'power2.inOut' }, t);
  };
})();
