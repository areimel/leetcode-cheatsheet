/* LRU Cache: the picture shared by pair, walk and trap: a doubly linked list between two sentinels, plus the key map. */
LC.lru = {
  Y: 520,
  MAP: { x: 54, y: 820, keyWidth: 150, valWidth: 185 },
  css() {
    if (document.getElementById('lru-css')) return;
    const s = document.createElement('style');
    s.id = 'lru-css';
    s.textContent = '.lru-op { left: 480px; top: 1030px; width: 440px; height: 86px; box-sizing: border-box; font-size: 40px; display: flex; align-items: center; justify-content: center; padding: 0; }'
      + ' .lru-stamp { left: 940px; top: 1036px; font-size: 44px; }';
    document.head.appendChild(s);
  },
  /**
   * Five fixed tiles from LC.list: head sentinel (idx 0), keys 1-3 (idx 1-3), tail sentinel (idx 4).
   * place(which, slot) sets a tile's slot at build time, go(tl, which, slot, t) slides it. `which` is a key or 'tail'.
   * Arrow i sits between slot i and i + 1. Every key tile starts hidden.
   */
  board(stage, id, o = {}) {
    LC.lru.css();
    const L = LC.list(stage, { id, values: ['', 1, 2, 3, ''], y: o.y ?? LC.lru.Y });
    const B = { L, head: L.nodes[0], tail: L.nodes[4], arrows: L.arrows, n: { 1: L.nodes[1], 2: L.nodes[2], 3: L.nodes[3] } };
    const idx = { 1: 1, 2: 2, 3: 3, tail: 4 }, el = (w) => (w === 'tail' ? B.tail : B.n[w]);
    [B.head, B.tail].forEach((n, i) => { n.classList.add('lc-node--dummy'); n.textContent = i ? 'tail' : 'head'; });
    B.dx = (w, slot) => (slot - idx[w]) * L.pitch;
    B.place = (w, slot) => gsap.set(el(w), { x: B.dx(w, slot) });
    B.go = (tl, w, slot, t, p = {}) => tl.to(el(w), { x: B.dx(w, slot), duration: p.dur || 0.5, ease: 'power3.inOut' }, t);
    LC.hide([B.n[1], B.n[2], B.n[3], ...B.arrows]);
    return B;
  },
  /** The op plaque (swap its text) and the red answer stamp, both under the map. */
  op(stage, id, text) {
    const op = LC.el('div', 'lc-code lru-op', LC.$(stage), text);
    op.id = id + '-op';
    LC.hide(op);
    return op;
  },
};
