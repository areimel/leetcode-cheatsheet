/* Invert Binary Tree: shared setup. The worked tree [4,2,7,1,3,6,9], node moves, arcs, notes. */
(function () {
  const inv = LC.invertBinaryTree = {
    V: [4, 2, 7, 1, 3, 6, 9],
    // index: 0=4 root, 1=2, 2=7, 3=1, 4=3, 5=6, 6=9. Leaves y 970, root centre y 510.
    tree(stage, id, o = {}) {
      const T = LC.tree(stage, { id, values: inv.V, x: 540, y: 450, width: 720, levelGap: 230, size: 120, ...o });
      T._off = {};   // current x offset of each node / edge element, by key
      return T;
    },
    _to(tl, T, el, key, dx, t, o = {}) {
      T._off[key] = (T._off[key] || 0) + dx;
      tl.to(el, { x: T._off[key], ...(o.y != null ? { y: o.y } : {}), duration: o.dur || 0.7, ease: 'power2.inOut' }, t);
    },
    /** Two sibling leaves trade places: one hops over, one under. */
    swapPair(tl, T, a, b, t) {
      const dx = T.pos(b).x - T.pos(a).x;
      inv._to(tl, T, T.nodes[a], 'n' + a, dx, t);
      inv._to(tl, T, T.nodes[b], 'n' + b, -dx, t);
      tl.to(T.nodes[a], { y: -70, duration: 0.35, ease: 'power2.out' }, t).to(T.nodes[a], { y: 0, duration: 0.35, ease: 'power2.in' }, t + 0.35);
      tl.to(T.nodes[b], { y: 70, duration: 0.35, ease: 'power2.out' }, t).to(T.nodes[b], { y: 0, duration: 0.35, ease: 'power2.in' }, t + 0.35);
    },
    /** The 2-subtree and the 7-subtree trade places as rigid pieces (their own inner edges travel with them). */
    swapSubtrees(tl, T, t) {
      const dx = T.pos(2).x - T.pos(1).x;
      [[[1, 3, 4], [3, 4], dx], [[2, 5, 6], [5, 6], -dx]].forEach(([nodes, edges, d]) => {
        nodes.forEach((i) => inv._to(tl, T, T.nodes[i], 'n' + i, d, t, { dur: 0.8 }));
        edges.forEach((i) => inv._to(tl, T, T.edges[i], 'e' + i, d, t, { dur: 0.8 }));
      });
    },
    /** Two curved arrows under the tree: the two subtrees exchange. */
    arcs(stage, id, T) {
      const a = T.pos(1).x, b = T.pos(2).x, y = 1060;
      return [
        LC.arc(stage, { id: id + '-a', from: { x: a, y }, to: { x: b - 20, y }, height: -55, color: LC.C.coral }),
        LC.arc(stage, { id: id + '-b', from: { x: b, y: y + 12 }, to: { x: a + 20, y: y + 12 }, height: -100, color: LC.C.teal }),
      ];
    },
    teal: { bg: LC.C.teal, fg: LC.C.ink },
    coral: { bg: LC.C.coral, fg: LC.C.ink },
    /** Code plaque, left edge x, top y. */
    code(stage, id, html, x, y, size = 44) {
      const el = LC.el('div', 'lc-code', LC.$(stage), html, { left: x + 'px', top: y + 'px', fontSize: size + 'px' });
      el.id = id;
      return el;
    },
  };
})();
