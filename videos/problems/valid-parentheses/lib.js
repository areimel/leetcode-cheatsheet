/* Valid Parentheses: shared setup (character row + bracket tray) and plaque CSS. */
(function () {
  if (!document.getElementById('vp-style')) {
    const st = document.createElement('style');
    st.id = 'vp-style';
    st.textContent = '.vp-plaque { position: absolute; padding: 8px 20px 12px; font: 500 38px/1.1 var(--lc-mono); white-space: nowrap; }';
    document.head.appendChild(st);
  }
  const Y = { row: 450, tray: 740 }, SIZE = 100, PITCH = 95;
  LC.vp = {
    Y, SIZE,
    /** Centre y of stack slot k (0 = bottom) in the 3-slot tray. */
    slotY: (k) => Y.tray + (2 - k) * PITCH + SIZE / 2,
    /** Row of characters, the tray, and optionally a pointer tag. o: { values, initial, trayLabel=true, tag (index) }. */
    setup(stage, id, o = {}) {
      const row = LC.cells(stage, { id: id + '-row', values: o.values, y: Y.row, label: 'string' });
      const tray = LC.stack(stage, { id: id + '-tray', y: Y.tray, size: SIZE, capacity: 3, label: o.trayLabel === false ? undefined : 'stack', initial: o.initial });
      const tag = o.tag == null ? null : LC.tag(stage, row, { id: id + '-ch', text: 'ch', color: LC.C.red, at: o.tag });
      return { row, tray, tag };
    },
    ink: { ochre: { bg: LC.C.ochre, fg: LC.C.ink }, teal: { bg: LC.C.teal, fg: LC.C.ink }, paper: { bg: LC.C.paper, fg: LC.C.ink } },
    ochre: { backgroundColor: LC.C.ochre, color: LC.C.ink },
  };
})();
