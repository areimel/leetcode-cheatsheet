/* Valid Palindrome: setup shared by the scenes. The worked string "A b,a", its row, pointer tags, plaques, stamps. */
LC.validPalindrome = (() => {
  const CH = ['A', ' ', 'b', ',', 'a'];   // article example, shortened so it fits: cleaned it is "aba"

  if (!document.getElementById('vp-style')) {
    const s = document.createElement('style');
    s.id = 'vp-style';
    s.textContent = '.vp-plaque { width: 640px; height: 104px; padding: 0 !important; font-size: 46px !important; position: relative !important; flex: none; box-sizing: border-box; display: flex; align-items: center; justify-content: center; text-align: center; }' +
      '.vp-plaque .lc-swap { white-space: pre; }' +
      '.vp-big b { min-width: 100px; text-align: center; font-size: 42px !important; }' +
      '.vp-light { color: var(--lc-paper) !important; }' +
      '.vp-stamp-wrap { position: absolute; left: 0; width: 1080px; display: flex; justify-content: center; }';
    document.head.appendChild(s);
  }

  /** The string as a row of cells (default: five cells, size 130, y 740, label "s"). */
  const row = (stage, id, o = {}) => {
    const R = LC.cells(stage, { id, values: CH, y: 700, size: 130, label: 's', ...o });
    // On a dark ground the index numbers and label need paper-coloured ink to stay readable.
    if (o.light) [...R.indexEls, R.label].forEach((e) => e && e.classList.add('vp-light'));
    return R;
  };

  /** Pointer tags: left (red, up) and right (indigo, down). */
  const pointers = (stage, id, R, l, r) => {
    const right = LC.tag(stage, R, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r });
    right.style.top = R.y + R.size + 58 + 'px';   // below the index numbers, so the tag never covers one
    return [LC.tag(stage, R, { id: id + '-left', text: 'left', color: LC.C.red, at: l }), right];
  };

  /** Centred code plaque, hidden. Returns the wrapper (pop/out it); `.code` is the box to LC.swap or strike. */
  const plaque = (stage, id, html, top = 1000) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: top + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    w.code = LC.el('div', 'lc-code vp-plaque', w, html, {});
    gsap.set(w, { opacity: 0 });
    return w;
  };

  /** Red stamp word, hidden, centred at y (stamp it with LC.stamp). */
  const stamp = (stage, id, text, top = 1150) => {
    const w = LC.el('div', 'vp-stamp-wrap', LC.$(stage), '', { top: top + 'px' });
    w.id = id;
    const s = LC.el('div', 'lc-stamp', w, text, { position: 'static', fontSize: '56px' });
    gsap.set(w, { opacity: 0 });
    return { wrap: w, el: s };
  };

  return { CH, row, pointers, plaque, stamp };
})();
