/* Serialize / Deserialize: the one worked tree, its 11-token string, notes and the verdict stamp. */
(function () {
  if (!document.getElementById('serde-css')) {
    const st = document.createElement('style');
    st.id = 'serde-css';
    st.textContent = `
      .serde-note { position: absolute; white-space: nowrap; font: 600 46px/1 var(--lc-serif); color: var(--lc-ink); }
      .serde-hash { font: 700 64px/1 var(--lc-serif); color: #8a5a00; }
      .serde-verdict { position: absolute; left: 0; top: 1110px; width: 1080px; display: flex; justify-content: center; }
      .serde-verdict .lc-stamp { position: static; font-size: 60px; padding: 8px 30px 14px; }`;
    document.head.appendChild(st);
  }
  const S = LC.serde = {
    V: [1, 2, 3, null, null, 4, 5],
    TOK: ['1', '2', '#', '#', '3', '4', '#', '#', '5', '#', '#'],
    HASH: [2, 3, 6, 7, 9, 10],                      // token indices that are null markers
    NODE: [0, 1, 4, 5, 8],                          // token indices that are nodes (preorder 1,2,3,4,5)
    TREE_OF: { 0: 0, 1: 1, 4: 2, 5: 5, 8: 6 },      // token index -> tree array index
    OCHRE: { bg: LC.C.ochre, fg: LC.C.ink }, CORAL: { bg: LC.C.coral, fg: LC.C.ink },
    TEAL: { bg: LC.C.teal, fg: LC.C.ink }, PAPER: { bg: LC.C.paper, fg: LC.C.ink },

    tree: (stage, id) => LC.tree(stage, { id, values: S.V, x: 540, y: 430, width: 700, levelGap: 200, size: 110 }),
    /** The 11-token string as separate tiles, centred, y 1010. */
    row: (stage, id) => LC.cells(stage, { id, values: S.TOK, y: 1010, size: 78, gap: 8, index: false }),

    note(stage, id, text, x, y, cls) {
      const el = LC.el('div', 'serde-note' + (cls ? ' ' + cls : ''), LC.$(stage), text, { left: x + 'px', top: y + 'px' });
      el.id = id;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      return el;
    },
    /** Centre of the empty child slot (side -1 left, +1 right) under tree node i. */
    slot(T, i, side) { const p = T.pos(i); return { x: p.x + side * 58, y: p.y + 105 }; },
    verdict(stage, id, text) {
      const w = LC.el('div', 'serde-verdict', LC.$(stage), '');
      const s = LC.el('div', 'lc-stamp', w, text);
      s.id = id;
      return s;
    },
  };
})();
