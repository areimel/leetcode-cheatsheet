/* Shared setup for the intervals video: one timeline (0-18) with four lanes above the axis. */
(function () {
  if (!document.getElementById('ivx-style')) {
    const s = document.createElement('style');
    s.id = 'ivx-style';
    s.textContent = '.lc-bar .lc-bar-label .lc-gv { inset: 0 auto 0 14px; } .lc-ticknum { font-size: 38px; }'; // short bars: label inset 14 px so "8–10" fits
    (document.head || document.documentElement).appendChild(s);
  }
  const H = 100, PITCH = 134;
  LC.ivx = {
    H,
    top: (lane) => 440 + PITCH * lane,            // top px of lane 0-3
    RES: 976,                                      // top px of the result lane (merge)
    INPUT: [[8, 10], [1, 3], [15, 18], [2, 6]],    // the worked example in input order
    SORTED: [[1, 3], [2, 6], [8, 10], [15, 18]],
    /** Timeline x(t) = 60 + 53.3 t, axis at y 1105. */
    make(scene, o = {}) {
      return LC.intervals(`#${scene}-stage`, { id: `${scene}-iv`, y: 1105, x: 60, width: 960, min: 0, max: 18, step: 5, barHeight: H, labelSize: 40, ...o });
    },
    /** One bar per span, on lanes 0-3, visible from frame 0. Label "s–e". */
    lanes(iv, spans, o = {}) {
      const bars = spans.map(([s, e], l) => iv.bar({ start: s, end: e, y: LC.ivx.top(l), label: `${s}–${e}`, ...o }));
      gsap.set(bars, { opacity: 1 });
      return bars;
    },
    /** A lane-sized "row" so LC.tag can flag a bar: centre x, lane top y. */
    flagRow: (y, x) => ({ y, size: H, tx: () => x - 70 })
  };
})();
