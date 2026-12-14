import '@fontsource-variable/inter';

import './styles/index.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { initLoader } from './components/loader.js';
import { initClock } from './components/clock.js';
import { initLinks } from './components/links.js';
import { mountLists } from './components/rows.js';
import { initLabHint } from './components/lab-hint.js';
import { initAboutHover } from './components/about-hover.js';
import { initAboutLines } from './components/about-lines.js';
import { initCursorHint } from './components/cursor-hint.js';
import { initPageTransition } from './components/page-transition.js';
import { initHeader } from './components/header.js';
import { initHero } from './components/hero.js';
import { initMenu } from './components/menu.js';
import { fitText } from './lib/fit.js';
import { initScale } from './lib/scale.js';
import { lineReveals, softReveals, heroIntro } from './lib/reveal.js';
import { initLayout, onLayout } from './lib/layout.js';
import { splitGroup, unsplit } from './lib/split.js';
import { drawGuidesWithCurtain } from './lib/guides.js';
import { initSmoothScroll } from './lib/smooth-scroll.js';
import { revealCurtainCount } from './lib/fonts.js';
import { nextFrame } from './lib/env.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * The grain painter is the largest script on the page, and the first frames do
 * not need it: nothing it paints is on screen until the hero's own paint, which
 * happens under the curtain. It loads as its own chunk, started here so it
 * arrives beside the fonts and the type pass, and awaited only where the hero
 * needs it.
 */
let grainModule = null;
const grainReady = import('./lib/grain-text.js').catch((error) => {
  console.error('[portfolio] grain', error);
  return null;
});
grainReady.then((module) => {
  grainModule = module;
});

// The curtain's number must be in Inter, never the fallback it would swap out
// of. Requesting the face first also gets the number on screen as early as it
// can be drawn in the right type.
revealCurtainCount();

// iOS/Android report a resize every time the URL bar slides away. Recomputing
// the whole type system and every grain canvas mid-scroll was the single
// biggest source of mobile jank.
ScrollTrigger.config({ ignoreMobileResize: true });

const applyScale = initScale();

const SPLIT = '[data-split]';

function fitDisplays() {
  const heroTitle = document.querySelector('.hero__stage .display');
  const heroStage = document.querySelector('.hero__stage');
  if (heroTitle && heroStage) fitText(heroTitle, { limit: heroStage, min: 18 });

  const cta = document.querySelector('.footer__stage .display');
  const footerStage = document.querySelector('.footer__stage');
  if (cta && footerStage) fitText(cta, { limit: footerStage, min: 18 });
}

const mobile = window.matchMedia('(max-width: 860px)');

function splitAll() {
  const blocks = [...document.querySelectorAll(SPLIT)];

  // a phone has no width for one element per rendered line: the type wraps to
  // a word or two, and justifying those lines opens gaps wide enough to read
  // as broken. There the browser owns the line breaks, and the grain effect
  // (which paints one canvas per line) sits out.
  if (mobile.matches) blocks.forEach((el) => unsplit(el));
  // one measurement pass for the whole page, not one layout per heading
  else splitGroup(blocks);
}

/**
 * The type is always rebuilt in one order: back to plain text, fit to the stage,
 * then split. Fitting a block that is already split measures the line breaks of
 * the previous width, so the fitted size can force an extra wrap. Every path
 * that changes the width goes through here, so boot, resize and a late font all
 * land on the same layout.
 */
function relayoutType() {
  document.querySelectorAll(SPLIT).forEach((el) => unsplit(el));
  fitDisplays();
  splitAll();
}

/**
 * What the page's work is actually up to, for the number on the curtain
 * (index.html). It paces the count, so the number never runs ahead of the
 * loading it is there to report.
 */
function progress(fraction) {
  if (typeof window.__loaderProgress === 'function') window.__loaderProgress(fraction);
}

/** One failing effect must never stop the rest of the page from booting. */
function safe(label, fn) {
  try {
    return fn();
  } catch (error) {
    console.error(`[portfolio] ${label}`, error);
    return undefined;
  }
}

/**
 * The fallback face is visible until the variable font arrives. Waiting
 * forever was another way the curtain could stall, so the wait is capped; if
 * the font lands late the layout is rebuilt once instead of being left wrong.
 */
async function readyFonts() {
  if (!document.fonts || !document.fonts.ready) return false;
  let timedOut = false;
  const timeout = new Promise((resolve) => {
    setTimeout(() => {
      timedOut = true;
      resolve();
    }, 3000);
  });
  await Promise.race([document.fonts.ready, timeout]);
  return timedOut;
}

