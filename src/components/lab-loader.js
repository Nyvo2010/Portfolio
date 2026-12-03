import { gsap } from 'gsap';
import { DUR, EASE, LOAD, COVER } from '../lib/motion.js';
import { consumeArrival } from './page-transition.js';
import { prefersReducedMotion, wait } from '../lib/env.js';

/**
 * The lab's curtain. It counts the pieces in while they load (capped, so a slow
 * connection cannot hold the page hostage), then gathers for a beat and rips
 * clear. The lift is heavier than a page turn, and the plates it uncovers
 * arrive on their own clock (see COVER in lib/motion.js).
 */

/**
 * Longest the whole cover may stay up, counted from navigation start. Every
 * plate on screen has to be loaded first (nothing draws them in afterwards),
 * so this is not a schedule but the last resort: a stalled file or a dead
 * connection must not leave the visitor on a loading screen for ever. Past
 * this budget the canvas is shown with whatever arrived.
 */
const BUDGET = 15000;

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

  // The count is a throttle, not a number sliding to a stop: one run that
  // starts slow and accelerates hard into the cap, so the digits rev up and
  // hit 100% as the page locks instead of creeping there for a second. The
  // two eased beats it used to have front-loaded their work and then slowed
  // down, which is exactly what read as dull.
  const displayed = { value: 0 };
  const climb = arriving
    ? Promise.resolve()
    : new Promise((resolve) => {
        gsap.to(displayed, {
          value: LOAD.cap,
          duration: LOAD.count * 0.72,
          ease: 'power4.in',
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

  // Every plate on screen must actually be there before the curtain moves,
  // because nothing draws the field in afterwards: a plate still decoding
  // would appear after the reveal as a dark frame that suddenly fills in. The
  // media promise settles on load *and* on error, so one broken file cannot
  // hold the page, and the cover's budget stays as the last resort.
  await Promise.race([media, budget]);

  if (arriving) {
    update(1);
    // An arrival already carries the frame the previous page raised, so it
    // dissolves instead of gathering. It still needs a beat of its own:
    // dissolving 90ms after landing fired the intro before the visitor had
    // arrived, which read as the animation starting too early.
    await wait(COVER.arrive * 1000);
  } else {
    await new Promise((resolve) => {
      gsap.to(displayed, {
        value: 1,
        duration: LOAD.tail,
        // the last digits finish early and hold, so 100% reads as reached
        ease: 'power4.out',
        onUpdate: () => update(displayed.value),
        onComplete: resolve,
      });
    });
    await wait(LOAD.hold * 1000);
  }

  // The field is already placed and loaded, so the only work left is painting
  // the in-view text; it happens under the curtain rather than in front of the
  // visitor.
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
    // again would read as the same gesture twice. A direct visit gets the
    // curtain gathering and then ripping clear of the canvas.
    if (arriving) {
      gsap.to(el, {
        autoAlpha: 0,
        scale: 1.02,
        transformOrigin: '50% 50%',
        duration: DUR.large,
        ease: EASE.inOut,
        onComplete: end,
      });
    } else {
      // The cover has weight: it presses up a hair before it goes, so the
      // lift has something to push against, then crosses the screen on a
      // curve that leaves hard and settles. Starting at speed is the slide
      // every site has. The press grows up from the bottom edge, so the
      // panel never opens a strip of the page at either edge.
      gsap
        .timeline({ onComplete: end })
        .to(el, {
          scaleY: 1.02,
          transformOrigin: '50% 100%',
          duration: COVER.gather,
          ease: 'power2.in',
        })
        .to(el, { yPercent: -100, duration: COVER.lift, ease: EASE.lift });
    }
    // a stalled tween must never leave the page behind the curtain
    window.setTimeout(end, 1600);
  });

  el.remove();
}
