import { gsap } from 'gsap';
import { CURTAIN, EASE } from './motion.js';

/**
 * The one way a curtain leaves the page.
 *
 * Every entry runs through here - the loading screen on a direct visit, the
 * frame a page turn raises, the lab's cover - so the panel always presses up a
 * hair against the page and then crosses it on the lift curve. An arrival used
 * to dissolve instead of sliding, and the lab's cover pressed where the
 * homepage's did not, so the same screen read as a different gesture depending
 * on how the visitor had reached the page.
 *
 * `hold` is a beat at 100% first: the panel is the number, and a count that
 * leaves before it has been read is just a dark screen with text on it.
 *
 * `onLift` fires as the panel starts moving, so an intro plays out from under
 * it instead of after it has gone. It is skipped when the panel has already
 * been taken down (the failsafe in the markup), because a chrome intro on a
 * page the visitor is already reading reads as a flash.
 *
 * The promise always settles. A stalled tween, a lost frame or a tab
 * backgrounded mid-lift resolves it so the caller can drop the panel: no page
 * may be left behind a fixed curtain.
 */
export function liftCurtain(el, { hold = CURTAIN.hold, onLift } = {}) {
  return new Promise((resolve) => {
    if (!el) {
      resolve();
      return;
    }

    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      resolve();
    };

    window.setTimeout(() => {
      if (onLift && el.isConnected) {
        try {
          onLift();
        } catch (error) {
          console.error('[curtain] intro', error);
        }
      }

      try {
        gsap
          .timeline({ onComplete: end })
          .to(el, {
            // the press gives the lift something to push against, and it grows
            // up from the bottom edge so the panel never opens a strip of the
            // page at either side
            scaleY: 1.02,
            transformOrigin: '50% 100%',
            duration: CURTAIN.gather,
            ease: 'power2.in',
          })
          .to(el, { yPercent: -100, duration: CURTAIN.lift, ease: EASE.lift });
      } catch {
        end();
      }

      // just past the travel, so a killed timeline still frees the page
      window.setTimeout(end, (CURTAIN.gather + CURTAIN.lift) * 1000 + 500);
    }, hold * 1000);
  });
}
