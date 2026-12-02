import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR, DIST, EASE, STAGGER, designPx, forTravel } from './motion.js';

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const timelines = new Map();
const lineTriggers = [];
const softTriggers = [];
const softTimelines = [];
let heroPlayed = false;

/**
 * The soft reveals are rebuilt on every relayout. Killing only their triggers
 * left the timelines alive: each pass added another paused timeline writing the
 * same opacity and offset to the same elements, and whichever one ran last
 * decided what the next reveal started from.
 */
function clearSoftTriggers() {
  softTriggers.forEach((trigger) => trigger.kill());
  softTriggers.length = 0;
  softTimelines.forEach((timeline) => timeline.kill());
  softTimelines.length = 0;
}

function buildTimeline(el) {
  const lines = [...el.querySelectorAll('.ln__i')];
  if (!lines.length) return null;

  const timeline = gsap.timeline({ paused: true });
  gsap.set(lines, { yPercent: DIST.line, opacity: 0 });

  lines.forEach((line, index) => {
    timeline.to(
      line,
      { yPercent: 0, opacity: 1, duration: DUR.large, ease: EASE.out },
      index * STAGGER.line,
    );
  });

  timelines.set(el, timeline);
  return timeline;
}

function clearLineTriggers() {
  lineTriggers.forEach((trigger) => trigger.kill());
  lineTriggers.length = 0;
  timelines.forEach((timeline) => timeline.kill());
  timelines.clear();
}

/**
 * Each line rises after the previous one, on scroll.
 *
 * The timelines hold the line elements they were built from, so they are
 * rebuilt whenever the type is re-split (boot, resize, a late font). Without
 * that, the old timeline kept animating detached nodes and the new lines never
 * played at all.
 */
export function lineReveals() {
  clearLineTriggers();

  document.querySelectorAll('[data-split]').forEach((el) => {
    const timeline = buildTimeline(el);
    if (!timeline) return;

    // the hero is played by heroIntro once the curtain lifts, never on scroll
    if (el.closest('.hero')) {
      timeline.progress(heroPlayed || reduced() ? 1 : 0);
      return;
    }

    if (reduced()) {
      timeline.progress(1);
      return;
    }

    // already in the reading zone after a relayout: show it now rather than
    // wait for a trigger that refresh does not replay
    const shown = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    timeline.progress(shown ? 1 : 0);

    lineTriggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        // every pass replays: lines rise as the block arrives, run back out as
        // it leaves, from whichever direction it is entered
        toggleActions: 'play reverse play reverse',
        animation: timeline,
      }),
    );
  });
}

/** Hero lines, played once the loader starts lifting. */
function playHero() {
  heroPlayed = true;
  const el = document.querySelector('.hero [data-split]');
  const timeline = el && timelines.get(el);
  if (!timeline) return;
  if (reduced()) timeline.progress(1);
  else if (timeline.progress() === 0 && !timeline.isActive()) timeline.play();
}

/**
 * Everything smaller fades and rises.
 *
 * Safe to call again: it tears down the triggers and timelines of the previous
 * pass first. The layout pass calls it for that reason - a viewport change can
 * bring a block that was below the fold into view while its timeline is still
 * sitting at its start, and ScrollTrigger refreshing does not replay a
 * `toggleActions` that was never armed. Rebuilding with the explicit in-view
 * check below is what puts that block on screen instead of leaving it at
 * opacity 0.
 */
