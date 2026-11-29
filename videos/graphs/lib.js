/* Shared setup for the graphs video: the Rotting Oranges grid and its colours (fresh ochre, rotten indigo, empty paper). */
(function () {
  const VALUES = [[2, 1, 1], [1, 1, 0], [0, 1, 1]];
  const START = ['RFF', 'FF.', '.FF']; // R rotten, F fresh, . empty
  const G = (LC.graphs = { VALUES, START, SIZE: 230, Y: 420 });

  /** Colour cells from rows of R / F / . without animating. */
  G.paint = (g, rows = START) =>
    rows.forEach((row, r) => [...row].forEach((s, k) => {
      if (s === 'R') gsap.set(g.cell(r, k), { backgroundColor: LC.C.indigo, color: LC.C.paper });
      if (s === 'F') gsap.set(g.cell(r, k), { backgroundColor: LC.C.ochre, color: LC.C.ink });
    }));

  /** The worked-example grid, painted. o: { paint, digits=true, size, y, x }. */
  G.grid = (stage, id, o = {}) => {
    const size = o.size || G.SIZE;
    const g = LC.grid(stage, { id, rows: 3, cols: 3, size, y: o.y ?? G.Y, x: o.x, values: o.digits === false ? undefined : (o.values || VALUES) });
    G.paint(g, o.paint || START);
    return g;
  };

  /** A cell rots: flood it indigo and write its new text (default "2") together. */
  G.rot = (tl, g, r, k, t, v = 2) => {
    LC.ink(tl, g.cell(r, k), t, { dur: 0.3 });
    LC.setGrid(tl, g, r, k, v, t);
  };

  /** Park a cursor on a cell at build time (before it is popped in). */
  G.park = (cur, g, r, k) => {
    const p = g.pos(r, k);
    gsap.set(cur, { x: p.x - g.size / 2, y: p.y - g.size / 2 });
  };
})();
