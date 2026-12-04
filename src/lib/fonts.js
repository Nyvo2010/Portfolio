/**
 * The count on the curtain is the first text the site ever shows, and Inter
 * arrives after that first paint (`@fontsource-variable/inter` ships
 * `font-display: swap`). So the digits used to be painted in the system font
 * and then change face mid-count, which read as a glitch.
 *
 * The critical style in each page keeps the digits hidden; this uncovers them
 * once the real face is in - as early as the digits can be drawn correctly, so
 * the number is on screen for as much of the load as possible. There is no
 * timeout on purpose: a late font means the number starts a beat later, while a
 * timed reveal would bring back exactly the swap it exists to prevent. A font
 * that fails to load settles the promise too, so the count can never be hidden
 * for good (the markup also uncovers it as a last resort).
 */
const READY = 'data-font-ready';

let gate = null;
let revealed = false;

/** Requests the digit face once and hands back the promise for it. */
function fontsReady() {
  if (gate) return gate;

  if (typeof document === 'undefined' || !document.fonts || !document.fonts.ready) {
    gate = Promise.resolve();
    return gate;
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

  gate = document.fonts.ready.then(
    () => {},
    () => {},
  );
  return gate;
}

/** Uncovers the digits as soon as the face is in, and starts their count. */
export function revealCurtainCount() {
  if (revealed || typeof document === 'undefined') return;
  revealed = true;
  fontsReady().then(() => document.documentElement.setAttribute(READY, ''));
}
