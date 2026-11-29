/* Daily Temperatures: the worked example's shared setup (8 temperatures, wait row, tray) and small helpers. */
(function () {
  if (!document.getElementById('dt-style')) {
    const st = document.createElement('style');
    st.id = 'dt-style';
    st.textContent = '.dt-sub { position: absolute; width: 96px; text-align: center; font: 500 28px/1 var(--lc-mono); }' +
      '.dt-plaque { position: absolute; left: 748px; padding: 8px 20px 12px; font: 500 38px/1.1 var(--lc-mono); white-space: nowrap; }';
    document.head.appendChild(st);
  }
  const Y = { temps: 450, wait: 650, tray: 840 };
  const SIZE = 100, PITCH = 95, ROW = 92;
  LC.dailyTemps = {
    Y, SIZE,
    TEMPS: [73, 74, 75, 71, 69, 72, 76, 73],
    /** Centre y of stack slot k (0 = bottom) in the 3-slot tray. */
    slotY: (k) => Y.tray + (2 - k) * PITCH + SIZE / 2,
    /**
     * temps + wait rows and the tray. o: { values, waits, initial, today (index), trayLabel=true, index=true,
     * size=92 (cells), y: { temps, wait }, tray: { x, y, size, capacity }, x (row left) }.
     */
    setup(stage, id, o = {}) {
      const vals = o.values || LC.dailyTemps.TEMPS, size = o.size || ROW, yy = o.y || {}, tr = o.tray || {};
      const x = o.x;
      const temps = LC.cells(stage, { id: id + '-temps', values: vals, y: yy.temps ?? Y.temps, size, x, label: 'temp', index: o.index !== false });
      const wait = LC.cells(stage, { id: id + '-wait', values: o.waits || vals.map(() => '?'), y: yy.wait ?? Y.wait, size, x, index: false, label: 'wait' });
      const tray = LC.stack(stage, { id: id + '-tray', x: tr.x, y: tr.y ?? Y.tray, size: tr.size || SIZE, capacity: tr.capacity || 3, label: o.trayLabel === false ? undefined : 'waiting', initial: o.initial });
      const today = o.today == null ? null : LC.tag(stage, temps, { id: id + '-today', text: 'today', color: LC.C.red, at: o.today });
      return { temps, wait, tray, today };
    },
    /** State after day 4: days 0 and 1 answered (1, 1, teal) and dimmed. */
    carry(temps, wait) {
      gsap.set([temps.cells[0], temps.cells[1]], { opacity: 0.45 });
      gsap.set([wait.cells[0], wait.cells[1]], { backgroundColor: LC.C.teal, color: LC.C.ink });
    },
    /** Temperature label right of stack slot k. */
    tlabel(stage, id, text, k, color) {
      const l = LC.label(stage, { id, text, x: 668, y: LC.dailyTemps.slotY(k), color: color || LC.C.ink });
      Object.assign(l.style, { fontFamily: 'var(--lc-mono)', fontStyle: 'normal', fontSize: '36px', fontWeight: '500' });
      return l;
    },
    /** Small "i - j" label under wait cell i. */
    sub(stage, id, wait, i, text, color) {
      const s = LC.el('div', 'dt-sub', LC.$(stage), text, { left: wait.cx(i) - 48 + 'px', top: wait.y + wait.size + 10 + 'px', color: color || 'var(--lc-ink)' });
      s.id = id;
      return s;
    },
    ochre: { backgroundColor: LC.C.ochre, color: LC.C.ink },
    ink: { ochre: { bg: LC.C.ochre, fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, paper: { bg: LC.C.paper, fg: LC.C.ink }, wrong: { bg: LC.C.coral, fg: LC.C.ink } },
  };
})();
