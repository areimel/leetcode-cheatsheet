/* LC graph family: binary trees, general graphs, tries, plus a current-node token and a loose label.
   Builders only create DOM and return handles + geometry; nothing animates here. Edges are
   LC.draw-able: each is a div as long as the edge, rotated once at build time, drawn parent -> child. */
(function () {
  const headSvg = (w, head) => head
    ? `<svg viewBox="0 0 ${w} 28"><line x1="3" y1="14" x2="${w - 7}" y2="14"/><path d="M${w - 19} 4 L${w - 5} 14 L${w - 19} 24"/></svg>`
    : `<svg viewBox="0 0 ${w} 28"><line x1="3" y1="14" x2="${w - 3}" y2="14"/></svg>`;

  /** One edge from centre a to centre b, trimmed by radius ra / rb so it meets the node borders. */
  function edgeEl(host, id, a, b, ra, rb, head) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
    const len = Math.max(8, Math.round(d - ra - rb));
    const el = LC.el('div', 'lc-arrow lc-edge', host, headSvg(len, head),
      { left: Math.round(a.x + ux * ra) + 'px', top: Math.round(a.y + uy * ra) - 14 + 'px', width: len + 'px' });
    el.id = id;
    gsap.set(el, { rotation: Math.atan2(dy, dx) * 180 / Math.PI, transformOrigin: '0 50%' });
    return el;
  }

  /** A round paper node centred on (x, y). */
  function nodeEl(host, id, x, y, size, html, cls) {
    const el = LC.el('div', 'lc-node lc-node--round' + (cls ? ' ' + cls : ''), host, html,
      { left: Math.round(x - size / 2) + 'px', top: Math.round(y - size / 2) + 'px' });
    el.id = id;
    el.style.setProperty('--s', size + 'px');
    return el;
  }

  /* ---- tree ---- */

  /** Parse a LeetCode level-order array: per index, heap slot (root 1, children 2s, 2s+1) and parent. */
  function parseTree(values) {
    const slot = [], parent = [], left = [], right = [];
    let q = values.length && values[0] != null ? [0] : [], j = 1;
    if (q.length) { slot[0] = 1; parent[0] = -1; }
    for (let h = 0; h < q.length; h++) {
      const p = q[h];
      [['l', 2 * slot[p]], ['r', 2 * slot[p] + 1]].forEach(([side, s]) => {
        if (j < values.length && values[j] != null) {
          slot[j] = s; parent[j] = p; (side === 'l' ? left : right)[p] = j; q.push(j);
        }
        j++;
      });
    }
    return { slot, parent, left, right };
  }

  /**
   * Binary tree from a level-order array (null = missing node). o: { id, values, x=540, y=440,
   * width=860 (span of the deepest row's centres), levelGap=190, size=100 }
   * Returns { nodes, edges (edges[i] = parent -> node i), pos(i), size, parent(i), left(i), right(i), level(i), all() }.
   */
  LC.tree = function (stage, o) {
    const host = LC.$(stage), size = o.size || 100, gap = o.levelGap || 190, cx = o.x ?? 540, top = o.y ?? 440;
    const P = parseTree(o.values), lvl = (s) => 31 - Math.clz32(s);
    const depth = Math.max(1, ...P.slot.filter(Boolean).map((s) => lvl(s) + 1));
    const leaves = 2 ** (depth - 1), w = leaves > 1 ? Math.min((o.width || 860) / (leaves - 1), size * 3) : 0;
    const centre = [];
    P.slot.forEach((s, i) => {
      const l = lvl(s), k = s - 2 ** l, span = leaves / 2 ** l;
      centre[i] = { x: Math.round(cx + ((k + 0.5) * span - 0.5 - (leaves - 1) / 2) * w), y: top + l * gap + size / 2 };
    });
    const T = { size, nodes: [], edges: [], pos: (i) => ({ ...centre[i] }), parent: (i) => P.parent[i] ?? -1,
      left: (i) => P.left[i] ?? -1, right: (i) => P.right[i] ?? -1, level: (i) => lvl(P.slot[i]) };
    P.slot.forEach((s, i) => {
      if (P.parent[i] >= 0) T.edges[i] = edgeEl(host, `${o.id}-e${i}`, centre[P.parent[i]], centre[i], size / 2, size / 2, false);
    });
    P.slot.forEach((s, i) => { T.nodes[i] = nodeEl(host, `${o.id}-n${i}`, centre[i].x, centre[i].y, size, String(o.values[i])); });
    T.all = () => [...T.nodes, ...T.edges].filter(Boolean);
    return T;
  };

  /* ---- general graph ---- */

  /**
   * o: { id, nodes:[{ key, x, y, label? }] (centres), edges:[[a,b],...], directed=false, size=100 }
   * Returns { node(key), edge(a,b), pos(key), nodes:{key:el}, edges:[el] (input order), all() }.
   * Undirected edge(a,b) also finds [b,a]. Two opposite directed edges would overlap: don't.
   */
  LC.graph = function (stage, o) {
    const host = LC.$(stage), size = o.size || 100, at = {}, byKey = {};
    o.nodes.forEach((n) => { at[n.key] = { x: n.x, y: n.y }; });
    const G = { nodes: {}, edges: [], size, pos: (k) => ({ ...at[k] }), node: (k) => G.nodes[k],
      edge: (a, b) => byKey[a + '>' + b] || (o.directed ? undefined : byKey[b + '>' + a]) };
    o.edges.forEach(([a, b]) => {
      const el = edgeEl(host, `${o.id}-e-${a}-${b}`, at[a], at[b], size / 2, size / 2, !!o.directed);
      G.edges.push(el); byKey[a + '>' + b] = el;
    });
    o.nodes.forEach((n) => { G.nodes[n.key] = nodeEl(host, `${o.id}-n-${n.key}`, n.x, n.y, size, String(n.label ?? n.key)); });
    G.all = () => [...Object.values(G.nodes), ...G.edges];
    return G;
  };

  /* ---- trie ---- */

  /** Prefix tree of the words, as nested { ch, prefix, end, kids[] } with kids sorted by letter. */
  function trieOf(words) {
    const root = { ch: '', prefix: '', end: false, kids: [] };
    words.forEach((w) => {
      let cur = root;
      [...w].forEach((ch, i) => {
        let k = cur.kids.find((x) => x.ch === ch);
        if (!k) { k = { ch, prefix: w.slice(0, i + 1), end: false, kids: [] }; cur.kids.push(k); }
        cur = k;
      });
      cur.end = true;
    });
    const sort = (n) => { n.kids.sort((a, b) => (a.ch < b.ch ? -1 : 1)); n.kids.forEach(sort); };
    sort(root);
    return root;
  }

  /**
   * o: { id, words, x=540, y=440, width (span of leaf centres; default fits), levelGap=130, size=84, ends=true (false: end rings start hidden; reveal with LC.trieEnd) }
   * Returns { node(prefix), edge(prefix) (edge into that node), pos(prefix), path(word) -> [root..end] elements,
   * nodes:{prefix:el}, edges:{prefix:el}, size, all() }. The root is prefix ''.
   */
  LC.trie = function (stage, o) {
    const host = LC.$(stage), size = o.size || 84, gap = o.levelGap || 130, root = trieOf(o.words);
    const leafCount = (function count(n) { return n.kids.length ? n.kids.reduce((s, k) => s + count(k), 0) : 1; })(root);
    const pitch = leafCount > 1 ? Math.min((o.width ?? 860) / (leafCount - 1), size * 2.2) : 0;
    const x0 = (o.x ?? 540) - pitch * (leafCount - 1) / 2, top = (o.y ?? 440) + size / 2, rootR = 15;
    let next = 0;
    const at = {};
    (function place(n, depth) {
      n.kids.forEach((k) => place(k, depth + 1));
      const x = n.kids.length ? (at[n.kids[0].prefix].x + at[n.kids[n.kids.length - 1].prefix].x) / 2 : x0 + pitch * next++;
      at[n.prefix] = { x: Math.round(x), y: top + depth * gap };
    })(root, 0);
    const R = { size, nodes: {}, edges: {}, pos: (p) => ({ ...at[p] }), node: (p) => R.nodes[p], edge: (p) => R.edges[p] };
    const walk = (n, f) => { f(n); n.kids.forEach((k) => walk(k, f)); };
    const idOf = (p) => `${o.id}-${p || 'root'}`;
    walk(root, (n) => n.kids.forEach((k) => {
      R.edges[k.prefix] = edgeEl(host, `${idOf(k.prefix)}-e`, at[n.prefix], at[k.prefix], n.prefix ? size / 2 : rootR, size / 2, false);
    }));
    walk(root, (n) => {
      R.nodes[n.prefix] = n.prefix
        ? nodeEl(host, `${idOf(n.prefix)}-n`, at[n.prefix].x, at[n.prefix].y, size, n.ch, n.end ? 'lc-node--end' : '')
        : nodeEl(host, `${idOf('')}-n`, at[''].x, at[''].y, rootR * 2, '', 'lc-node--dot');
    });
    if (o.ends === false) Object.values(R.nodes).forEach((e) => { e.style.setProperty('--ring', 0); e.style.setProperty('--rs', 0.6); });
    R.path = (word) => [...word].reduce((a, _, i) => a.concat(R.nodes[word.slice(0, i + 1)]), [R.nodes['']]);
    R.all = () => [...Object.values(R.nodes), ...Object.values(R.edges)];
    return R;
  };

  /** Reveal one word's end ring (trie built with ends:false): fade + small scale pop. o: { dur=0.3 } */
  LC.trieEnd = (tl, T, word, t, o = {}) =>
    tl.fromTo(T.node(word), { '--ring': 0, '--rs': 0.6 }, { '--ring': 1, '--rs': 1, duration: o.dur || 0.3, ease: 'back.out(1.7)' }, t);

  /* ---- token and label ---- */

  /**
   * "Current node" ring that sits around a node. o: { id, color=LC.C.red, size=100 (the node size) }.
   * Sits at the stage origin until moved: place it with LC.tokenTo or tokenTo(..., { dur: 0 }).
   */
  LC.token = function (stage, o) {
    const ring = (o.size || 100) + 36;
    const t = LC.el('div', 'lc-token', LC.$(stage), '', { width: ring + 'px', height: ring + 'px' });
    t.id = o.id;
    t.style.setProperty('--c', o.color || LC.C.red);
    t._half = ring / 2;
    gsap.set(t, { x: -ring, y: -ring });
    return t;
  };

  /** Move a token to a centre {x,y} (from tree.pos / graph.pos / trie.pos). o: { dur=0.45 } */
  LC.tokenTo = (tl, token, pos, t, o = {}) =>
    tl.to(token, { x: pos.x - token._half, y: pos.y - token._half, duration: o.dur ?? 0.45, ease: 'power2.inOut' }, t);

  /** Small loose caption centred on (x, y). Reveal it with LC.blurIn. o: { id, text, x, y, color } */
  LC.label = function (stage, o) {
    const e = LC.el('div', 'lc-gnote', LC.$(stage), o.text, { left: o.x + 'px', top: o.y + 'px' });
    e.id = o.id;
    if (o.color) e.style.color = o.color;
    gsap.set(e, { xPercent: -50, yPercent: -50 });
    return e;
  };
})();
