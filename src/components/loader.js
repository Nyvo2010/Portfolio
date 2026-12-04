import { LOAD } from '../lib/motion.js';
import { liftCurtain } from '../lib/curtain.js';
import { consumeArrival } from './page-transition.js';
import { prefersReducedMotion, wait, nextFrame } from '../lib/env.js';

/**
 * How long the lift may wait for the page's pictures. They are requested from
 * the first frame, so a normal connection settles well inside this; the cap is
 * there for a stalled file.
 */
const MEDIA_BUDGET = 2500;

/** The count's final stretch must land even if the ramp was slow to start. */
const TAIL_CAP = 1400;

/** The inline count's promise: it settles once the digits have reached 100%. */
function counted() {
  const promise = typeof window !== 'undefined' ? window.__loaderCounted : null;
  if (promise && typeof promise.then === 'function') return promise;
  return wait(LOAD.tail * 1000);
}

/**
 * Resolves once the curtain has gone. `onLift` fires the moment it starts
 * moving, so the intro plays out from under it instead of after it.
 *
 * This deliberately does not wait for `window.load` or the portrait image.
 * Those made the curtain sit while the network was busy, and a single stalled
 * image could hold the whole page hostage. The inline failsafe in index.html
 * removes the curtain even if this module never runs.
 *
 * `pictures` is the work of fetching what the first screens show. It runs from
 * the first frame, beside the boot, and the lift waits for it, so the page is
 * whole the moment it is uncovered instead of filling itself in as it is
 * scrolled. The number itself is not timed here: it has been climbing since the
 * markup could show it, paced by the progress this boot reported.
 */
export async function initLoader(onLift, pictures = Promise.resolve()) {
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
      // The count is already running; this is the work it has been reporting.
      await Promise.race([Promise.resolve(pictures), wait(MEDIA_BUDGET)]);

      try {
        if (typeof window.__loaderProgress === 'function') window.__loaderProgress(1);
      } catch {
        /* the number keeps its own pace */
      }

      // the tail lands the count on 100%, and the last stretch keeps the pace
      // of the rest instead of jumping from wherever the load left it
      finish();
      await Promise.race([counted(), wait(TAIL_CAP)]);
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
