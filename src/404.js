import { initScale } from './lib/scale.js';
import { initLayout } from './lib/layout.js';
import { initLinks } from './components/links.js';
import { initClock } from './components/clock.js';
import { initPageTransition } from './components/page-transition.js';

// The grain painter is the largest script on the site, so it is its own chunk
// here too. See the same note in src/main.js.
let grainModule = null;
const grainReady = import('./lib/grain-text.js').catch((error) => {
  console.error('[portfolio] grain', error);
  return null;
});
grainReady.then((module) => {
  grainModule = module;
});

const applyScale = initScale();
initLayout(() => {
  applyScale();
  if (grainModule) grainModule.renderGrainText();
});
initLinks();
initClock();
initPageTransition();

// The heading gets the same grain treatment as the homepage display type.
const paint = () =>
  grainReady
    .then((grain) => (grain ? grain.initGrainText() : undefined))
    .catch((error) => {
      console.error('[portfolio] grain', error);
    });

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(paint).catch(paint);
} else {
  paint();
}
