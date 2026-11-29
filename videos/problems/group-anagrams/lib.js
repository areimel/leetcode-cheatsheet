/* Group Anagrams: the six-word picture (words row, groups map) shared by hook, key, walk, trap and recap. */
LC.groupAnagrams = {
  WORDS: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
  KEYS: ['a1 e1 t1', 'a1 e1 t1', 'a1 n1 t1', 'a1 e1 t1', 'a1 n1 t1', 'a1 b1 t1'], // non-zero letters of the 26-slot count
  GROUP: [0, 0, 1, 0, 1, 2],
  SIZE: 160, ROW_Y: 450, MAP_X: 72, MAP_Y: 815, MAP_KW: 380, MAP_VW: 560,
  /** Cell inks, by group: teal = group 1, lavender = group 2, sky = group 3 (ochre stays for compare/lookup). */
  HUES: [{ bg: LC.C.teal, fg: LC.C.ink }, { bg: LC.C.lavender, fg: LC.C.ink }, { bg: LC.C.sky, fg: LC.C.ink }],
  PAPER: { bg: LC.C.paper, fg: LC.C.ink },
  hue(i) { return LC.groupAnagrams.HUES[LC.groupAnagrams.GROUP[i]]; },
  css() {
    if (document.getElementById('ga-css')) return;
    const s = document.createElement('style');
    s.id = 'ga-css';
    s.textContent = '.ga-plaque { box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: 0 24px; white-space: pre; }'
      + ' .ga-val { position: absolute; display: flex; align-items: center; justify-content: center; font: 600 46px/1 var(--lc-serif); color: var(--lc-ink); white-space: nowrap; }'
      + ' .ga-label { position: absolute; font: 600 40px/1 var(--lc-serif); letter-spacing: 0.03em; color: var(--lc-line); white-space: nowrap; }';
    document.head.appendChild(s);
  },
  /** The six words as one row of cells (index numbers, label "words"). */
  row(stage, id, o = {}) {
    const G = LC.groupAnagrams; G.css();
    const row = LC.cells(stage, { id, values: G.WORDS, y: G.ROW_Y, size: G.SIZE, label: 'words', ...o });
    if (row.label) row.label.style.left = '420px'; // clear of the i tag standing on cell 0
    return row;
  },
  /** The empty `groups` map: key | list, three rows. */
  map(stage, id) {
    const G = LC.groupAnagrams;
    return LC.map(stage, { id, x: G.MAP_X, y: G.MAP_Y, rows: 3, keyWidth: G.MAP_KW, valWidth: G.MAP_VW, title: 'groups' });
  },
  /** Texts for the value cell of map row r, stacked and hidden: reveal #0 on the put, then grow(). */
  vals(stage, id, M, r, texts) {
    const G = LC.groupAnagrams, top = G.MAP_Y + 56 + r * 91;
    const els = texts.map((t, k) => LC.el('div', 'ga-val', LC.$(stage), t, { left: G.MAP_X + G.MAP_KW - 5 + 'px', top: top + 'px', width: G.MAP_VW + 'px', height: '96px' }));
    els.forEach((e, k) => { e.id = `${id}-${k}`; });
    LC.hide(els);
    return els;
  },
  /** Cross-fade value k-1 into value k. */
  grow(tl, els, k, t) { tl.to(els[k - 1], { opacity: 0, duration: 0.2 }, t); tl.to(els[k], { opacity: 1, duration: 0.25 }, t + 0.1); },
  /** A navy code plaque of fixed size (so LC.swap can change its text). o: { top, left?, width, height=92, size=44 }. */
  plaque(stage, id, html, o) {
    const G = LC.groupAnagrams, h = o.height || 92; G.css();
    const e = LC.el('div', 'lc-code ga-plaque', LC.$(stage), html, { top: o.top + 'px', left: (o.left ?? (1080 - o.width) / 2) + 'px', width: o.width + 'px', height: h + 'px', fontSize: (o.size || 44) + 'px' });
    e.id = id;
    return e;
  },
  label(stage, id, html, left, top) {
    LC.groupAnagrams.css();
    const e = LC.el('div', 'ga-label', LC.$(stage), html, { left: left + 'px', top: top + 'px' });
    e.id = id;
    return e;
  },
};
