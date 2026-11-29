/* Linked List Cycle: the 3 -> 2 -> 0 -> -4 list with -4 pointing back to 2, shared by hook, speeds, walk and recap. */
LC.llc = {
  VALUES: [3, 2, 0, -4],
  /** o: { y, size }. Returns { list, back }; the back arrow (-4 to 2) is drawn below the row, hidden until LC.arcDraw. */
  setup(stage, id, o = {}) {
    const y = o.y ?? 640, size = o.size || 110;
    const list = LC.list(stage, { id: id + '-list', values: LC.llc.VALUES, y, size });
    const base = y + size;
    const back = LC.arc(stage, { id: id + '-back', from: { x: list.cx(3) + 30, y: base }, to: { x: list.cx(1) + 30, y: base + 4 }, height: -130, color: LC.C.ink });
    if (o.static) gsap.set([back._path, back._head], { opacity: 1 });
    return { list, back };
  },
  /** A wide code plaque, ready for LC.swap (explicit size). */
  plaque(stage, id, html, o = {}) {
    const p = LC.el('div', 'lc-code', LC.$(stage), html, { left: (o.left ?? 220) + 'px', top: (o.top ?? 1000) + 'px', width: (o.width || 640) + 'px', height: '92px', padding: '0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: (o.fs || 44) + 'px' });
    p.id = id;
    return p;
  },
};
