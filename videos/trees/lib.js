/* Trees: shared setup for every scene. The one worked tree, number badges, notes, red edge copies. */
(function () {
  if (!document.getElementById('trees-lib-css')) {
    const st = document.createElement('style');
    st.id = 'trees-lib-css';
    st.textContent = `
      .trees-badge { position: absolute; width: 68px; height: 68px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
        background: var(--lc-paper-hi); border: 5px solid var(--lc-ink); box-shadow: 4px 4px 0 rgba(38, 34, 31, 0.28);
        font: 700 44px/1 var(--lc-serif); color: var(--lc-ink); }
      .trees-note { position: absolute; white-space: nowrap; font: 600 46px/1 var(--lc-serif); color: var(--lc-ink); }
      .trees-verdict { position: absolute; left: 0; top: 1100px; width: 1080px; display: flex; justify-content: center; }
      .trees-verdict .lc-stamp { position: static; font-size: 60px; padding: 8px 30px 14px; }`;
    document.head.appendChild(st);
  }

  const trees = LC.trees = {
    V: [10, 5, 15, null, null, 6, 20],
    // The worked tree: same place in every scene (root centre y 515, leaves y 995).
    tree: (stage, id, o = {}) => LC.tree(stage, { id, values: trees.V, x: 540, y: 450, width: 700, levelGap: 240, size: 130, ...o }),

    /** Round number badge touching the upper corner of node i. side: -1 upper-left, +1 upper-right. */
    badge(stage, T, id, text, i, side) {
      const p = T.pos(i), d = Math.round(T.size * 0.37);
      const el = LC.el('div', 'trees-badge', LC.$(stage), String(text), { left: p.x + side * d - 34 + 'px', top: p.y - d - 34 + 'px' });
      el.id = id;
      return el;
    },

    /** Upright text centred on (x, y), 46 px. */
    note(stage, id, text, x, y) {
      const el = LC.el('div', 'trees-note', LC.$(stage), text, { left: x + 'px', top: y + 'px' });
      el.id = id;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      return el;
    },

    /** Red copy of the edge into node i, to be drawn with LC.draw. */
    redEdge(stage, T, id, i) {
      const e = T.edges[i].cloneNode(true);
      e.id = id;
      e.style.color = LC.C.red;
      LC.$(stage).appendChild(e);
      return e;
    },

    /** Centred stamp at y 1100. Returns the stamp element. */
    verdict(stage, id, text) {
      const w = LC.el('div', 'trees-verdict', LC.$(stage), '');
      const s = LC.el('div', 'lc-stamp', w, text);
      s.id = id;
      return s;
    },
  };
})();
