/* Validate BST: shared setup. The two trees (same shape), (low, high) range plaques, ticks, red edges, verdict. */
(function () {
  if (!document.getElementById('vbst-lib-css')) {
    const st = document.createElement('style');
    st.id = 'vbst-lib-css';
    st.textContent = `
      .vbst-range { position: absolute; white-space: nowrap; padding: 8px 18px 10px; background: var(--lc-paper-hi); border: 4px solid var(--lc-ink);
        border-radius: 8px; box-shadow: 4px 4px 0 rgba(38, 34, 31, 0.28); font: 600 44px/1 var(--lc-serif); color: var(--lc-ink); }
      .vbst-tick { position: absolute; width: 52px; height: 52px; border-radius: 50%; background: var(--lc-green); border: 4px solid var(--lc-ink); }
      .vbst-tick svg { width: 100%; height: 100%; }
      .vbst-verdict { position: absolute; left: 0; top: 1100px; width: 1080px; display: flex; justify-content: center; }
      .vbst-verdict .lc-stamp { position: static; font-size: 60px; padding: 8px 30px 14px; }`;
    document.head.appendChild(st);
  }

  const v = LC.vbst = {
    EXAMPLE: [5, 1, 4, null, null, 3, 6],     // article example, false
    DEEP: [10, 5, 15, null, null, 6, 20],     // article's deep violation, false
    /** Tree in the same place in every scene (root centre y 515, leaves y 995). */
    tree: (stage, id, values = v.EXAMPLE, o = {}) =>
      LC.tree(stage, { id, values, x: 540, y: 450, width: 700, levelGap: 240, size: 130, ...o }),

    /** Range plaque centred on (x, y). Reveal with LC.pop. */
    range(stage, id, html, x, y) {
      const el = LC.el('div', 'vbst-range', LC.$(stage), html, { left: x + 'px', top: y + 'px' });
      el.id = id;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      return el;
    },

    /** Where node i's range plaque sits in the example tree: root right, left child above-left, right child above-right. */
    spot(T, i) {
      const p = T.pos(i);
      if (i === 0) return { x: p.x + 215, y: p.y };
      return { x: p.x + (i === 1 ? -70 : 105), y: p.y - 125 };
    },

    /** Indigo ring parked (hidden) on the root; reveal with LC.pop, move with LC.tokenTo. */
    rootToken(tl, stage, id, T) {
      const tok = LC.token(stage, { id, color: LC.C.indigo, size: T.size }), p = T.pos(0);
      tl.set(tok, { x: p.x - tok._half, y: p.y - tok._half }, 0);
      return tok;
    },

    /** Green tick beside the midpoint of the edge into node i. dx shifts it sideways. */
    tick(stage, T, id, i, dx) {
      const a = T.pos(T.parent(i)), b = T.pos(i);
      const el = LC.el('div', 'vbst-tick', LC.$(stage),
        '<svg viewBox="0 0 52 52"><path d="M14 27 L23 36 L39 17" fill="none" stroke="#f4ecd6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        { left: Math.round((a.x + b.x) / 2 + dx - 26) + 'px', top: Math.round((a.y + b.y) / 2 - 26) + 'px' });
      el.id = id;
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

    /** Centred stamp at y 1100. */
    verdict(stage, id, text) {
      const w = LC.el('div', 'vbst-verdict', LC.$(stage), '');
      const s = LC.el('div', 'lc-stamp', w, text);
      s.id = id;
      return s;
    },
  };
})();
