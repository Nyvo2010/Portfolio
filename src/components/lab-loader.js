import { gsap } from 'gsap';
import { DUR, EASE, LOAD } from '../lib/motion.js';
import { consumeArrival } from './page-transition.js';
import { prefersReducedMotion, wait } from '../lib/env.js';

/**
 * The lab's curtain. It counts the pieces in while they load (capped, so a slow
 * connection cannot hold the page hostage), then lifts on the same curve and
 * duration as every other page turn.
 */

/**
 * Longest the whole cover may stay up, counted from navigation start. The
 * count, the folder probe and the plates each have their own cap, but their
 * caps add up: 4x CPU and 1.6Mbit put the curtain at nine seconds. Past this
 * budget the canvas is shown with whatever arrived - every plate keeps its
 * dark frame and fades in on its own as it lands.
 */
const BUDGET = 3600;

export async function initLabLoader(onReveal, ready = Promise.resolve()) {
  const el = document.querySelector('[data-lab-loader]');
  // read before any await: the flag describes how this document was entered
  const arriving = consumeArrival();
  // one clock for the whole cover; awaiting a settled promise is a no-op, so
  // every wait below simply stops waiting once the budget is spent
  const budget = wait(Math.max(0, BUDGET - performance.now()));

  if (!el || prefersReducedMotion()) {
    if (el) el.remove();
    if (onReveal) await onReveal();
    return;
  }

  const count = el.querySelector('[data-lab-loader-count]');

  const update = (value) => {
    const progress = Math.min(1, Math.max(0, value));
    if (count) count.textContent = `${Math.round(progress * 100)}%`;
  };

  update(arriving ? 1 : 0);

  // The count is a short, eased climb rather than a number that jumps from 0
  // to 100 when the cache is warm. An arrival skips it: the number is already
  // at 100 and only the lift is left.
  const displayed = { value: 0 };
  const climb = arriving
    ? Promise.resolve()
    : new Promise((resolve) => {
        gsap.to(displayed, {
          value: LOAD.cap,
          duration: LOAD.count,
          // power3.out is the same cubic the inline counter uses
          ease: 'power3.out',
          onUpdate: () => update(displayed.value),
          onComplete: resolve,
        });
      });

  const fonts =
    document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, wait(1200)])
      : wait(0);

  // The plates do not exist yet when this module starts: the folder has to be
  // probed for dimensions first. The count covers that work, and the media wait
  // happens after it, otherwise a fast count would query nothing and the
  // curtain could lift onto an empty field.
  //
  // The probe has no timeout of its own - one stalled file would never settle -
  // so the count and the pieces wait on the budget instead. Neither is a
  // schedule: a normal load settles long before it, and the canvas still
  // reveals whatever did arrive.
  await Promise.race([Promise.all([climb, fonts, ready]), budget]);

  // Only the plates that are on screen decide when the curtain lifts. The
  // canvas keeps several wrapped copies of every piece in the DOM, so waiting
  // for all of them held the page behind the curtain for the whole cap on a
  // phone, for pieces that were nowhere near the viewport. The rest keep their
  // dark frame and fade in as they arrive, exactly as they always did.
  const onScreen = [...document.querySelectorAll('.lab-item')].filter((el) => {
    const rect = el.getBoundingClientRect();
    // both axes: the lattice wraps in x as well as y, so a piece that is far off
    // to the side is no more visible than one above or below the fold
    return (
      rect.bottom > -120 &&
      rect.top < window.innerHeight + 120 &&
      rect.right > -120 &&
      rect.left < window.innerWidth + 120
    );
  });
  const images = onScreen.flatMap((el) => [...el.querySelectorAll('img')]);
  const videos = onScreen.flatMap((el) => [...el.querySelectorAll('video')]);
  const media = new Promise((resolve) => {
    const total = images.length + videos.length;
    if (!total) {
      resolve();
      return;
    }

    let remaining = total;
    const settle = () => {
      remaining -= 1;
      if (!remaining) resolve();
    };

    images.forEach((image) => {
      if (image.complete) settle();
      else {
        image.addEventListener('load', settle, { once: true });
        image.addEventListener('error', settle, { once: true });
      }
    });

    videos.forEach((video) => {
      if (video.readyState >= 2) settle();
      else {
        video.addEventListener('loadeddata', settle, { once: true });
        video.addEventListener('error', settle, { once: true });
      }
    });
  });

  // The media wait is capped in both directions: an arrival only needs a beat,
  // and a direct visit must never sit at the cap waiting for a slow image, nor
  // past the cover's budget when the count and the probe already spent it.
  await Promise.race([
    media,
    wait((arriving ? LOAD.arrivalMedia : LOAD.media) * 1000),
    budget,
  ]);

  if (arriving) {
    update(1);
    await wait(90);
  } else {
    await new Promise((resolve) => {
      gsap.to(displayed, {
        value: 1,
        duration: LOAD.tail,
        ease: 'power3.out',
        onUpdate: () => update(displayed.value),
        onComplete: resolve,
      });
    });
    await wait(LOAD.hold * 1000);
  }

  // The pieces arrive while the panel is still travelling, so the canvas is
  // already alive by the time the curtain clears instead of starting after it.
  // The reveal also paints any in-view text, so that work happens under the
  // curtain rather than in front of the visitor.
  if (onReveal) {
    try {
      // The reveal builds and paints the canvas, and waits for the folder probe.
      // It must not extend the cover past the budget either: a curtain that
      // waits ten seconds for plates is worse than plates that fade in later.
      await Promise.race([onReveal(), budget]);
    } catch (error) {
      console.error('[lab] reveal', error);
    }
  }

  await new Promise((resolve) => {
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      resolve();
    };

    // An arrival dissolves the frame the previous page raised: sliding it up
    // again would read as the same gesture twice. A direct visit still gets the
    // curtain lifting off the canvas.
    gsap.to(
      el,
      arriving
        ? {
            autoAlpha: 0,
            scale: 1.02,
            transformOrigin: '50% 50%',
            duration: DUR.large,
            ease: EASE.inOut,
            onComplete: end,
          }
        : {
            yPercent: -100,
            duration: DUR.large,
            ease: EASE.inOut,
            onComplete: end,
          },
    );
    window.setTimeout(end, 1200);
  });

  el.remove();
}
