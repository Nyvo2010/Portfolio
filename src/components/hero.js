import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/env.js';

/** The hint is only useful at the top; fading it keeps it out of the header. */
export function initHero() {
  const hero = document.querySelector('.hero');
  const foot = document.querySelector('.hero__foot');
  if (!hero || !foot || prefersReducedMotion()) return;

  // One writer for the property, allocated once: gsap.set on every scrolled
  // frame built a tween per frame to move a single value.
  const fade = gsap.quickSetter(foot, 'opacity');
  let hidden = false;

  const sync = (self) => {
    const value = 1 - Math.min(1, self.progress * 1.5);
    fade(value);
    // autoAlpha's other half: hidden once it is fully transparent, so the hint
    // drops out of the tab order the way it did before. Only written when the
    // state actually changes.
    const next = value <= 0.001;
    if (next === hidden) return;
    hidden = next;
    foot.style.visibility = next ? 'hidden' : 'visible';
  };

  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: '+=260',
    onUpdate: sync,
    // a reload that lands already scrolled past the hero never fires onUpdate
    // for the initial state, leaving the hint lit over the next section
    onRefresh: sync,
  });
}
