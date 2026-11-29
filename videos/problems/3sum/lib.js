/* 3Sum: setup shared by the scenes. The worked example row, pointer tags, sum plaque, found-triplet plaques. */
LC.threeSum = (() => {
  const U = [-1, 0, 1, 2, -1, -4];   // nums from the article
  const V = [-4, -1, -1, 0, 1, 2];   // the same, sorted
  const f = (n) => (n < 0 ? '−' + -n : String(n));

  if (!document.getElementById('ts-style')) {
    const s = document.createElement('style');
    s.id = 'ts-style';
    s.textContent = '.ts-plaque { width: 700px; height: 104px; padding: 0 !important; font-size: 48px !important; display: flex; align-items: center; justify-content: center; }' +
      '.ts-plaque .lc-swap { white-space: pre; }' +
      '.ts-found { padding: 8px 24px 10px !important; font-size: 38px !important; }';
    document.head.appendChild(s);
  }

  /** Six-cell row at y 740 (size 120, x 192-887). Values are formatted with a true minus sign. */
  const row = (stage, id, vals = V) => LC.cells(stage, { id, values: vals.map(f), y: 740, size: 120, label: 'nums' });

  /** Pointer tags: i (lavender, below), left (red, above), right (indigo, below). */
  const pointers = (stage, id, R, i, l, r) => [
    LC.tag(stage, R, { id: id + '-i', text: 'i', color: LC.C.lavender, dir: 'down', at: i, light: true }),
    LC.tag(stage, R, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    LC.tag(stage, R, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  ];

  /** Centred code plaque, hidden. Returns the wrapper; `.code` is the box to LC.swap. */
  const plaque = (stage, id, html, top = 1010) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: top + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    w.code = LC.el('div', 'lc-code ts-plaque', w, html, { position: 'relative' });
    gsap.set(w, { opacity: 0 });
    return w;
  };

  /** A recorded triplet, small teal-edged plaque at `top`, hidden. */
  const found = (stage, id, t, top) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: top + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    LC.el('div', 'lc-code ts-found', w, 'found  [' + t.map(f).join(', ') + ']', { position: 'relative' });
    gsap.set(w, { opacity: 0 });
    return w;
  };

  const sum = (a, b, c) => `${f(a)} + ${f(b)} + ${f(c)} = <em>${f(a + b + c)}</em>`;
  const ink = (tl, R, i, t, bg) => LC.ink(tl, R.cells[i], t, { bg, fg: LC.C.ink });
  return { U, V, f, row, pointers, plaque, found, sum, ink };
})();
