/* Backtracking: the decision tree of Subsets [1, 2, 3], shared by choose, right, record and recap. */
LC.bt = {
  // [key, label, x, y] (centres); the layout is the same in every chapter.
  NODES: [['e', '[ ]', 540, 480], [1, '1', 260, 650], [2, '2', 620, 650], [3, '3', 900, 650],
    [12, '1,2', 160, 820], [13, '1,3', 360, 820], [23, '2,3', 720, 820], [123, '1,2,3', 160, 990]],
  EDGES: [['e', 1], ['e', 2], ['e', 3], [1, 12], [1, 13], [2, 23], [12, 123]],
  MUTED: { bg: '#d6cba9', fg: '#5a5247' },   // a node whose subtree is finished, a cell that is behind the start
  CORAL: { bg: LC.C.coral, fg: LC.C.ink },
  TEAL: { bg: LC.C.teal, fg: LC.C.ink },
  /** The full directed tree, all pieces present. o: { labels = true, size = 120 }. Returns the LC.graph handle. */
  tree(stage, id, o = {}) {
    const B = LC.bt, G = LC.graph(stage, { id, directed: true, size: o.size || 120,
      nodes: B.NODES.map(([key, label, x, y]) => ({ key, label: o.labels === false ? '' : label, x, y })), edges: B.EDGES });
    B.NODES.forEach(([k, l]) => { G.node(k).style.fontSize = l.length > 3 ? '32px' : l.length > 1 ? '38px' : ''; });
    return G;
  },
  /** Hide every node not in `built`, and every edge touching one (they enter on their own cue). */
  hideUnbuilt(G, built) {
    const has = (k) => built.map(String).includes(String(k));
    LC.bt.NODES.forEach(([k]) => { if (!has(k)) LC.hide(G.node(k)); });
    LC.bt.EDGES.forEach(([a, b]) => { if (!has(a) || !has(b)) gsap.set(G.edge(a, b), { opacity: 0 }); });
  },
  /** Paint finished nodes muted (build time). */
  mute(G, keys) { keys.forEach((k) => gsap.set(G.node(k), { backgroundColor: LC.bt.MUTED.bg, color: LC.bt.MUTED.fg })); },
  /** Token ring parked on node k. */
  token(stage, id, G, k) {
    const tok = LC.token(stage, { id, size: G.size }), p = G.pos(k);
    gsap.set(tok, { x: p.x - tok._half, y: p.y - tok._half });
    return tok;
  },
};
