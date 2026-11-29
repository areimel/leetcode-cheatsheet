/* Binary Search: setup shared by the scenes. The worked example row, the target plaque, the lo / hi / mid tags. */
LC.bs = (() => {
  const VALUES = [-1, 0, 3, 5, 9, 12];   // worked example from the article, target 9

  if (!document.getElementById('bs-style')) {
    const s = document.createElement('style');
    s.id = 'bs-style';
    s.textContent = '.bs-target { position: absolute; left: 760px; top: 430px; padding: 8px 26px 12px; font-size: 46px; font-weight: 600; }';
    document.head.appendChild(s);
  }

  /** The six-cell row, size 145 so it fills the width. */
  const nums = (stage, scene, o = {}) => LC.cells(stage, { id: `${scene}-nums`, values: VALUES, y: 620, size: 145, ...o });

  /** "target 9" plaque, top right of the diagram zone; same spot in every scene. */
  const target = (stage, scene) => LC.el('div', 'lc-plaque bs-target', LC.$(stage), 'target 9', { id: `${scene}-target` });

  /** lo (teal, below), hi (ochre, below), mid (red, above) on a row. at = { lo, hi, mid }. */
  const tags = (stage, scene, row, at) => ({
    lo: LC.tag(stage, row, { id: `${scene}-lo`, text: 'lo', color: LC.C.teal, dir: 'down', at: at.lo, light: true }),
    hi: LC.tag(stage, row, { id: `${scene}-hi`, text: 'hi', color: LC.C.ochre, dir: 'down', at: at.hi, light: true }),
    mid: LC.tag(stage, row, { id: `${scene}-mid`, text: 'mid', color: LC.C.red, at: at.mid }),
  });

  return { VALUES, nums, target, tags };
})();
