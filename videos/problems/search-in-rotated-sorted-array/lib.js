/* Search in Rotated Sorted Array: setup shared by the scenes. The worked row, the target plaque, lo / hi / mid tags. */
LC.rot = (() => {
  const VALUES = [4, 5, 6, 7, 0, 1, 2];   // article example, target 0

  if (!document.getElementById('rot-style')) {
    const s = document.createElement('style');
    s.id = 'rot-style';
    s.textContent = '.rot-target { position: absolute; left: 760px; top: 430px; padding: 8px 26px 12px; font-size: 46px; font-weight: 600; }'
      + '.rot-wrap { position: absolute; left: 0; width: 1080px; display: flex; justify-content: center; }'
      + '.rot-wrap .lc-code { position: relative; }';
    document.head.appendChild(s);
  }

  /** The seven-cell row, size 135 so it fills the width. */
  const nums = (stage, scene, o = {}) => LC.cells(stage, { id: `${scene}-nums`, values: VALUES, y: 620, size: 135, ...o });

  /** "target N" plaque, top right of the diagram zone; same spot in every scene. */
  const target = (stage, scene, n = 0) => Object.assign(LC.el('div', 'lc-plaque rot-target', LC.$(stage), `target ${n}`), { id: `${scene}-target` });

  /** lo (teal, below), hi (ochre, below), mid (red, above). at = { lo, hi, mid }. */
  const tags = (stage, scene, row, at) => ({
    lo: LC.tag(stage, row, { id: `${scene}-lo`, text: 'lo', color: LC.C.teal, dir: 'down', at: at.lo, light: true }),
    hi: LC.tag(stage, row, { id: `${scene}-hi`, text: 'hi', color: LC.C.ochre, dir: 'down', at: at.hi, light: true }),
    mid: LC.tag(stage, row, { id: `${scene}-mid`, text: 'mid', color: LC.C.red, at: at.mid }),
  });

  /** Code plaque (centred, full-width wrapper) at top y; html may hold <em>. */
  const code = (stage, id, top, html) => Object.assign(LC.el('div', 'rot-wrap', LC.$(stage), `<div class="lc-code">${html}</div>`, { top: top + 'px' }), { id });

  return { VALUES, nums, target, tags, code };
})();
