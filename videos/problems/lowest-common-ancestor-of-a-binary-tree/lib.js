/* LCA: shared setup. The worked tree [3,5,1,6,2,0,8,null,null,7,4], badges, red edges, notes. */
(function () {
  if (!document.getElementById('lca-lib-css')) {
    const st = document.createElement('style');
    st.id = 'lca-lib-css';
    st.textContent = `
      .lca-badge { position: absolute; width: 62px; height: 62px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
        background: var(--lc-paper-hi); border: 5px solid var(--lc-ink); box-shadow: 4px 4px 0 rgba(38, 34, 31, 0.28);
        font: 700 40px/1 var(--lc-serif); color: var(--lc-ink); }
      .lca-badge--null { background: var(--lc-paper); border-style: dashed; color: var(--lc-line); box-shadow: none; }
      .lca-note { position: absolute; left: 0; width: 1080px; text-align: center; white-space: nowrap; font: 600 50px/1 var(--lc-mono); color: var(--lc-ink); }
      .lca-verdict { position: absolute; left: 0; top: 1112px; width: 1080px; display: flex; justify-content: center; }
      .lca-verdict .lc-stamp { position: static; font-size: 56px; padding: 8px 30px 14px; }`;
    document.head.appendChild(st);
  }
  // array index of each node, by value
  const N = { 3: 0, 5: 1, 1: 2, 6: 3, 2: 4, 0: 5, 8: 6, 7: 9, 4: 10 };
  const lca = LC.lca = {
    V: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], N,
    tree: (stage, id, o = {}) => LC.tree(stage, { id, values: lca.V, x: 540, y: 450, width: 800, levelGap: 175, size: 100, ...o }),

    /** Round badge by the node with value v. side -1 left / +1 right; down puts it at the lower corner. o: { color, nul } */
    badge(stage, T, id, text, v, side, down, o = {}) {
      const p = T.pos(N[v]), d = Math.round(T.size * 0.4), el = LC.el('div', 'lca-badge' + (o.nul ? ' lca-badge--null' : ''), LC.$(stage), String(text),
        { left: p.x + side * d - 31 + 'px', top: p.y + (down ? d : -d) - 31 + 'px' });
      el.id = id;
      if (o.color) el.style.background = o.color;
      return el;
    },
    /** Monospace line centred at y. */
    note(stage, id, html, y) {
      const el = LC.el('div', 'lca-note', LC.$(stage), html, { top: y + 'px' });
      el.id = id;
      return el;
    },
    /** Red copy of the edge into the node with value v, to draw with LC.draw. */
    redEdge(stage, T, id, v, color = LC.C.red) {
      const e = T.edges[N[v]].cloneNode(true);
      e.id = id;
      e.style.color = color;
      LC.$(stage).appendChild(e);
      return e;
    },
    /** Ink the two targets p and q (values) and pop their p / q badges. Returns [bp, bq]. */
    marks(tl, stage, T, id, pv, qv, t) {
      const bp = lca.badge(stage, T, id + '-bp', 'p', pv, -1, true, { color: LC.C.coral }), bq = lca.badge(stage, T, id + '-bq', 'q', qv, 1, true, { color: LC.C.teal });
      LC.ink(tl, T.nodes[N[pv]], t, lca.ink.p); LC.ink(tl, T.nodes[N[qv]], t + 0.15, lca.ink.q);
      LC.pop(tl, bp, t); LC.pop(tl, bq, t + 0.15);
      return [bp, bq];
    },
    /** Stamp under the tree. */
    verdict(stage, id, text) {
      const w = LC.el('div', 'lca-verdict', LC.$(stage), '');
      const s = LC.el('div', 'lc-stamp', w, text);
      s.id = id;
      return s;
    },
    ink: { p: { bg: LC.C.coral, fg: LC.C.ink }, q: { bg: LC.C.teal, fg: LC.C.ink }, ans: { bg: LC.C.red, fg: LC.C.paper } },
  };
})();