export function softReveals() {
  // Everything a pass of this function can hide.
  const targets = document.querySelectorAll('[data-rise], [data-rows] .row');

  clearSoftTriggers();
  // A layout pass that lands after the visitor asked for less motion still has
  // to drop the triggers and timelines the previous pass built - and the start
  // state those timelines had written. Killing a `from` tween leaves its
  // targets where it put them, so without this every block that was waiting to
  // be revealed stayed at opacity 0 for the rest of the visit.
  if (reduced()) {
    gsap.set(targets, { clearProps: 'opacity,transform' });
    return;
  }

  // Paused timelines with an explicit in-view check, mirroring lineReveals:
  // elements already in the reading zone show immediately instead of waiting
  // for a trigger that a refresh does not replay, and below-fold elements
  // start hidden and play on enter.
  document.querySelectorAll('[data-rise]').forEach((el) => {
    if (el.closest('[data-split]')) return;

    const timeline = gsap.timeline({ paused: true });
    timeline.from(el, {
      y: DIST.rise,
      opacity: 0,
      duration: forTravel(DIST.rise),
      ease: EASE.out,
      clearProps: 'opacity,transform',
    });
    softTimelines.push(timeline);

    const shown = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    timeline.progress(shown ? 1 : 0);

    softTriggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: 'top 94%',
        toggleActions: 'play reverse play reverse',
        animation: timeline,
      }),
    );
  });

  // One cascade per list: the rows rise after each other on a fixed stagger
  // from the moment the list is in view, rather than each row waiting for its
  // own entrance. Leaving the way it came in is the same cascade reversed.
  // Where the list has to be before its cascade starts, as a share of the
  // viewport height. At 92% only the bottom edge of the list had entered, so
  // every row finished rising while it was still out of sight and the list
  // simply appeared already in place.
  const ROWS_START = 0.82;

  document.querySelectorAll('[data-rows]').forEach((list) => {
    const rows = list.querySelectorAll('.row');
    if (!rows.length) return;

    const timeline = gsap.timeline({ paused: true });
    // The lift lands on the same entrance curve as everything else: quick out
    // of the gate, then a long settle. The previous curve started slowly and
    // was fastest at the end, so most of the travel happened in the last few
    // frames and read as a snap into place rather than as a rise.
    timeline.from(
      rows,
      {
        y: designPx(DIST.row),
        duration: DUR.rows,
        stagger: STAGGER.row,
        ease: EASE.out,
      },
      0,
    );
    // the fade is over well before the lift settles, so each row is already
    // solid while it is still travelling
    timeline.from(
      rows,
      {
        opacity: 0,
        duration: DUR.base,
        stagger: STAGGER.row,
        ease: EASE.out,
        // hand opacity back to the stylesheet once the reveal is done, so the
        // hover dim can take over instead of fighting an inline value
        clearProps: 'opacity',
      },
      0,
    );
    // The "(Hover)" cue belongs to the list, so it arrives with the first rows.
    // Left out of the cascade it sat at full opacity over an empty list, telling
    // the visitor to hover something that had not risen into place yet.
    const cue = list.querySelector('.rows__hint');
    if (cue) {
      timeline.from(
        cue,
        { opacity: 0, duration: DUR.base, ease: EASE.out, clearProps: 'opacity' },
        0,
      );
    }

    softTimelines.push(timeline);

    const shown = list.getBoundingClientRect().top < window.innerHeight * ROWS_START;
    timeline.progress(shown ? 1 : 0);

    softTriggers.push(
      ScrollTrigger.create({
        trigger: list,
        start: `top ${ROWS_START * 100}%`,
        toggleActions: 'play reverse play reverse',
        animation: timeline,
      }),
    );
  });
}

/**
 * The header arrives with the first frame after a curtain, on every page and
 * on the same curve, so the homepage intro and the lab intro are one gesture.
 */
export function introHeader() {
  if (reduced()) return;
  const header = document.querySelector('.header__inner');
  if (!header) return;

  gsap.fromTo(
    header,
    { opacity: 0, y: -DIST.header },
    {
      opacity: 1,
      y: 0,
      duration: forTravel(DIST.header),
      ease: EASE.out,
      delay: DUR.fast,
    },
  );
}

export function heroIntro() {
  if (reduced()) {
    playHero();
    return;
  }

  playHero();
  introHeader();
}
