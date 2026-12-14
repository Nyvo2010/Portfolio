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
import { introHeader } from './lib/reveal.js';
import { revealCurtainCount } from './lib/fonts.js';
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

// The curtain's number must be in Inter, never the fallback it would swap out of
revealCurtainCount();

const applyScale = initScale();

// The grain painter is the largest script on the page, so it is its own chunk.
// The lab paints its wordmark under the curtain; the plates and their folder
// probe are the slow part of this boot, and this fetch runs beside them.
let grainModule = null;
const grainReady = import('./lib/grain-text.js').catch((error) => {
  console.error('[lab] grain', error);
  return null;
});
grainReady.then((module) => {
  grainModule = module;
});

initLayout(() => {
  applyScale();
  if (grainModule) grainModule.renderGrainText();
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
  // simply placed underneath, with no arrival of its own.
  const reveal = async () => {
    // The plates are built and placed before the curtain lifts. Nothing is
    // played on them after that: the field is simply already there.
    await built;
    // The cover has a budget (see BUDGET in components/lab-loader.js), so this
    // can land after it has already lifted. The canvas wordmark and the plates
    // still want painting; the chrome intro does not, because running it late
    // flashes the header and redraws the grid in front of the visitor. The lift
    // only plays one for a curtain that is still up, which is that guard.
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, wait(1200)]);
    }
    try {
      const grain = await grainReady;
      if (grain) await grain.initGrainText('[data-grain]');
    } catch (error) {
      console.error('[lab] grain', error);
    }
  };

  // The chrome rides the lift itself, exactly as it does on the homepage and
  // on a project page: the header arrives as the curtain starts moving and the
  // grid draws while the canvas underneath is uncovered.
  const onLift = () => {
    safe('header', introHeader);
    safe('guides', drawGuidesWithCurtain);
  };

  safe('loader', () => {
    initLabLoader(reveal, built, onLift).catch((error) => {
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

