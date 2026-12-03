import { CURTAIN } from './motion.js';
import { prefersReducedMotion } from './env.js';

/** How long before the curtain has finished leaving that the draw starts. */
const LEAD = 200;

/**
 * Draws the column grid up the page once the loading screen is out of the way.
 *
 * The layer is scaled from its bottom edge (see guides.css), so the hairlines
 * grow upwards like a line being drawn rather than fading in. The clipped state
 * is already in the markup, so the grid is never visible at full height before
 * the draw starts; this only arms the travel, and drops both states once it has
 * finished so the layer is left with nothing to transition.
 */
function drawGuides() {
  const el = document.querySelector('.guides');
  if (!el || prefersReducedMotion()) return;

  // Read the clipped state back before arming the transition: a transition
  // cannot start from a state the browser has not computed yet.
  void el.offsetHeight;
  el.classList.add('is-drawn');

  const done = () => el.classList.remove('is-drawing', 'is-drawn');

  el.addEventListener('transitionend', done, { once: true });
  // a lost frame or a backgrounded tab must never leave the grid half drawn;
  // just past --motion-large, the travel the draw shares with the curtain
  window.setTimeout(done, 900);
}

/**
 * The version the pages call from the curtain's lift: the draw is held back
 * until the last stretch of the lift, so the grid is already being drawn as the
 * bottom of the page is uncovered instead of waiting for the curtain to leave.
 * The duration is the curtain's own, so every page - the lab's cover included -
 * starts the draw in the same last stretch of the lift.
 */
export function drawGuidesWithCurtain(duration = CURTAIN.gather + CURTAIN.lift) {
  const delay = Math.max(0, duration * 1000 - LEAD);
  window.setTimeout(drawGuides, delay);
}
