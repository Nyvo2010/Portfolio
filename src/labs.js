import '@fontsource-variable/inter';

import './styles/index.css';

import { initLinks } from './components/links.js';
import { initClock } from './components/clock.js';
import { initMenu } from './components/menu.js';
import { initLabCanvas } from './components/lab-canvas.js';
import { initLabLoader } from './components/lab-loader.js';
import { initPageTransition } from './components/page-transition.js';
import { drawGuidesWithCurtain } from './lib/guides.js';
import { getLabPieces } from './lib/lab-pieces.js';
import { initScale } from './lib/scale.js';
import { initLayout } from './lib/layout.js';
import { initGrainText, renderGrainText } from './lib/grain-text.js';
import { introHeader } from './lib/reveal.js';
import { COVER } from './lib/motion.js';
import { wait } from './lib/env.js';

function safe(label, fn) {
  try {
    return fn();
  } catch (error) {
    console.error(`[lab] ${label}`, error);
    return undefined;
  }
}

// Tells the inline failsafe in labs/index.html that this module owns the
// curtain: a slow folder probe must not look like a dead module.
document.documentElement.setAttribute('data-lab-booting', '1');

const applyScale = initScale();
initLayout(() => {
  applyScale();
  renderGrainText();
});

safe('links', initLinks);
safe('page transition', initPageTransition);
safe('clock', initClock);
safe('menu', initMenu);

async function boot() {
  // Every file in public/assets/lab is a piece, so the folder can be edited
  // freely. Dimensions and cut-out state arrive from the images themselves.
  // This is the slowest part of the boot, so it runs alongside the loader's
  // count and the curtain waits for it before lifting: number first, then
  // canvas, never an empty field behind a cleared curtain.
  const built = getLabPieces()
    .then((pieces) =>
      pieces.length ? safe('canvas', () => initLabCanvas(pieces)) : undefined,
    )
    .catch((error) => {
      console.error('[lab] pieces', error);
      return undefined;
    });

  // Runs with the curtain still up and the count already settled. The wordmark
  // is measured against the real face and painted before anyone sees it, so
  // plain text never switches to grain in front of the visitor. The field is
  // simply placed underneath, with no arrival of its own, and the header rides
  // the same intro as the homepage.
  const reveal = async () => {
    // The plates are built and placed before the curtain lifts. Nothing is
    // played on them after that: the field is simply already there.
    await built;
    // The cover has a budget (see BUDGET in components/lab-loader.js), so this
    // can land after it has already lifted. The canvas wordmark and the plates
    // still want painting; the chrome intro does not, because running it late
    // flashes the header and redraws the grid in front of the visitor.
    const covered = Boolean(document.querySelector('[data-lab-loader]'));
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, wait(1200)]);
    }
    try {
      await initGrainText('[data-grain]');
    } catch (error) {
      console.error('[lab] grain', error);
    }
    if (!covered) return;
    safe('header', introHeader);
    // this runs with the curtain still up and the lift next, so the grid is
    // already drawing as the canvas is uncovered; the lab's cover is heavier
    // than a page turn, so the draw is timed to its own length
    safe('guides', () => drawGuidesWithCurtain(COVER.gather + COVER.lift));
  };

  safe('loader', () => {
    initLabLoader(reveal, built).catch((error) => {
      console.error('[lab] loader', error);
      const el = document.querySelector('[data-lab-loader]');
      if (el) el.remove();
      reveal();
    });
  });
}

boot();

// Dev-only visual feedback overlay (local-only, never deployed).
if (import.meta.env.DEV) {
  import(/* @vite-ignore */ './dev/agentation.local.jsx').catch(() => {});
}

