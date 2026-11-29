/* Shared setup for the dp-2d video: the worked LCS table ("abcde" vs "ace" = 3) and its labels. */
LC.dp2d = (function () {
  const D = {
    rowLabels: ['""', 'a', 'b', 'c', 'd', 'e'], colLabels: ['""', 'a', 'c', 'e'],
    table: [[0, 0, 0, 0], [0, 1, 1, 1], [0, 1, 1, 1], [0, 1, 2, 2], [0, 1, 2, 2], [0, 1, 2, 3]],
    edge: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], // the zero row and column
    matches: [[1, 1], [3, 2], [5, 3]],
    X: 200, Y: 490, SIZE: 120, HEAD_Y: 454, // table position shared by hook, edge, match and walk (no jump on cuts)
  };
  /** The 6 x 4 labelled table at the shared position; `o` overrides any LC.grid option. */
  D.grid = (stage, id, o = {}) => LC.grid(stage, { id, rows: 6, cols: 4, x: D.X, y: D.Y, size: D.SIZE, rowLabels: D.rowLabels, colLabels: D.colLabels, ...o });
  /** Table values with only the zero edge written. */
  D.edgeValues = () => D.table.map((row, r) => row.map((v, c) => (r === 0 || c === 0 ? v : null)));
  /** Set the background colour of listed [r, c] cells at build time. */
  D.tint = (g, cells, color) => cells.forEach(([r, c]) => gsap.set(g.cell(r, c), { backgroundColor: color }));
  D.tintEdge = (g) => D.tint(g, D.edge, LC.C.sky);
  D.tintMatches = (g) => D.tint(g, D.matches, LC.C.teal);
  return D;
})();
