/* LC motion: every helper is (tl, target, time, options) and only adds tweens to tl. */
(function () {
  const hidden = { opacity: 0 };

  // pop and stamp reset filter, so a piece that left with LC.out (blur) comes back sharp.
  /** Paper piece lands: quick scale-up with a small overshoot. */
  LC.pop = (tl, el, t, o = {}) =>
    tl.fromTo(el, { ...hidden, scale: 0.55, filter: 'blur(0px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: o.dur || 0.42, ease: 'back.out(1.7)', stagger: o.stagger || 0 }, t);

  /** Seal or stamp pressed onto the paper: arrives large, lands hard. */
  LC.stamp = (tl, el, t, o = {}) =>
    tl.fromTo(el, { ...hidden, scale: 1.7, rotation: o.from ?? -10, filter: 'blur(0px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', rotation: o.to ?? -4, duration: 0.24, ease: 'power4.out' }, t);

  /** Ink line drawn left to right (arrows, rules). The clip follows the element's own rotation. */
  LC.draw = (tl, el, t, o = {}) =>
    tl.fromTo(el, { opacity: 1, clipPath: 'inset(-40% 100% -40% 0%)' }, { clipPath: 'inset(-40% 0% -40% 0%)', duration: o.dur || 0.32, ease: 'power2.out', stagger: o.stagger || 0 }, t);

  /** Text or plaque sharpens in place (no slide). */
  LC.blurIn = (tl, el, t, o = {}) =>
    tl.fromTo(el, { ...hidden, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: o.dur || 0.2, ease: 'power2.out', stagger: o.stagger || 0 }, t);

  LC.out = (tl, el, t, o = {}) =>
    tl.to(el, { opacity: 0, filter: 'blur(6px)', duration: o.dur || 0.16, ease: 'power2.in' }, t);

  /** Hide until a later entrance (use for pieces that enter with LC.hop/LC.swing rather than a from-state). */
  LC.hide = (el) => gsap.set(el, hidden);
  LC.show = (tl, el, t, o = {}) => tl.to(el, { opacity: 1, duration: o.dur || 0.2, ease: 'power1.out' }, t);

  /** Hop to an absolute x along a small arc. height < 0 dips downward (for tags below the row). */
  LC.hop = function (tl, el, x, t, o = {}) {
    const d = o.dur || 0.42, h = o.height ?? 46;
    tl.to(el, { x, duration: d, ease: 'power2.inOut' }, t);
    tl.to(el, { y: -h, duration: d / 2, ease: 'power2.out' }, t);
    tl.to(el, { y: 0, duration: d / 2, ease: 'power2.in' }, t + d / 2);
    return tl;
  };

  /** Slide to an absolute x (and optional y) and settle. */
  LC.slide = (tl, el, x, t, o = {}) =>
    tl.to(el, { x, ...(o.y != null ? { y: o.y } : {}), duration: o.dur || 0.5, ease: o.ease || 'expo.out' }, t);

  /** Flood a tile with ink (visited, chosen, answer). */
  LC.ink = (tl, el, t, o = {}) =>
    tl.to(el, { backgroundColor: o.bg || LC.C.indigo, color: o.fg || LC.C.paper, duration: o.dur || 0.22, ease: 'power1.inOut' }, t);

  /** Red brush stroke through an element (a wrong idea crossed out). Adds the stroke as a child. */
  LC.strike = function (tl, el, t, o = {}) {
    const host = LC.$(el);
    host.style.position = host.style.position || 'absolute';
    const bar = LC.el('span', 'lc-strike', host, '', { position: 'absolute', left: '-6%', top: '46%', width: '112%', height: '9px',
      background: LC.C.red, borderRadius: '5px', transformOrigin: '0 50%' });
    gsap.set(bar, { rotation: o.angle ?? -7 });
    return tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: o.dur || 0.22, ease: 'power3.out' }, t);
  };

  /** Swing an arrow half a turn around a pivot `pivot` px left of its own left edge (a node centre). */
  LC.swing = (tl, el, t, o = {}) =>
    tl.fromTo(el, { rotation: 0, transformOrigin: `${-(o.pivot || 55)}px 50%` },
      { rotation: -180, duration: o.dur || 0.5, ease: 'power2.inOut' }, t);

  /**
   * Seek-safe text change for any element: appends a new absolutely-centred span now (build time) and
   * cross-fades from the previous one at time t. Call in time order per element; never rewrite textContent.
   * o: { dur=0.22, mode='drop' (old sinks, new drops in) | 'pop' (new scales in), cls='lc-swap', style? (css for the span) }
   * The element's existing content becomes the first span. Tracks the visible span in el._cur (and el._last).
   */
  LC.swap = function (tl, el, value, t, o = {}) {
    const host = LC.$(el), d = o.dur || 0.22, cls = o.cls || 'lc-swap';
    let prev = host._cur || host._last;
    if (!prev && host.childNodes.length) {
      prev = LC.el('span', cls, null, host.innerHTML, o.style);
      host.innerHTML = '';
      host.appendChild(prev);
    }
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const nu = LC.el('span', cls, host, String(value), o.style);
    host._cur = host._last = nu;
    if (o.mode === 'pop') {
      gsap.set(nu, { opacity: 0 });
      tl.fromTo(nu, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: d, ease: 'back.out(1.6)', immediateRender: false }, t);
      if (prev) tl.fromTo(prev, { opacity: 1 }, { opacity: 0, duration: d * 0.8, ease: 'power1.in', immediateRender: false }, t);
    } else {
      if (prev) tl.fromTo(prev, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 14, duration: d, ease: 'power1.in', immediateRender: false }, t);
      tl.fromTo(nu, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power2.out' }, t + (prev ? d * 0.6 : 0));
    }
    return tl;
  };

  /** Sliding paper screen: the scene's ground wipes in over the previous scene. Call once per scene at t=0. */
  LC.screen = function (tl, ground, o = {}) {
    const from = { left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)', up: 'inset(100% 0% 0% 0%)', down: 'inset(0% 0% 100% 0%)' }[o.from || 'right'];
    return tl.fromTo(ground, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: o.dur || 0.55, ease: 'power3.inOut' }, 0);
  };
})();
