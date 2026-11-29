/* Stack video: the worked example's shared setup (temperatures, waits, tray) and small helpers. */
(function () {
  if (!document.getElementById('sv-style')) {
    const st = document.createElement('style');
    st.id = 'sv-style';
    st.textContent = '.sv-sub { position: absolute; width: 130px; text-align: center; font: 500 30px/1 var(--lc-mono); }' +
      '.sv-plaque { position: absolute; left: 748px; padding: 8px 20px 12px; font: 500 38px/1.1 var(--lc-mono); white-space: nowrap; }';
    document.head.appendChild(st);
  }
  const Y = { temps: 450, wait: 650, tray: 840 };
  const SIZE = 100, PITCH = 95;
  LC.stackVid = {
    Y, SIZE,
    /** Centre y of stack slot k (0 = bottom) in the 3-slot tray. */
    slotY: (k) => Y.tray + (2 - k) * PITCH + SIZE / 2,
    /**
     * temps + wait rows and the tray. o: { prefix colour for labels, waits, initial, today (index), trayLabel=true, index=true }.
     * Returns { temps, wait, tray, today }.
     */
    setup(stage, id, o = {}) {
      const temps = LC.cells(stage, { id: id + '-temps', values: [75, 71, 69, 72, 76], y: Y.temps, label: 'temp', index: o.index !== false });
      const wait = LC.cells(stage, { id: id + '-wait', values: o.waits || ['?', '?', '?', '?', '?'], y: Y.wait, index: false, label: 'wait' });
      const tray = LC.stack(stage, { id: id + '-tray', y: Y.tray, size: SIZE, capacity: 3, label: o.trayLabel === false ? undefined : 'waiting', initial: o.initial });
      const today = o.today == null ? null : LC.tag(stage, temps, { id: id + '-today', text: 'today', color: LC.C.red, at: o.today });
      return { temps, wait, tray, today };
    },
    /** Temperature label right of stack slot k. */
    tlabel(stage, id, text, k, color) {
      const l = LC.label(stage, { id, text, x: 668, y: LC.stackVid.slotY(k), color: color || LC.C.ink });
      Object.assign(l.style, { fontFamily: 'var(--lc-mono)', fontStyle: 'normal', fontSize: '36px', fontWeight: '500' });
      return l;
    },
    /** Small "i - j" label under wait cell i. */
    sub(stage, id, wait, i, text, color) {
      const s = LC.el('div', 'sv-sub', LC.$(stage), text, { left: wait.cx(i) - 65 + 'px', top: wait.y + wait.size + 12 + 'px', color: color || 'var(--lc-ink)' });
      s.id = id;
      return s;
    },
    ochre: { backgroundColor: LC.C.ochre, color: LC.C.ink },
    ink: { ochre: { bg: LC.C.ochre, fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, paper: { bg: LC.C.paper, fg: LC.C.ink } },
  };
})();
