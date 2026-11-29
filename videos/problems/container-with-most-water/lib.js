/* Container With Most Water: setup shared by the scenes. The worked example, wall row, area plaque, pointer tags. */
LC.containerWater = (() => {
  const H = [1, 8, 6, 2, 5, 4, 8];   // worked example: seven walls, answer 40

  if (!document.getElementById('cw-style')) {
    const s = document.createElement('style');
    s.id = 'cw-style';
    s.textContent = '.cw-plaque { width: 700px; height: 104px; padding: 0 !important; font-size: 48px !important; }' +
      '.cw-plaque .lc-swap { white-space: pre; }' +
      '.cw-best .lc-code { position: static; background: #1f6f66; width: 250px; height: 84px; padding: 0; font-size: 40px; }';
    document.head.appendChild(s);
  }

  /** The seven walls on a baseline (36 px per unit). Extra options go to LC.bars. */
  const walls = (stage, id, o = {}) => LC.bars(stage, { id, values: H, baseY: 860, width: 900, maxHeight: 288, ...o });

  /** Water already spanning walls l..r at t=0. */
  const waterAt = (tl, stage, B, id, l, r) => {
    const W = LC.water(stage, B, { id });
    LC.waterTo(tl, W, l, r, 0, { dur: 0.001 });
    return W;
  };

  /** Pointer tags: left (red, up) and right (indigo, down). */
  const pointers = (stage, id, B, l, r) => [
    LC.tag(stage, B, { id: id + '-left', text: 'left', color: LC.C.red, at: l }),
    LC.tag(stage, B, { id: id + '-right', text: 'right', color: LC.C.indigo, dir: 'down', at: r }),
  ];

  /** Centred code plaque, hidden. Returns the wrapper (pop/out it); `.code` is the box to LC.swap or strike. */
  const plaque = (stage, id, html, top = 1060) => {
    const w = LC.el('div', '', LC.$(stage), '', { position: 'absolute', left: '0px', top: top + 'px', width: '1080px', display: 'flex', justifyContent: 'center' });
    w.id = id;
    w.code = LC.el('div', 'lc-code cw-plaque', w, html, { position: 'relative' });
    gsap.set(w, { opacity: 0 });
    return w;
  };

  /** Tags pop on walls l and r (inked coral) from time t; the water spans them at t + waterAt. */
  const openEnds = (tl, B, [left, right], water, l, r, t, waterAt, waterDur = 0.5) => {
    LC.pop(tl, left, t + 0.1);
    LC.pop(tl, right, t + 0.3);
    LC.ink(tl, B.bars[l], t + 0.35, { bg: LC.C.coral, fg: LC.C.ink });
    LC.ink(tl, B.bars[r], t + 0.5, { bg: LC.C.coral, fg: LC.C.ink });
    LC.waterTo(tl, water, l, r, t + waterAt, { dur: waterDur });
  };

  /** Fade wall i (bar and value) to the discarded look. */
  const dim = (tl, B, i, t) => tl.to([B.bars[i], B.labelEls[i]], { opacity: 0.35, duration: 0.3 }, t);

  const area = (l, r) => `min(<em>${H[l]}</em>, <em>${H[r]}</em>) × ${r - l} = <em>${Math.min(H[l], H[r]) * (r - l)}</em>`;
  return { H, walls, waterAt, pointers, plaque, openEnds, dim, area };
})();
