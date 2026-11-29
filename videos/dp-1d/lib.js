/* Shared setup for the 1-D DP film: the houses row, the best row, "comes from" arcs, label plaques, coral ink. */
(function () {
  if (!document.getElementById('dp-style')) {
    const s = document.createElement('style');
    s.id = 'dp-style';
    s.textContent = `.dp-plaque { position: absolute; white-space: nowrap; font: 600 40px/1 var(--lc-serif); padding: 8px 22px 10px; border-radius: 8px; }
      .dp-math { font-family: var(--lc-mono); font-size: 36px; font-weight: 500; }`;
    document.head.appendChild(s);
  }
  const SIZE = 140, HY = 424, BY = 820;
  LC.dp = {
    HOUSES: [2, 7, 9, 3, 1], BEST: [0, 2, 7, 11, 11, 12], SIZE, HY, BY,
    /** houses row on top, best row below, shifted one pitch left so best[i] sits under house i-1. */
    rows(stage, id, bestValues, o = {}) {
      const houses = LC.cells(stage, { id: `${id}-houses`, values: LC.dp.HOUSES, y: HY, size: SIZE, label: 'houses' });
      const best = LC.cells(stage, { id: `${id}-best`, values: bestValues, y: BY, size: SIZE, x: houses.lx(0) - houses.pitch, label: o.label ? 'best' : undefined, index: o.index });
      return { houses, best };
    },
    /** curved arrow along the best row from cell a to cell b (dx nudges the tip), bulging up by h. */
    arc(stage, id, best, a, b, h, color, dx = 0) {
      return LC.arc(stage, { id, from: { x: best.cx(a), y: best.y - 14 }, to: { x: best.cx(b) + dx, y: best.y - 14 }, height: h, color, width: 8 });
    },
    /** small plaque centred on x with top y; starts hidden. */
    plaque(stage, id, text, x, y, color, math) {
      const e = LC.el('div', 'lc-plaque dp-plaque' + (math ? ' dp-math' : ''), LC.$(stage), text, { left: x + 'px', top: y + 'px', borderColor: color });
      e.id = id;
      gsap.set(e, { xPercent: -50, opacity: 0 });
      return e;
    },
    inkCoral: (tl, el, t) => LC.ink(tl, el, t, { bg: LC.C.coral, fg: LC.C.ink }),
    unink: (tl, el, t) => tl.to(el, { backgroundColor: LC.C.paper, color: LC.C.ink, duration: 0.3 }, t),
  };
})();
