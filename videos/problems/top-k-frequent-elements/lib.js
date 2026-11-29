/* Top K Frequent Elements: shared pieces of the worked example (nums, count map, buckets, answer). */
LC.topK = {
  NUMS: [1, 1, 1, 2, 2, 3], COUNTS: [[1, 3], [2, 2], [3, 1]],
  BUCKETS: ['', '3', '2', '1', '', '', ''],            // index = count, value = the number seen that often
  OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  RED: { bg: LC.C.red, fg: LC.C.paper }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  /** nums row (size 150, 6 cells: x 102-977). */
  nums(stage, id, o = {}) {
    return LC.cells(stage, { id: id + '-nums', values: o.values || LC.topK.NUMS, y: o.y ?? 470, size: o.size || 150, label: o.label || 'nums · k = 2' });
  },
  /** count map; `filled` writes 1|3, 2|2, 3|1 at build time (no animation) so a scene can start with it. */
  countMap(stage, id, o) {
    const M = LC.map(stage, { id: id + '-count', x: o.x, y: o.y, rows: 3, keyWidth: o.w || 230, valWidth: o.w || 230, title: 'count' });
    if (o.filled) LC.topK.COUNTS.forEach(([k, v], r) => { M.rows[r].kt.textContent = k; M.rows[r].vt.textContent = v; M.rows[r].key = String(k); gsap.set([M.rows[r].kt, M.rows[r].vt], { opacity: 1 }); });
    return M;
  },
  /** 7 bucket cells (indices 0-6, size 134 fills the width). `filled` shows 3, 2, 1 in buckets 1-3, inked teal. */
  buckets(stage, id, o) {
    const B = LC.cells(stage, { id: id + '-buckets', values: o.filled ? LC.topK.BUCKETS : LC.topK.BUCKETS.map(() => ''), y: o.y, size: 134, label: 'buckets' });
    if (o.filled) gsap.set(B.cells.slice(1, 4), { backgroundColor: LC.C.teal, color: LC.C.ink });
    return B;
  },
  /** answer row of k = 2 empty cells beside its label. */
  answer(stage, id, y) {
    return LC.cells(stage, { id: id + '-answer', values: ['', ''], x: 340, y, size: 134, index: false, label: 'answer<br/>k = 2' });
  },
  /** Plaque/stamp positions shared by hook, walk and extra: inject once. */
  css() {
    if (document.getElementById('topk-css')) return;
    const s = document.createElement('style');
    s.id = 'topk-css';
    s.textContent = '.topk-q { font-size: 44px; } .topk-stamp { font-size: 64px; padding: 8px 28px 12px; }';
    document.head.appendChild(s);
  },
};
LC.topK.css();
