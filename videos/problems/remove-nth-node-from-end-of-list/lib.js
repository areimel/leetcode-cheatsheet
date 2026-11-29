/* Remove Nth Node From End: the list 1..5 with a dummy head, fast / slow tags and the gap bracket (gap, walk). */
LC.removeNth = {
  VALUES: [1, 2, 3, 4, 5],
  /** o: { y=700, fast=0, slow=0 }. Returns { list, fast, slow }; everything visible. Index 0 is the dummy. */
  setup(stage, id, o = {}) {
    const R = {};
    R.list = LC.list(stage, { id: id + '-list', values: LC.removeNth.VALUES, y: o.y || 700, dummy: true });
    R.fast = LC.tag(stage, R.list, { id: id + '-fast', text: 'fast', color: LC.C.red, at: o.fast ?? 0 });
    R.slow = LC.tag(stage, R.list, { id: id + '-slow', text: 'slow', color: LC.C.teal, dir: 'down', at: o.slow ?? 0, light: true });
    return R;
  },
  /** A bracket under a row spanning n steps from node `from` (centre to centre). o: { from, n=2, y, label, size=40 }.
   *  Starts hidden; slide it with LC.slide(tl, el, k * list.pitch, t). */
  bracket(stage, id, list, o) {
    const n = o.n ?? 2, el = LC.el('div', '', LC.$(stage), '', {
      position: 'absolute', left: list.cx(o.from) + 'px', top: o.y + 'px', width: n * list.pitch + 'px', height: (o.h || 26) + 'px',
      border: '5px solid ' + LC.C.ink, borderTop: 'none', opacity: 0 });
    el.id = id;
    if (o.label) LC.el('span', '', el, o.label, { position: 'absolute', top: '36px', left: 0, width: '100%', textAlign: 'center',
      font: `600 ${o.size || 40}px var(--lc-serif)`, color: LC.C.ink, whiteSpace: 'nowrap' });
    return el;
  },
};
