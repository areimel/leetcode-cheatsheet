/* LC.list: a singly linked list drawn as paper tiles joined by ink arrows, plus pointer tags. */
(function () {
  const arrowSvg = (w) =>
    `<svg viewBox="0 0 ${w} 28"><line x1="5" y1="14" x2="${w - 9}" y2="14"/><path d="M${w - 19} 4 L${w - 7} 14 L${w - 19} 24"/></svg>`;

  /**
   * Build a list inside `stage`. Returns handles and geometry; nothing is animated here.
   * o: { id, values:[...], y, x?, size=110, gap=48, dummy=false, nulls:'none'|'right'|'both' }
   * nodes[i] / arrows[i] include the dummy at index 0 when dummy is true. arrows[i] leaves nodes[i].
   */
  LC.list = function (stage, o) {
    const host = LC.$(stage), size = o.size || 110, gap = o.gap || 48, pitch = size + gap, nullW = 44;
    const labels = (o.dummy ? ['dummy'] : []).concat(o.values.map(String));
    const n = labels.length, nulls = o.nulls || 'none';
    const total = n * size + (n - 1) * gap + (nulls === 'both' ? 2 : nulls === 'right' ? 1 : 0) * (gap + nullW);
    const left = o.x ?? Math.round((1080 - total) / 2) + (nulls === 'both' ? gap + nullW : 0);
    const nx = (i) => left + i * pitch;
    const L = { size, gap, pitch, y: o.y, n, nodes: [], arrows: [], cx: (i) => nx(i) + size / 2, cy: o.y + size / 2 };
    const sized = { '--s': size + 'px' };

    labels.forEach((label, i) => {
      const node = LC.el('div', 'lc-node' + (o.dummy && i === 0 ? ' lc-node--dummy' : ''), host, label, { left: nx(i) + 'px', top: o.y + 'px' });
      node.id = `${o.id}-n${i}`;
      node.style.setProperty('--s', sized['--s']);
      L.nodes.push(node);
      if (i < n - 1 || nulls !== 'none') {
        const a = LC.el('div', 'lc-arrow', host, arrowSvg(gap), { left: nx(i) + size + 'px', top: L.cy - 14 + 'px', width: gap + 'px' });
        a.id = `${o.id}-a${i}`;
        L.arrows.push(a);
      }
    });
    const nil = (x, key) => {
      const e = LC.el('div', 'lc-null', host, '∅', { left: x + 'px', top: o.y + 'px' });
      e.id = `${o.id}-null${key}`;
      e.style.setProperty('--s', sized['--s']);
      return e;
    };
    if (nulls !== 'none') L.nullR = nil(nx(n - 1) + size + gap, 'R');
    if (nulls === 'both') L.nullL = nil(left - gap - nullW, 'L');
    L.nullCx = { L: left - gap - nullW / 2, R: nx(n - 1) + size + gap + nullW / 2 };
    /** x for a tag centred on node i, or on a null marker with 'L' / 'R'. */
    L.tx = (i) => (typeof i === 'string' ? L.nullCx[i] : L.cx(i)) - 70;
    L.all = () => [...L.nodes, ...L.arrows, L.nullL, L.nullR].filter(Boolean);
    return L;
  };

  /**
   * A pointer tag for a row built by LC.list (or any row with { y, size, tx }).
   * o: { id, text, color, dir:'up'|'down', at: index, light? }  Move it with LC.hop(tl, tag, row.tx(i), t).
   */
  LC.tag = function (stage, row, o) {
    const up = (o.dir || 'up') === 'up';
    const tag = LC.el('div', `lc-tag lc-tag--${up ? 'up' : 'down'}${o.light ? ' lc-tag--light' : ''}`, LC.$(stage), `<b>${o.text}</b><i></i>`,
      { left: '0px', top: (up ? row.y - 96 : row.y + row.size + 10) + 'px' });
    tag.id = o.id;
    tag.style.setProperty('--c', o.color || LC.C.red);
    gsap.set(tag, { x: row.tx(o.at ?? 0), y: 0 });
    return tag;
  };
})();
