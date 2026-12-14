import '@fontsource-variable/inter';

import './styles/index.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { initLoader } from './components/loader.js';
import { initClock } from './components/clock.js';
import { initLinks } from './components/links.js';
import { initMenu } from './components/menu.js';
import { initPageTransition } from './components/page-transition.js';
import { initHeader } from './components/header.js';
import { initScale } from './lib/scale.js';
import { fitText } from './lib/fit.js';
import { fadeIn, pictureReady, watchInViewVideos, warmMedia } from './lib/media.js';
import { initLayout, onLayout } from './lib/layout.js';
import { lineReveals, softReveals, introHeader } from './lib/reveal.js';
import { splitGroup, unsplit } from './lib/split.js';
import { drawGuidesWithCurtain } from './lib/guides.js';
import { initSmoothScroll } from './lib/smooth-scroll.js';
import { revealCurtainCount } from './lib/fonts.js';
import { env, nextFrame, wait } from './lib/env.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * The grain painter is the largest script on the page and nothing before the
 * curtain lifts waits on it, so it is its own chunk, started here and awaited
 * only where the title is painted. See the same note in src/main.js.
 */
let grainModule = null;
const grainReady = import('./lib/grain-text.js').catch((error) => {
  console.error('[project] grain', error);
  return null;
});
grainReady.then((module) => {
  grainModule = module;
});

// The curtain's number must be in Inter, never the fallback it would swap out of
revealCurtainCount();

// Same reasoning as the homepage: a phone's URL bar sliding away is not a
// relayout, and treating it as one was the biggest source of mobile jank.
ScrollTrigger.config({ ignoreMobileResize: true });

const applyScale = initScale();
const mobile = window.matchMedia('(max-width: 860px)');
const SPLIT = '[data-split]';

function splitAll() {
  const blocks = [...document.querySelectorAll(SPLIT)];

  // a phone has no width for one element per rendered line
  if (mobile.matches) blocks.forEach((el) => unsplit(el));
  // one measurement pass for the whole page, not one layout per heading
  else splitGroup(blocks);
}

function fitDisplays() {
  const title = document.querySelector('.project-hero__title');
  const head = document.querySelector('.project-hero__head');
  if (title && head) fitText(title, { limit: head, min: 18 });

  const cta = document.querySelector('.footer__stage .display');
  const footerStage = document.querySelector('.footer__stage');
  if (cta && footerStage) fitText(cta, { limit: footerStage, min: 18 });
}

/** Back to plain text, then split again: the order every path shares. */
function relayoutType() {
  document.querySelectorAll(SPLIT).forEach((el) => unsplit(el));
  fitDisplays();
  splitAll();
}

function safe(label, fn) {
  try {
    return fn();
  } catch (error) {
    console.error(`[project] ${label}`, error);
    return undefined;
  }
}

async function boot() {
  // first, so the very first wheel is already on the smoothed path
  safe('smooth scroll', initSmoothScroll);
  safe('links', initLinks);
  safe('page transition', initPageTransition);
  // gallery clips wait until they are on screen instead of all starting at load
  safe('videos', () => watchInViewVideos());
  // The gallery is lazy, and lazy loading guesses its lead distance from the
  // connection - short on a slow one, which is exactly where a shot was still
  // empty when it came into view. The frame holds a dark plate, the picture
  // fades in once it can paint, and the request starts a screen early.
  safe('media', () => {
    document
      .querySelectorAll('.project-shot img, .project-hero__media img')
      .forEach(fadeIn);
    if (!env().slowNetwork) warmMedia('.project-shot img');
  });
  safe('clock', initClock);
  safe('menu', initMenu);

  initLayout(() => {
    applyScale();
    relayoutType();
    lineReveals();
    // The soft reveals follow the scroll, so a viewport change cannot leave a
    // block behind at opacity 0: their windows are re-read on refresh and
    // their progress comes from the position. This pass only rebuilds them if
    // the motion preference changed, which is why the call stays here.
    softReveals();
    if (grainModule) grainModule.renderGrainText();
  });

  safe('scale', applyScale);

  // the title is measured against the real face, not the fallback
  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready, wait(2000)]);
  }
  safe('type', relayoutType);

  safe('line reveals', lineReveals);
  safe('soft reveals', softReveals);

  await nextFrame();

  try {
    // painted before the curtain lifts, so plain text never swaps to grain
    // in front of the visitor
    const grain = await grainReady;
    if (grain) await grain.initGrainText('[data-grain]');
  } catch (error) {
    console.error('[project] grain', error);
  }

  // The shot the page lands on is part of its first frame: the lift waits for
  // it, the same way the homepage's lift waits for the lab teaser. A page that
  // opens on an empty hero plate is the whole loading screen spent for nothing.
  // The gallery below stays lazy and starts a screen early (see `media`).
  const pictures = Promise.all(
    [...document.querySelectorAll('.project-hero__media img, .project-hero__media video')].map(
      pictureReady,
    ),
  );

  await initLoader(() => {
    introHeader();
    // the grid starts drawing as the curtain uncovers the bottom of the page
    safe('guides', drawGuidesWithCurtain);
  }, pictures);

  safe('header', initHeader);

  ScrollTrigger.refresh();
  onLayout(() => ScrollTrigger.refresh());

  // the gallery images can still settle after boot
  if (document.readyState === 'complete') ScrollTrigger.refresh();
  else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

boot().catch((error) => {
  console.error('[project] boot', error);
  if (typeof window.__loaderDismiss === 'function') window.__loaderDismiss();
});

// Dev-only visual feedback overlay (local-only, never deployed).
if (import.meta.env.DEV) {
  import(/* @vite-ignore */ './dev/agentation.local.jsx').catch(() => {});
}

