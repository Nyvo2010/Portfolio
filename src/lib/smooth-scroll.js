import { env, isFinePointer, onMediaChange, prefersReducedMotion } from './env.js';

/**
 * A little wheel smoothing.
 *
 * One exponential ease on the wheel, and nothing else: a 120px notch is taken
 * as 78px (SENSITIVITY) and arrives in about three quarters of a second
 * (LERP). The previous attempt installed Lenis, which owned every scroll
 * source at once and fought `html { scroll-behavior: smooth }`.
 * That is what made scrolling worse: trackpad momentum was eased a second time,
 * every per-frame `scrollTo` started its own browser animation, and anchors
 * double-eased. This module avoids all three:
 *
 * - it only takes plain vertical wheels from a fine pointer; touch, keyboard,
 *   scrollbar drags, focus moves, restored positions and momentum scrolling stay
 *   entirely native (a scroll we did not write simply rebases the target);
 * - once its glide has settled it returns the wheel at the ends of the page,
 *   so overscroll and rubber-banding still belong to the browser; while a glide
 *   is still running it keeps the wheel, because two animators of the same
 *   scroll make the page bounce back and forth (see onWheel);
 * - it leaves `scroll-behavior: auto` on the page while it runs and glides
 *   same-page anchors itself, so there is exactly one easing in the document.
 *
 * If anything here is off, deleting `initSmoothScroll` from the entry points is
 * a complete revert.
 */

/**
 * The glide's time constant, in seconds: the share of the distance left that a
 * frame covers is 1 - e^(-dt / GLIDE), so the same gesture travels the same
 * path on a 120Hz screen, a 60Hz one and across a dropped frame. The glide is
 * about 95% of the way there in three time constants; a bigger number is a
 * longer, deeper glide.
 */
const GLIDE = 0.22;
/**
 * How much of the wheel's distance the page actually travels. The browser
 * moves the page by the whole notch, 100-120px, which throws it past a whole
 * section in two flicks. Taking less of it keeps the design's pacing, so the
 * type and the plates are read as they go past instead of glimpsed.
 */
const SENSITIVITY = 0.68;
/**
 * A pure exponential never quite finishes: its last few pixels crawl for nearly
 * a second, which reads as the page lagging behind the wheel. A floor on the
 * step makes the glide arrive; it fades out with the distance left (but only to
 * a third of itself) so the end stays an ease instead of a steady crawl that
 * suddenly stops.
 */
const MIN_STEP = 1.6;
/** Below this many px the glide has arrived. */
const SETTLE = 0.5;
/** An end of the page within this many px counts as the end. */
const EDGE = 1;

let target = 0;
let current = 0;
let frame = 0;
let last = 0;
/** Where we last put the page, so our own scroll can be told from a native one. */
let written = -1;
/** When we last wrote, so the scroll event that write causes is not mistaken
 *  for a native one (which would cancel the glide on its first frame). */
let wroteAt = -Infinity;
let limit = 0;
/** Reduced motion was asked for while the page was open: the glide is done. */
let off = false;
/** When the page's height was last read, so a burst pays one read, not one each. */
let measuredAt = -Infinity;

const clamp = (value) => Math.max(0, Math.min(limit, value));

/**
 * The page's height, read at most once per frame.
 *
 * `scrollHeight` is a forced layout, and a trackpad sends several wheel events
 * per frame: every notch laid the whole page out again before a single frame
 * was painted. Eight milliseconds is under a frame, so a burst pays one read,
 * while a page that grows (a picture landing, a late font) is still picked up
 * by the next wheel.
 */
function measure(now = performance.now()) {
  if (now - measuredAt < 8) return;
  measuredAt = now;
  limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function step(now) {
  // Seconds, capped so a stalled tab or a dropped frame catches up in one
  // visible move instead of leaping the page.
  const dt = last ? Math.min(64, now - last) / 1000 : 1 / 60;
  const frames = dt * 60;
  last = now;

  const remaining = target - current;
  // Exponential pursuit on a time constant: one glide shape for every refresh
  // rate. The per-frame mix it replaced travelled visibly faster on a 120Hz
  // screen, because the same fraction was taken twice as often.
  const ease = 1 - Math.exp(-dt / GLIDE);
  let stepPx = remaining * ease;
  // The floor makes the last few pixels arrive instead of crawling, but it must
  // never carry the page past the target. A step larger than what is left
  // overshoots, the next frame overshoots back by the same amount, and the two
  // positions trade places 2-3px apart for as long as the loop runs: that was
  // the bounce at the end of every scroll. Capping the floor at the distance
  // left also lets the glide land exactly on the target.
  const floor = MIN_STEP * frames * (0.35 + 0.65 * Math.min(1, Math.abs(remaining) / 90));
  if (Math.abs(stepPx) < floor) {
    stepPx = Math.sign(remaining) * Math.min(floor, Math.abs(remaining));
  }

  current += stepPx;
  if (Math.abs(target - current) < SETTLE) current = target;

  written = current;
  wroteAt = performance.now();
  window.scrollTo(0, current);

  if (current === target) {
    frame = 0;
    last = 0;
    return;
  }
  frame = requestAnimationFrame(step);
}

function run() {
  if (frame) return;
  last = 0;
  frame = requestAnimationFrame(step);
}

function stop() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  last = 0;
}

