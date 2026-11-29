/* Trapping Rain Water: setup shared by the scenes. The five bars, water pools, plaques, pointer tags. */
LC.rain = (() => {
  const H = [2, 0, 4, 0, 3];   // worked example (hand-traced in STORYLINES.md): answer 5

  if (!document.getElementById('rw-style')) {
    const s = document.createElement('style');
    s.id = 'rw-style';
    s.textContent = '.rw-plaque { height: 84px; padding: 0 !important; font-size: 44px !important; }' +
      '.rw-plaque .lc-swap { white-space: pre; }' +
      '.rw-pool { background: rgba(31,111,102,.5); border: 3px solid #1f6f66; box-sizing: border-box; }' +
      '.rw-big b { min-width: 100px; text-align: center; font-size: 46px !important; }';
    document.head.appendChild(s);
  }

  /** The five bars on a baseline (72 px per unit, 700 px wide). */
  const bars = (stage, id, o = {}) => LC.bars(stage, { id, values: H, baseY: 860, width: 700, maxHeight: 288, ...o });

  /** Water above bar i up to `level`; hidden. Fade in with `fill`. */
  const pool = (stage, B, id, i, level) => {
    const h = (level - B.values[i]) * B.unit;
    const el = LC.el('div', 'rw-pool', LC.$(stage), '', { position: 'absolute', left: (B.cx(i) - B.barW / 2) + 'px', top: (B.baseY - level * B.unit) + 'px', width: B.barW + 'px', height: h + 'px', transformOrigin: '50% 100%' });
    el.id = id;
    gsap.set(el, { autoAlpha: 0, scaleY: 0 });
    return el;
  };
  const fill = (tl, el, t, d = 0.45) => tl.to(el, { autoAlpha: 1, scaleY: 1, duration: d, ease: 'power2.out' }, t);

  /** Pointer tags: left (red, up) and right (indigo, down). */
  const pointers = (stage, id, B, l, r) => [
    LC.tag(stage, B, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    LC.tag(stage, B, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  ];

  /** Code plaque centred on x = cx (default centre), hidden. `.code` is the box to LC.swap. */
  const plaque = (stage, id, html, top = 1010, cx = 540, w = 420) => {
    const p = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: (cx - w / 2) + 'px', top: top + 'px', width: w + 'px', display: 'flex', justifyContent: 'center' });
    p.id = id;
    p.code = LC.el('div', 'lc-code rw-plaque', p, html, { position: 'static', width: w + 'px', textAlign: 'center', lineHeight: '84px' });
    gsap.set(p, { opacity: 0 });
    return p;
  };

  const ink = (B, o) => {
    Object.entries(o).forEach(([c, ids]) => ids.forEach((i) => gsap.set(B.bars[i], { backgroundColor: LC.C[c] })));
  };
  return { H, bars, pool, fill, pointers, plaque, ink };
})();
