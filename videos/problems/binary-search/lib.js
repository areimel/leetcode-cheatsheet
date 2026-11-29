/* Binary Search (problem): setup shared by the scenes. Worked example row, target plaque, lo / hi / mid tags. */
LC.bsp = (() => {
  const VALUES = [-1, 0, 3, 5, 9, 12];   // article example, target 9

  if (!document.getElementById('bsp-style')) {
    const s = document.createElement('style');
    s.id = 'bsp-style';
    s.textContent = '.bsp-target { position: absolute; left: 700px; top: 430px; padding: 8px 26px 12px; font-size: 46px; font-weight: 600; }';
    document.head.appendChild(s);
  }

  /** The six-cell row, size 130 so it fills the width. */
  const nums = (stage, scene, o = {}) => LC.cells(stage, { id: `${scene}-nums`, values: VALUES, y: 620, size: 130, ...o });

  /** "target N" plaque, top right of the diagram zone. */
  const target = (stage, scene, n = 9) => {
    const e = LC.el('div', 'lc-plaque bsp-target', LC.$(stage), `target ${n}`);
    e.id = `${scene}-target`;
    return e;
  };

  /** lo (teal, below), hi (ochre, below), optional mid (red, above). at = { lo, hi, mid? }. */
  const tags = (stage, scene, row, at, hiDir = 'down') => {
    const t = {
      lo: LC.tag(stage, row, { id: `${scene}-lo`, text: 'lo', color: LC.C.teal, dir: 'down', at: at.lo, light: true }),
      hi: LC.tag(stage, row, { id: `${scene}-hi`, text: 'hi', color: LC.C.ochre, dir: hiDir, at: at.hi, light: true }),
    };
    if (at.mid != null) t.mid = LC.tag(stage, row, { id: `${scene}-mid`, text: 'mid', color: LC.C.red, at: at.mid });
    return t;
  };

  /** Centred code plaque wrapper, stage y. Returns the wrapper id selector. */
  const code = (stage, id, y, html) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: y + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    LC.el('div', 'lc-code', w, html, { position: 'relative' });
    LC.hide('#' + id);
    return '#' + id;
  };

  return { VALUES, nums, target, tags, code };
})();
