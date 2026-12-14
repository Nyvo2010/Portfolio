import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR, DIST, EASE, STAGGER, designPx, forTravel } from './motion.js';

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Every entrance on the page is a function of the scroll position.
 *
 * The reveals used to be switched on by events: a ScrollTrigger toggled a
 * timeline (`play reverse play reverse`) the moment a block crossed a line,
 * and whenever the page was relaid out that same block was dropped wherever a
 * one-off check put it (`progress(inView ? 1 : 0)`). Three things followed,
 * and all three are visible. A fast wheel could pass a block before its
 * timeline had started, so the entrance played after the visitor had already
 * scrolled past it, or was cut short by the reverse on the way out. A reload
 * that restored a scroll position, a jump link and a page opened a screen
 * down never ran that check for the blocks the trigger considered already
 * entered, and those blocks stayed at opacity 0 for the whole visit - which
 * is why every pass carried another guard against leaving one behind. And a
 * hidden tab stops the frames that play a started timeline, so an entrance
 * that began just before the visitor switched away finished minutes later.
 * What a block showed depended on how the visitor had arrived, not on where
 * they were.
 *
 * Now the scroll position alone decides. Each block owns one ScrollTrigger
 * whose window is read from the page, and one timeline is scrubbed across
 * it, so the same scroll position always shows the same picture: reached by a
 * wheel, a fling, a jump link, a restored reload, a resize or a tab coming
 * back, the block is in the same place. Nothing is played out over time, so
 * nothing can be waiting for a frame that never arrives.
 */

/** Where a block's top has to be before its entrance starts, in viewports. */
const START = 0.92;

/**
 * How much scroll an entrance is spread over, in viewport heights.
 *
 * These numbers keep the shapes the page already had and only change how fast
 * they are consumed: a heading's lines still rise on the same curve, one
 * stagger apart, and a list still cascades further and slower than a single
 * line. Spread over the scroll rather than over time, the same gesture shows
 * the same thing at any speed, which is the whole trouble with a timed
 * reveal on a page someone scrolls at their own pace.
 */
export const SHARE = {
  line: 0.34,
  rise: 0.2,
  rows: 0.6,
  copy: 0.46,
};

const viewport = () => window.innerHeight;

const maxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

/**
 * The layout position of a node in the document.
 *
 * `getBoundingClientRect` reports a block that is mid-entrance where its
 * animation currently puts it, and a reveal measured that way would move its
 * own start line while it ran - one of the ways a block could end up never
 * finishing. `offsetTop` is the layout position: an animation happens on top
 * of it, never inside it.
 */
function layoutTop(el) {
  let top = 0;
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop;
  return top;
}

/**
 * Scrubs `timeline` across the scroll that belongs to `el`, and returns the
 * trigger so the caller can kill it.
 *
 * The window ends at most on the last pixel the page can scroll, so a block
 * near the end of the page - the footer's call to action, the last row of a
 * list - still finishes its entrance instead of being frozen half way
 * through it by a page that cannot scroll any further. It is the window that
 * moves up to fit, not its length that shrinks, so the entrance keeps the
 * shape it was designed with.
 */
export function linkReveal(el, timeline, share) {
  const length = () => viewport() * share;
  const start = () => Math.min(layoutTop(el) - viewport() * START, maxScroll() - length());

  const trigger = ScrollTrigger.create({
    trigger: el,
    start,
    end: () => `+=${length()}`,
    // Scrubbed, not toggled: the timeline's progress is read off the scroll
    // position every frame. A short smoothing keeps a fling from stepping the
    // entrance, but it also holds every block this many seconds behind the
    // wheel, and a page whose content trails the input reads as lag. A tenth of
    // a second still softens a fling without being felt as a delay.
    scrub: 0.1,
    animation: timeline,
  });

  // A trigger created at a restored scroll position reports no progress
  // until its first refresh, and ScrollTrigger defers that refresh by a
  // frame: without this, a reload a screen down painted the blocks in their
  // start state before they were put where the scroll had them. Measured
  // here, from the same window the trigger was given. (Checked in a headless
  // browser: progress is 0 at creation, 0.5 one refresh later.)
  const progress = (window.scrollY - start()) / length();
  timeline.progress(Math.max(0, Math.min(1, progress)));

  return trigger;
}

/* ---------------------------------------------------------------- *\
   the display lines
\* ---------------------------------------------------------------- */

const timelines = new Map();
const lineTriggers = [];
let heroPlayed = false;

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
 * Each line rises after the previous one, on the scroll.
 *
 * The timelines hold the line elements they were built from, so they are
 * rebuilt whenever the type is re-split (boot, resize, a late font). Without
 * that the old timeline kept animating detached nodes while the new lines
 * never moved at all. The rebuild is safe because the progress is taken from
 * the scroll position by linkReveal, not carried over from the old timeline.
 */
