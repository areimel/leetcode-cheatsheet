/* Min Stack video: the shared tray of (value, minSoFar) pairs and mono plaques. */
(function () {
  if (!document.getElementById('mn-style')) {
    const st = document.createElement('style');
    st.id = 'mn-style';
    st.textContent = '.mn-plaque { position: absolute; box-sizing: border-box; height: 76px; padding: 0; text-align: center; font: 500 36px/70px var(--lc-mono); white-space: nowrap; }' +
      '.mn-seal { position: absolute; right: 96px; top: 118px; }';
    document.head.appendChild(st);
  }
  const SIZE = 150, X = 200, Y = 520, PITCH = SIZE - 5, FLOOR = Y + 3 * PITCH + 11;
  LC.minStack = {
    SIZE, X, Y,
    /** Centre y of tray slot k (0 = bottom). */
    slotY: (k) => FLOOR - 6 - SIZE / 2 - k * PITCH,
    pair: (v, m) => `(${v},${m})`,
    FONT: { fontSize: '42px' },                 // font for pair text inside a 150 px cell
    ink: { ochre: { bg: LC.C.ochre, fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, paper: { bg: LC.C.paper, fg: LC.C.ink } },
    /** The 3-slot tray. o: { label, initial }. */
    tray(stage, id, o = {}) {
      return LC.stack(stage, { id, x: X, y: Y, size: SIZE, capacity: 3, label: o.label, initial: o.initial });
    },
    /** Resting cell number n (1-based, build order) of a tray. */
    cell: (id, n) => document.getElementById(`${id}-s${n}`),
    /** Mono plaque (explicit width/height so LC.swap works), centred vertically on cy. */
    plaque(stage, id, text, { x, cy, w = 480, color }) {
      const p = LC.el('div', 'lc-plaque mn-plaque', LC.$(stage), text, { left: x + 'px', top: cy - 38 + 'px', width: w + 'px' });
      p.id = id;
      if (color) p.style.background = color;
      return p;
    },
  };
})();