/** Last-resort paint: remove every hidden state if boot fails part-way. */
function revealFallback() {
  safe('fallback', () => {
    document.querySelectorAll('.is-grain').forEach((el) => {
      el.classList.remove('is-grain', 'is-grain--block');
      el.querySelectorAll('.grain__c').forEach((canvas) => canvas.remove());
    });
    gsap.set(`${SPLIT} .ln__i`, { yPercent: 0, opacity: 1 });
    gsap.set('[data-rise], [data-rows] .row, .header__inner', {
      opacity: 1,
      y: 0,
      clearProps: 'transform',
    });
  });
}

async function boot() {
  // first, so the very first wheel is already on the smoothed path
  safe('smooth scroll', initSmoothScroll);
  safe('links', initLinks);
  safe('page transition', initPageTransition);
  safe('lists', mountLists);
  safe('about hover', initAboutHover);
  safe('cursor hint', initCursorHint);
  safe('clock', initClock);
  safe('menu', initMenu);
  progress(0.08);

  // One ordered pass for every viewport change, installed before the first
  // paint so a resize during boot and one after it take the same path.
  // Components registered their own work on top of it (grain images, row
  // geometry, the lab cluster); the forced variant serves late fonts.
  let aboutLines = null;

  const relayoutNow = initLayout(() => {
    applyScale();
    relayoutType();
    if (aboutLines) aboutLines();
    lineReveals();
    // The soft reveals follow the scroll, so a viewport change cannot leave a
    // block behind at opacity 0: their windows are re-read on refresh and
    // their progress comes from the position. This pass only rebuilds them if
    // the motion preference changed, which is why the call stays here.
    softReveals();
    if (grainModule) grainModule.renderGrainText();
  });

  // sizing the display type has to happen against the real face, not the fallback
  const fontTimedOut = await readyFonts();

  safe('scale', applyScale);
  safe('type', relayoutType);

  // after the type pass and with the real face: the about copy is split into
  // words per rendered line here, and again whenever the viewport changes
  aboutLines = safe('about lines', initAboutLines);
  progress(0.2);

  // the hidden states have to exist while the curtain still covers the page,
  // otherwise the first thing the page does is show its finished layout and
  // then animate into it
  safe('line reveals', lineReveals);
  safe('soft reveals', softReveals);

  // let the loader's counter paint before the canvas work starts
  await nextFrame();

  // the hero grain is part of the first frame, so it is painted before the
  // curtain lifts; every other block waits until it is near the viewport
  try {
    const grain = await grainReady;
    if (grain) await grain.initGrainText();
  } catch (error) {
    console.error('[portfolio] grain', error);
  }

  // the hero's canvases are the longest block of work in the boot
  progress(0.55);

  // The lab teaser sits two or three screens down, so its plates are fetched
  // and decoded here - after the hero is painted, under the curtain - and the
  // lift waits for them. Built on arrival instead, its frames were still
  // filling in as the visitor scrolled into them.
  const pictures = Promise.resolve(safe('lab hint', initLabHint));
  pictures.then(
    () => progress(0.9),
    () => progress(0.9),
  );

  // the hero plays as the curtain lifts, not after it has gone
  await initLoader(() => {
    heroIntro();
    // the grid starts drawing as the curtain uncovers the bottom of the page
    safe('guides', drawGuidesWithCurtain);
  }, pictures);

  safe('header', initHeader);
  safe('hero', initHero);

  ScrollTrigger.refresh();
  // last on every resize: every trigger measures the finished layout
  onLayout(() => ScrollTrigger.refresh());

  // pictures that land after boot can still change the page height; one
  // refresh once everything has loaded keeps every trigger honest
  if (document.readyState === 'complete') ScrollTrigger.refresh();
  else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  if (fontTimedOut && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => safe('late fonts', relayoutNow));
  }
}

// If a runtime error happens before the curtain is lifted, take the curtain
// down and show the content instead of leaving a dead loading screen.
window.addEventListener('error', () => {
  if (!document.querySelector('[data-loader]')) return;
  if (typeof window.__loaderDismiss === 'function') window.__loaderDismiss();
  revealFallback();
});

window.addEventListener('unhandledrejection', () => {
  if (!document.querySelector('[data-loader]')) return;
  if (typeof window.__loaderDismiss === 'function') window.__loaderDismiss();
  revealFallback();
});

boot().catch((error) => {
  console.error('[portfolio] boot', error);
  if (typeof window.__loaderDismiss === 'function') window.__loaderDismiss();
  revealFallback();
});

// Dev-only visual feedback overlay. The module (and agentation/React) is
// intentionally NOT in package.json or the repo: it only exists on the dev
// machine. `/* @vite-ignore */` keeps Vite from trying to resolve it at
// build time, so a missing file never breaks the deployed build.
if (import.meta.env.DEV) {
  import(/* @vite-ignore */ './dev/agentation.local.jsx').catch(() => {});
}

