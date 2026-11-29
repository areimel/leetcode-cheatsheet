/* LC.backdrop: static woodblock scenery behind a diagram. Sky objects stay above y 400 at the frame edges
   (beside the chapter card), land and sea below y 1420, so the diagram zone (y 420-1180) is always clear. */
(function () {
  const ink = '#26221f';
  const mountain = (cx, base, w, h, fill) => {
    const l = cx - w / 2, r = cx + w / 2, top = base - h, s = h * 0.2;
    return `<path d="M${l} ${base} L${cx - s * 0.5} ${top + s * 0.1} Q${cx} ${top - s * 0.25} ${cx + s * 0.5} ${top + s * 0.1} L${r} ${base} Z" fill="${fill}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M${cx - s * 1.5} ${top + s * 1.5} L${cx - s * 0.5} ${top + s * 0.1} Q${cx} ${top - s * 0.25} ${cx + s * 0.5} ${top + s * 0.1} L${cx + s * 1.5} ${top + s * 1.5} l${-s * 0.5} ${-s * 0.3} l${-s * 0.5} ${s * 0.45} l${-s * 0.5} ${-s * 0.45} l${-s * 0.5} ${s * 0.45} l${-s * 0.5} ${-s * 0.45} Z" fill="#f4ecd6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
  };
  const waves = (y0, y1, fill, stroke) => {
    let s = `<rect x="0" y="${y0}" width="1080" height="${1920 - y0}" fill="${fill}"/><line x1="0" y1="${y0}" x2="1080" y2="${y0}" stroke="${ink}" stroke-width="4"/>`;
    for (let y = y0 + 46, row = 0; y < y1; y += 62, row++) {
      let d = '';
      for (let x = -90 + (row % 2) * 68; x < 1100; x += 136) d += `M${x} ${y} q34 -22 68 0 q34 22 68 0 `;
      s += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>`;
    }
    return s;
  };
  const cloud = (x, y, k) =>
    `<path d="M${x} ${y} h${250 * k} q${-6 * k} ${-36 * k} ${-52 * k} ${-34 * k} q${-22 * k} ${-46 * k} ${-78 * k} ${-28 * k} q${-34 * k} ${-26 * k} ${-66 * k} ${8 * k} q${-44 * k} ${-4 * k} ${-54 * k} ${54 * k} Z" fill="#f4ecd6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
  const stars = (n, seed, maxY) => {
    const r = LC.rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(r() * maxY).toFixed(0)}" r="${(1.5 + r() * 2.5).toFixed(1)}" fill="#f4ecd6" opacity="${(0.45 + r() * 0.5).toFixed(2)}"/>`;
    return s;
  };
  const hills = (base, fill) =>
    `<path d="M0 ${base} q180 -150 380 -40 q140 -120 330 -30 q170 -110 370 10 V1920 H0 Z" fill="${fill}" stroke="${ink}" stroke-width="4"/>`;

  const kinds = {
    paper: () => `<circle cx="940" cy="330" r="62" fill="#e2b98c" stroke="${ink}" stroke-width="4"/>` +
      mountain(330, 1650, 620, 230, '#7f9bbd') + mountain(800, 1650, 400, 150, '#8fa6c2') + waves(1650, 1920, '#6f8fb6', '#f4ecd6'),
    night: () => stars(70, 11, 1500) +
      `<path d="M120 262 a62 62 0 1 0 54 92 a50 50 0 1 1 -54 -92 Z" fill="#f4ecd6" stroke="${ink}" stroke-width="4"/>` +
      mountain(760, 1700, 560, 250, '#3b5285') + hills(1700, '#1c2748'),
    dawn: () => cloud(40, 392, 0.72) + cloud(700, 1560, 0.9) + mountain(260, 1760, 520, 220, '#7f9bbd') + mountain(640, 1760, 360, 140, '#8fa6c2') + hills(1760, '#93ab84'),
    dusk: () => `<circle cx="940" cy="330" r="66" fill="#b3362b" stroke="${ink}" stroke-width="4"/>` +
      mountain(420, 1660, 660, 240, '#5f7fae') + waves(1660, 1920, '#33487c', '#f4ecd6'),
  };

  /** Fill a `.lc-ground` with scenery and paper fibre. kind: paper | night | dawn | dusk. Call before adding the stage. */
  LC.backdrop = function (ground, kind) {
    const g = LC.$(ground);
    g.classList.add('lc-ground--' + kind);
    const art = LC.el('div', 'lc-scenery', null, `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${kinds[kind]()}</svg>`);
    g.insertBefore(art, g.firstChild); // scenery sits under the diagram, fibre over everything
    art.setAttribute('data-layout-ignore', '');
    LC.el('div', 'lc-fibre', g).setAttribute('data-layout-ignore', '');
    return g;
  };
})();
