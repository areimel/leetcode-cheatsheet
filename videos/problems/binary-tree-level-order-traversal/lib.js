/* Level order: shared setup. The worked tree, the two-slot queue, the result chips. */
(function () {
  if (!document.getElementById('lo-lib-css')) {
    const st = document.createElement('style');
    st.id = 'lo-lib-css';
    st.textContent = `
      .lo-results { position: absolute; left: 0; top: 1090px; width: 1080px; display: flex; justify-content: center; gap: 26px; }
      .lo-results .lc-code { position: relative; font-size: 44px; padding: 10px 24px 14px; }
      .lo-note { position: absolute; white-space: nowrap; font: 600 46px/1 var(--lc-serif); color: var(--lc-ink); }
      .lo-note--light { color: var(--lc-paper); }
`;
    document.head.appendChild(st);
  }

  const lo = LC.levelOrder = {
    V: [3, 9, 20, null, null, 15, 7],
    LEVEL: [LC.C.coral, LC.C.teal, LC.C.ochre],   // level 0, 1, 2
    NODE_LEVEL: { 0: 0, 1: 1, 2: 1, 5: 2, 6: 2 },
    /** The worked tree: same place in every scene (nodes y 450-940). */
    tree: (stage, id, o = {}) => LC.tree(stage, { id, values: lo.V, x: 540, y: 450, width: 420, levelGap: 190, size: 110, ...o }),
    /** Two-slot queue, empty, y 985. Set `light` on a dark ground. */
    queue(stage, id, light) {
      const Q = LC.cells(stage, { id, values: ['', ''], y: 985, size: 100, index: false, label: 'queue' });
      if (light) Q.label.style.color = LC.C.paper;
      return Q;
    },
    /** Ink node i with its level colour (or `color`). */
    ink(tl, T, i, t, color) { LC.ink(tl, T.nodes[i], t, { bg: color || lo.LEVEL[lo.NODE_LEVEL[i]], fg: color === LC.C.red ? LC.C.paper : LC.C.ink }); },
    /** Row of hidden result chips at y 1090, one per text, each tinted with colours[k]. Reveal with LC.pop. */
    results(stage, id, texts, colors) {
      const row = LC.el('div', 'lo-results', LC.$(stage), '');
      return texts.map((tx, k) => {
        const el = LC.el('div', 'lc-code', row, tx);
        el.id = `${id}-${k}`;
        gsap.set(el, { backgroundColor: colors[k], color: LC.C.ink, opacity: 0 });
        return el;
      });
    },
    /** Text centred on (x, y). */
    note(stage, id, text, x, y, light) {
      const el = LC.el('div', 'lo-note' + (light ? ' lo-note--light' : ''), LC.$(stage), text, { left: x + 'px', top: y + 'px' });
      el.id = id;
      gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
      return el;
    },
  };
})();
