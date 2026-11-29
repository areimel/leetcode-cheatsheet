/* Shared setup for the tries video: the worked example, query labels, true/false stamps, token. */
(function () {
  if (!document.getElementById('tries-css')) {
    const st = document.createElement('style');
    st.id = 'tries-css';
    st.textContent = '.tries-stamp { left: 840px; top: 1110px; font-size: 56px; }'
      + '.tries-yes { color: var(--lc-teal); border-color: var(--lc-teal); }';
    document.head.appendChild(st);
  }
  LC.tries = {
    WORDS: ['car', 'card', 'care', 'cat', 'dog'],
    /** The one trie of every chapter: same size, same place. Rings start hidden unless o.ends is true. */
    trie(stage, id, o = {}) {
      return LC.trie(stage, { id, words: this.WORDS, y: 440, levelGap: 130, size: 84, ends: false, ...o });
    },
    /** Query captions left of the root, all in one spot, hidden. */
    labels(stage, id, texts) {
      const L = texts.map((text, i) => LC.label(stage, { id: `${id}-label${i}`, text, x: 230, y: 480 }));
      LC.hide(L);
      return L;
    },
    /** { yes, no } answer stamps at (840, 1110), hidden. */
    stamps(stage, id) {
      const mk = (txt, cls) => { const e = LC.el('div', 'lc-stamp tries-stamp ' + cls, LC.$(stage), txt); e.id = `${id}-${txt}`; return e; };
      const s = { yes: mk('true', 'tries-yes'), no: mk('false', '') };
      LC.hide([s.yes, s.no]);
      return s;
    },
    /** Red token ring parked on a node (default the root); reveal with LC.pop. */
    token(stage, id, T, at = '') {
      const tok = LC.token(stage, { id, size: T.size }), p = T.pos(at);
      gsap.set(tok, { x: p.x - tok._half, y: p.y - tok._half });
      return tok;
    },
  };
})();
