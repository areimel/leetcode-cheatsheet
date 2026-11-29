/* LC core: namespace, narration cues, tiny DOM + seeded-random helpers. */
window.LC = window.LC || {};
LC.cues = window.LC_CUES || { total: 0, scenes: {}, lines: [] };
LC.C = { ink: '#26221f', paper: '#f4ecd6', indigo: '#2c406e', red: '#b3362b', coral: '#d9776a',
  teal: '#6fb0a2', ochre: '#d7a03a', lavender: '#9b88c2', green: '#6f9a68', sky: '#7f9bbd' };

/** Cue times for one scene, local to that scene: c.t(i) start of line i, c.end(i), c.dur. */
LC.scene = function (id) {
  const s = LC.cues.scenes[id] || { duration: 6, lines: [] };
  const line = (i) => s.lines[i] || { start: 1 + i * 2, end: 2.6 + i * 2 };
  return { dur: s.duration, n: s.lines.length, t: (i) => line(i).start, end: (i) => line(i).end };
};

/** Create an element. LC.el('div', 'lc-node', parent, '3', { left: '10px' }) */
LC.el = function (tag, cls, parent, html, style) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (style) Object.assign(e.style, style);
  if (parent) parent.appendChild(e);
  return e;
};
LC.$ = (sel) => (typeof sel === 'string' ? document.querySelector(sel) : sel);

/** Deterministic random in [0,1): never use Math.random in a video. */
LC.rng = function (seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
