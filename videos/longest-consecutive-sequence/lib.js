/* Longest Consecutive Sequence: the worked example (nums, set, run row, status plaque) shared by all scenes. */
LC.longestConsecutive = {
  NUMS: [100, 4, 200, 1, 3, 2],
  RUN: [3, 5, 4, 1],                 // cell indices holding the values 1, 2, 3, 4 (the run)
  SIZE: 135, X: 210,                 // six cells span x 210-1020; labels sit left of the rows
  OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  RED: { bg: LC.C.red, fg: LC.C.paper }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  Q: '<em>x − 1</em> in set?',         // the question every scene asks
  len: (c, i) => c.end(i) - c.t(i),   // length of narration line i of scene c
  /** Plaque in the left column (inline-sized `.lcs-q`); html may use <em>. Hidden until the scene pops it. */
  plaque(stage, id, html, o = {}) {
    if (!document.getElementById('lcs-css')) {
      const s = document.createElement('style');
      s.id = 'lcs-css';
      s.textContent = '.lcs-q { position: absolute; left: 54px; font-size: 40px; white-space: nowrap; } .lcs-stamp { position: absolute; font-size: 64px; }';
      document.head.appendChild(s);
    }
    const el = LC.el('div', 'lc-code lcs-q', LC.$(stage), html, { top: (o.top ?? 1110) + 'px', width: '720px', height: '80px', ...(o.style || {}) });
    el.id = id;
    gsap.set(el, { opacity: 0 });
    return el;
  },
  /**
   * Build the pieces a scene needs. o: { set: true, tag: 'x' cell index, run: true }.
   * Returns { nums, set?, x?, run? }. Everything is visible; hide what enters later.
   */
  setup(stage, id, o = {}) {
    const A = LC.longestConsecutive, R = {};
    R.nums = LC.cells(stage, { id: id + '-nums', values: A.NUMS, x: A.X, y: o.y ?? 450, size: A.SIZE, label: 'nums' });
    if (o.set) R.set = LC.cells(stage, { id: id + '-set', values: A.NUMS, x: A.X, y: 760, size: A.SIZE, index: false, label: 'set' });
    if (o.tag != null) R.x = LC.tag(stage, R.set, { id: id + '-x', text: 'x', color: LC.C.indigo, at: o.tag });
    if (o.run) R.run = LC.cells(stage, { id: id + '-run', values: [100, 2, 3, 4], x: A.X, y: 940, size: A.SIZE, index: false, label: 'run' });
    for (const k of ['nums', 'set', 'run']) if (R[k]) R[k].label.style.fontSize = '40px';
    return R;
  },
};
