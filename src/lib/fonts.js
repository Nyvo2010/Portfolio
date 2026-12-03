/**
 * The count on the curtain is the first text the site ever shows, and Inter
 * arrives after that first paint (`@fontsource-variable/inter` ships
 * `font-display: swap`). So the digits used to be painted in the system font
 * and then change face mid-count, which read as a glitch.
 *
 * The critical style in each page keeps the digits hidden; this uncovers them
 * once the real face is in. There is no timeout on purpose: a late font means
 * the number starts a beat later, while a timed reveal would bring back exactly
 * the swap it exists to prevent. A font that fails to load settles the promise
 * too, so the count can never be hidden for good.
 */
const READY = 'data-font-ready';

let started = false;

export function revealCurtainCount() {
  if (started || typeof document === 'undefined') return;
  started = true;

  const root = document.documentElement;
  const show = () => root.setAttribute(READY, '');

  if (!document.fonts || !document.fonts.ready) {
    show();
    return;
  }

  // Ask for the face the page is set in, so the wait does not depend on whether
  // the hidden digits happened to be laid out yet.
  if (typeof document.fonts.load === 'function') {
    try {
      document.fonts.load('500 14px "Inter Variable"').catch(() => {});
    } catch {
      /* older engines: `ready` alone is enough */
    }
  }

  document.fonts.ready.then(show, show);
}