export function lineReveals() {
  clearLineTriggers();

  const still = reduced();

  document.querySelectorAll('[data-split]').forEach((el) => {
    const lines = [...el.querySelectorAll('.ln__i')];
    if (!lines.length) return;

    // no motion: the lines are simply part of the page
    if (still) {
      gsap.set(lines, { clearProps: 'transform,opacity' });
      return;
    }

    const timeline = buildTimeline(el);
    if (!timeline) return;

    // the hero is played by heroIntro once the curtain lifts, never on scroll
    if (el.closest('.hero')) {
      timeline.progress(heroPlayed ? 1 : 0);
      return;
    }

    lineTriggers.push(linkReveal(el, timeline, SHARE.line));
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

/* ---------------------------------------------------------------- *\
   everything smaller
\* ---------------------------------------------------------------- */

const softTriggers = [];
const softTimelines = [];
/** What the current set of soft triggers was built for. */
let builtFor = null;

function clearSoftTriggers() {
  softTriggers.forEach((trigger) => trigger.kill());
  softTriggers.length = 0;
  softTimelines.forEach((timeline) => timeline.kill());
  softTimelines.length = 0;
}

/**
 * Everything smaller fades and rises, on the scroll.
 *
 * Unlike the display lines, this set does not have to be rebuilt on a
 * relayout: the rows are built once (mountLists), the windows and the
 * triggers are read from the page on every refresh, and the progress is
 * taken from the scroll position. A pass that rebuilt them added a second
 * paused timeline writing the same opacity and offset to the same elements,
 * and whichever ran last decided where the next reveal started from. Only a
 * change of the motion preference needs the set built again.
 */
export function softReveals() {
  if (builtFor === reduced()) return;
  builtFor = reduced();

  clearSoftTriggers();
  // Killing a timeline leaves its targets where it last put them, so the
  // start state of the previous pass has to go too before the next one
  // writes over it - otherwise a block that was waiting to be revealed
  // stays at opacity 0 for the rest of the visit.
  gsap.set(
    document.querySelectorAll('[data-rise], [data-rows] .row, [data-rows] .rows__hint'),
    { clearProps: 'opacity,transform' },
  );

  if (reduced()) return;

  document.querySelectorAll('[data-rise]').forEach((el) => {
    if (el.closest('[data-split]')) return;

    const timeline = gsap.timeline({ paused: true });
    timeline.fromTo(
      el,
      { y: DIST.rise, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: forTravel(DIST.rise),
        ease: EASE.out,
        // hand opacity and transform back to the stylesheet once the reveal
        // is done, so a hover state can take over from an inline value
        clearProps: 'opacity,transform',
      },
    );
    softTimelines.push(timeline);
    softTriggers.push(linkReveal(el, timeline, SHARE.rise));
  });

  // One cascade per list: the rows rise after each other on a fixed stagger
  // from the moment the list is in view, rather than each row waiting for
  // its own entrance. Leaving the way it came in is the same cascade
  // reversed, which is what the scroll position now gives for free.
  document.querySelectorAll('[data-rows]').forEach((list) => {
    const rows = list.querySelectorAll('.row');
    if (!rows.length) return;

    const timeline = gsap.timeline({ paused: true });
    // The lift lands on the same entrance curve as everything else: quick out
    // of the gate, then a long settle.
    timeline.fromTo(
      rows,
      { y: designPx(DIST.row) },
      { y: 0, duration: DUR.rows, stagger: STAGGER.row, ease: EASE.out },
      0,
    );
    // The fade is over well before the lift settles, so each row is already
    // solid while it is still travelling, and opacity goes back to the
    // stylesheet so the hover dim can take over.
    timeline.fromTo(
      rows,
      { opacity: 0 },
      {
        opacity: 1,
        duration: DUR.base,
        stagger: STAGGER.row,
        ease: EASE.out,
        clearProps: 'opacity',
      },
      0,
    );
    // The "(Hover)" cue belongs to the list, so it arrives with the first
    // rows. Left out of the cascade it sat at full opacity over an empty
    // list, telling the visitor to hover something that had not risen yet.
    const cue = list.querySelector('.rows__hint');
    if (cue) {
      timeline.fromTo(
        cue,
        { opacity: 0 },
        { opacity: 1, duration: DUR.base, ease: EASE.out, clearProps: 'opacity' },
        0,
      );
    }

    softTimelines.push(timeline);
    softTriggers.push(linkReveal(list, timeline, SHARE.rows));
  });
}

/* ---------------------------------------------------------------- *\
   the chrome
\* ---------------------------------------------------------------- */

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
