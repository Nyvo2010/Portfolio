import { LOAD } from '../lib/motion.js';
import { liftCurtain } from '../lib/curtain.js';
import { consumeArrival } from './page-transition.js';
import { prefersReducedMotion, wait, nextFrame } from '../lib/env.js';

/** Longest the curtain stays for its own sake, counted from navigation start. */
const MIN_VISIBLE = 420;

/**
 * Resolves once the curtain has gone. `onLift` fires the moment it starts
 * moving, so the intro plays out from under it instead of after it.
 *
 * This deliberately does not wait for `window.load` or the portrait image.
 * Those made the curtain sit while the network was busy, and a single stalled
 * image could hold the whole page hostage. The inline failsafe in index.html
 * removes the curtain even if this module never runs.
 */
export async function initLoader(onLift) {
  const el = document.querySelector('[data-loader]');
  // read before any await: the flag describes how this document was entered
  const arriving = consumeArrival();

  let lifted = false;
  const lift = () => {
    if (lifted) return;
    lifted = true;
    try {
      if (onLift) onLift();
    } catch (error) {
      console.error('[portfolio] intro', error);
    }
  };

  const finish = () => {
    try {
      if (typeof window.__loaderFinish === 'function') window.__loaderFinish();
    } catch {
      /* the inline fallback owns the element now */
    }
  };

  if (!el) {
    lift();
    return;
  }

  if (prefersReducedMotion()) {
    finish();
    lift();
    el.remove();
    return;
  }

  try {
    // One paint first, so the curtain lifts onto a laid-out page.
    await nextFrame();

    if (arriving) {
      // the previous page already read 100% while it handed over: this page
      // opens on the same reading, never a second count from zero
      finish();
      await nextFrame();
    } else {
      await wait(Math.max(0, MIN_VISIBLE - performance.now()));
      finish();
      // the tail lands the count on 100%; the curtain's own hold is the beat
      // after that, so it is not repeated here
      await wait(LOAD.tail * 1000);
    }

    // the same press-and-lift as every other page, arrival or direct visit
    await liftCurtain(el, { onLift: lift });
  } finally {
    // `finally` also covers a throw from GSAP, a lost frame, or a tab that was
    // backgrounded mid-lift: the page is never left behind a fixed curtain.
    finish();
    lift();
    el.remove();
  }
}
