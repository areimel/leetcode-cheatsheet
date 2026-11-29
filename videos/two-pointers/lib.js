/* Two Pointers: setup shared by the scenes. The worked example, the wall row, the area plaque, the pointer tags. */
LC.twoPointers = (() => {
  const H = [1, 8, 6, 2, 5, 4, 8, 3, 7];   // height array from the Container With Most Water article

  if (!document.getElementById('tp-style')) {
    const s = document.createElement('style');
    s.id = 'tp-style';
    s.textContent = '.tp-plaque { width: 700px; height: 104px; padding: 0 !important; font-size: 48px !important; }' +
      '.tp-plaque .lc-swap { white-space: pre; }' +
      '.tp-big b { min-width: 100px; text-align: center; font-size: 46px !important; }';
    document.head.appendChild(s);
  }

  /** The nine walls on a baseline (36 px per unit, 900 px wide). Extra options go to LC.bars. */
  const walls = (stage, id, o = {}) => LC.bars(stage, { id, values: H, baseY: 860, width: 900, maxHeight: 288, ...o });

  /** Water rectangle already spanning walls l..r at t=0 (no fade-in). */
  const waterAt = (tl, stage, B, id, l, r) => {
    const W = LC.water(stage, B, { id });
    LC.waterTo(tl, W, l, r, 0, { dur: 0.001 });
    return W;
  };

  /** Mark walls without a tween: coral/ochre/red tint and faded (bar and its value). */
  const mark = (B, o) => {
    (o.coral || []).forEach((i) => gsap.set(B.bars[i], { backgroundColor: LC.C.coral }));
    (o.faded || []).forEach((i) => gsap.set([B.bars[i], B.labelEls[i]], { opacity: 0.35 }));
  };

  /** Pointer tags: left (red, up) and right (indigo, down). */
  const pointers = (stage, id, B, l, r) => [
    LC.tag(stage, B, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    LC.tag(stage, B, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  ];

  /** Centred code plaque, hidden. Returns the wrapper (pop/out it); `.code` is the box to LC.swap. */
  const plaque = (stage, id, html, top = 1060) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: top + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    w.code = LC.el('div', 'lc-code tp-plaque', w, html, { position: 'static' });
    gsap.set(w, { opacity: 0 });
    return w;
  };

  const area = (a, b, w) => `min(<em>${a}</em>, <em>${b}</em>) × ${w} = <em>${Math.min(a, b) * w}</em>`;
  return { H, walls, waterAt, mark, pointers, plaque, area };
})();