/** The menu (and anything else) locks the page by hiding overflow. */
const isLocked = () =>
  document.documentElement.style.overflow === 'hidden' ||
  document.body.style.overflow === 'hidden';

function onWheel(event) {
  // Pinch-zoom, a horizontal gesture, the lab canvas or an inner scroller that
  // already handled (and prevented) the wheel: not ours to touch.
  if (off) return;
  if (event.ctrlKey || event.shiftKey || event.defaultPrevented) return;
  if (isLocked()) return;

  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  const delta = event.deltaY * unit * SENSITIVITY;
  if (!delta) return;

  measure();
  if (limit <= 0) return;

  // The ends of the page belong to the browser: this is what keeps overscroll
  // bounce and "pull the page past the top" behaving the way they always did.
  //
  // Handing the wheel over is only safe once our own glide has settled. While
  // it is still running, the browser starts its own scroll animation for the
  // same gesture from its own origin, and the two fight: at the end of a page
  // the scroll position jumped back up by up to ~100px, frame after frame, for
  // as long as the wheel kept turning. One animator at a time.
  const atTop = window.scrollY <= EDGE && target <= EDGE;
  const atBottom = target >= limit - EDGE;
  if ((delta < 0 && atTop) || (delta > 0 && atBottom)) {
    if (!frame) return;
    event.preventDefault();
    target = clamp(target + delta);
    return;
  }

  event.preventDefault();
  target = clamp(target + delta);
  run();
}

function onScroll() {
  // Our own write: let the glide continue. Checked by time first, because a
  // scroll event can lag the value it reports by a frame and the px check
  // alone then cancelled the glide the moment it started moving fast.
  if (frame && performance.now() - wroteAt < 120) return;
  if (Math.abs(window.scrollY - written) < 1.5) return;

  // Anything else (keyboard, scrollbar, focus, a restored position, an anchor
  // the browser actually handled): it is the truth now, so rebase instead of
  // fighting it.
  stop();
  target = window.scrollY;
  current = window.scrollY;
}

function onClick(event) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest('a[href]');
  if (!link) return;

  let url;
  try {
    url = new URL(link.getAttribute('href'), window.location.href);
  } catch {
    return;
  }

  if (url.origin !== window.location.origin) return;
  if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
  if (url.hash.length < 2) return;

  let el = null;
  try {
    el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  } catch {
    el = null;
  }
  if (!el) return;

  // `html` is on `scroll-behavior: auto` while this runs, so the default would
  // jump. Glide it on the same curve as the wheel instead: one motion language.
  event.preventDefault();
  measure();

  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  target = clamp(el.getBoundingClientRect().top + window.scrollY - margin);
  current = window.scrollY;
  written = current;
  run();

  try {
    history.pushState(null, '', url.hash);
  } catch {
    /* a hash-only push is not worth a failure */
  }
}

/**
 * Installed once, on the pages that scroll. Touch, reduced motion and an
 * already constrained device or network keep the browser's native scroll.
 */
export function initSmoothScroll() {
  // A silent opt-out is impossible to debug from the outside, so the reason is
  // printed in dev. None of these should fire on an ordinary desktop.
  const reason = prefersReducedMotion()
    ? 'prefers-reduced-motion'
    : !isFinePointer()
      ? 'no fine pointer (touch)'
      : env().weak
        ? 'constrained device or network'
        : '';

  if (reason) {
    if (import.meta.env.DEV) console.info(`[smooth-scroll] native scroll (${reason})`);
    return;
  }

  // One easing per page: the stylesheet's smooth scroll and this loop cannot
  // share the page, or every frame of the glide becomes a browser animation of
  // its own and the scroll lags behind the pointer.
  document.documentElement.style.scrollBehavior = 'auto';

  measuredAt = -Infinity;
  measure();
  target = window.scrollY;
  current = target;
  written = target;

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => measure(), { passive: true });
  document.addEventListener('click', onClick);

  // Turning on reduced motion without a reload used to leave the glide running:
  // it stops, and the page's own scroll takes over from wherever it is, in one
  // step rather than mid-glide.
  onMediaChange('(prefers-reduced-motion: reduce)', (event) => {
    if (!event.matches) return;
    off = true;
    stop();
    target = window.scrollY;
    current = target;
    document.documentElement.style.scrollBehavior = '';
  });
}
