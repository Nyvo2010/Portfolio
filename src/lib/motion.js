/**
 * One shared set of durations, distances and curves, mirrored by the
 * --motion-* and --ease-* tokens in base.css so a CSS transition and a GSAP
 * tween feel like the same system. Seconds, because that is what GSAP reads.
 */

export const DUR = {
  fast: 0.14, // hover, focus, press feedback
  base: 0.22, // small panels, colour and opacity
  slow: 0.34, // chrome that travels: header, menu, plates
  large: 0.56, // page-level movement: display lines, the curtain
  rows: 0.55, // the list cascade: one row's lift, not the whole sequence
  travel: 0.8, // long spatial moves: the lab camera
};

/** Distances, in the units the tweens use (px, or % of the element).
 * Distances marked design are in the 1920 frame and go through designPx() below.
 */
export const DIST = {
  rise: 24,
  row: 56, // design px: under one row pitch, so the rise reads as arriving
  header: 10,
  line: 55, // % of a display line's own height
};

/** Shared cadence for anything that arrives as a group. */
export const STAGGER = {
  line: 0.055,
  row: 0.05,
  menu: 0.04,
};

/**
 * The loader's count and tail. The homepage's number is paced by the progress
 * its boot reports (see the inline script in index.html), so it uses `tail`
 * only; the lab's cover runs on these timings under its folder probe.
 */
export const LOAD = {
  count: 0.9,
  cap: 0.94,
  tail: 0.2,
  hold: 0.14,
};


/**
 * The curtain: one panel, one exit, on every page.
 *
 * The loading screen on a direct visit, the frame a page turn raises and the
 * lab's cover are the same panel, so they share one set of numbers: the cover
 * and the lift are both `lift` long, and the panel always presses (gather)
 * before it leaves. These are read by lib/curtain.js and the grid draw
 * (lib/guides.js), so the pacing is one edit instead of files that have to
 * agree - two exits drifted apart was exactly why the same screen slid on one
 * page and dissolved on the next.
 *
 * The lift is a snap, not a wipe: the panel presses, then rips away. A long
 * lift was what made the sequence read as a dull, slow dissolve - but firing
 * it in a blink reads as a glitch instead, so the press and the lift keep
 * some weight of their own.
 */
export const CURTAIN = {
  hold: 0.12, // s, settled at 100% before the press, so the number reads
  gather: 0.12, // s, the panel pressing up before it rips
  lift: 0.55, // s, the panel's travel off the page
};

/** Cubic bezier sampled the way CSS samples it. */
const cubic = (t, a, b) => {
  const u = 1 - t;
  return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t;
};

function bezier(x1, y1, x2, y2) {
  return (p) => {
    if (p <= 0 || p >= 1) return p;
    let lo = 0;
    let hi = 1;
    let t = p;
    for (let i = 0; i < 24; i += 1) {
      const x = cubic(t, x1, x2);
      if (Math.abs(x - p) < 0.0005) break;
      if (x < p) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return cubic(t, y1, y2);
  };
}

const enter = bezier(0.16, 1, 0.3, 1);

export const EASE = {
  // quick start, long settle: entrances and user-initiated feedback
  out: enter,
  // the same curve reversed, for exits
  in: (p) => 1 - enter(1 - p),
  // elements visibly travelling between two states
  inOut: bezier(0.76, 0, 0.24, 1),
  // a panel pulled off the page: it leaves at once and then settles into
  // its own speed. The even in-out above reads as a slide being carried
  // off, and a curve that accelerates from a standstill begins as dead
  // time and then leaves at full speed, which reads as a cut.
  lift: bezier(0.3, 0.9, 0.24, 1),
};

/** Longer travel earns a little more time, inside the shared band. */
export const forTravel = (px, min = DUR.base) =>
  Math.min(DUR.slow, Math.max(min, DUR.base + Math.max(0, px) / 240));

/**
 * A distance given in design pixels (the 1920 Figma frame) as current CSS
 * pixels. Layout and type scale with the viewport, so a fixed px lift shrinks
 * against the rows it sits in on a wide screen and swells on a narrow one.
 */
export const designPx = (n) =>
  (n * (typeof document === 'undefined' ? 1920 : document.documentElement.clientWidth)) / 1920;
