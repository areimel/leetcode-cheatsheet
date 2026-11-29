/* Reverse Linked List: the list 1..5 with prev / head / next tags, shared by flip, walk and trap. */
LC.reverseLinkedList = {
  VALUES: [1, 2, 3, 4, 5],
  /** Small note under the two-line code plaque (solution.py does it as one tuple assignment). Returns the element. */
  note(stage, id, top) {
    if (!document.getElementById('rll-css')) {
      const s = document.createElement('style');
      s.id = 'rll-css';
      s.textContent = '.rll-note { position: absolute; left: 346px; width: 640px; font: 500 32px/1.2 var(--lc-serif); color: var(--lc-ink); }';
      document.head.appendChild(s);
    }
    const el = LC.el('div', 'rll-note', document.querySelector(stage), '(Python does both in one tuple assignment)', { top: top + 'px' });
    el.id = id;
    return el;
  },
  /** o: { y, tags: ['prev','head','next'] }. Returns { list, prev?, head?, next?, spot(i) }; everything visible. */
  setup(stage, id, o = {}) {
    const R = {}, want = o.tags || [];
    R.list = LC.list(stage, { id: id + '-list', values: LC.reverseLinkedList.VALUES, y: o.y || 740, nulls: 'both' });
    if (want.includes('prev')) R.prev = LC.tag(stage, R.list, { id: id + '-prev', text: 'prev', color: LC.C.indigo, dir: 'down', at: 'L' });
    if (want.includes('head')) R.head = LC.tag(stage, R.list, { id: id + '-head', text: 'head', color: LC.C.red, at: 0 });
    if (want.includes('next')) R.next = LC.tag(stage, R.list, { id: id + '-next', text: 'next', color: LC.C.ochre, at: 1, light: true });
    R.spot = (i) => R.list.tx(i > 4 ? 'R' : i);
    return R;
  },
};
