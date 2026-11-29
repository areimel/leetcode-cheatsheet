// Heap video helpers shared by the top, cap and root scenes.
(function () {
  if (!document.getElementById('heap-lib-css')) {
    const st = document.createElement('style');
    st.id = 'heap-lib-css';
    st.textContent = '.hp-pl { position: absolute; padding: 8px 22px 12px; font-size: 40px; font-weight: 600; white-space: nowrap; }';
    document.head.appendChild(st);
  }
  const NUMS = [3, 2, 3, 1, 2, 4, 5, 5, 6], OUT = [1, 2, 2, 3, 3];

  LC.heap = {
    /**
     * A heap of five fixed slots (LC.tree at its largest shape) plus the nums row above it. Nodes never move: a fill
     * pops the node in, a value change cross-fades its number (LC.swap), an empty fades it out.
     * Returns { S, T, at(i), heap: { init, ink, set }, fly, nums, feed, rootTag }.
     */
    setup(P, tl) {
      const S = `#${P}-stage`, T = LC.tree(S, { id: P + '-t', values: [0, 0, 0, 0, 0], y: 652, width: 440, levelGap: 160, size: 96 });
      const cur = [null, null, null, null, null], base = cur.map(() => LC.C.paper), at = (i) => T.pos(i);
      T.nodes.forEach((n) => { n.innerHTML = ''; });
      gsap.set(T.all(), { opacity: 0 });
      const heap = {
        init(vals, root) {
          vals.forEach((v, i) => { cur[i] = v; T.nodes[i].innerHTML = String(v); gsap.set([T.nodes[i], T.edges[i]].filter(Boolean), { opacity: 1 }); });
          base[0] = root; gsap.set(T.nodes[0], { backgroundColor: root });
        },
        ink(color, t) { base[0] = color; tl.to(T.nodes[0], { backgroundColor: color, duration: 0.25 }, t); },
        /** Move every slot to `vals` at t; slots in `flash` blink sky blue (a swap). */
        set(vals, t, flash = []) {
          cur.forEach((a, i) => {
            const b = vals[i] ?? null, n = T.nodes[i], e = T.edges[i];
            if (a === b) return;
            if (a == null) { // slot fills (a hidden node gets its number just before it pops in)
              if (n._cur || n.childNodes.length) LC.swap(tl, n, b, t - 0.05, { dur: 0.01 }); else n.innerHTML = String(b);
              tl.fromTo(n, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)', immediateRender: false }, t);
              if (e) tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, t);
            } else if (b == null) tl.to([n, e].filter(Boolean), { opacity: 0, duration: 0.25 }, t);
            else LC.swap(tl, n, b, t);
            cur[i] = b;
          });
          flash.forEach((i) => { tl.to(T.nodes[i], { backgroundColor: LC.C.sky, duration: 0.12 }, t); tl.to(T.nodes[i], { backgroundColor: base[i], duration: 0.25 }, t + 0.4); });
        },
      };
      // A copy of a number travels from a to b (centres): sideways first, then down, so it arcs.
      const fly = (v, a, b, t, d = 0.45) => {
        const f = LC.el('div', 'lc-node lc-node--round', LC.$(S), String(v), { left: a.x - 48 + 'px', top: a.y - 48 + 'px' });
        f.style.setProperty('--s', '96px');
        gsap.set(f, { opacity: 0 });
        tl.set(f, { opacity: 1 }, t).to(f, { x: b.x - a.x, duration: d, ease: 'power2.out' }, t).to(f, { y: b.y - a.y, duration: d, ease: 'power2.in' }, t).set(f, { opacity: 0 }, t + d);
      };
      const nums = LC.cells(S, { id: P + '-nums', values: NUMS, y: 450, size: 96, index: false });
      const feed = (i, slot, t) => { tl.to(nums.cells[i], { opacity: 0.4, duration: 0.2 }, t); fly(NUMS[i], { x: nums.cx(i), y: 498 }, at(slot), t); };
      const rootTag = LC.tag(S, { y: 652, size: 96, tx: () => 470 }, { id: P + '-root', text: 'root', color: LC.C.red });
      return { S, T, at, heap, fly, nums, feed, rootTag };
    },

    /** The "out" column: five small cells (1 2 2 3 3) at x 925, each parked on the root slot (opacity 0) until used. */
    outPile(P) {
      const S = `#${P}-stage`;
      const label = LC.label(S, { id: P + '-outl', text: 'out', x: 960, y: 664 });
      const cells = OUT.map((v, k) => LC.cells(S, { id: P + '-out' + k, values: [v], x: 925, y: 700 + k * 90, size: 70, gap: 1, index: false }).cells[0]);
      return { label, cells };
    },
  };
})();
