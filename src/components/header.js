import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR, EASE } from '../lib/motion.js';
import { prefersReducedMotion } from '../lib/env.js';

/** Header travels with the page, then leaves when the footer arrives. */
export function initHeader() {
  const header = document.querySelector('[data-header]');
  const footer = document.querySelector('[data-footer]');
  if (!header || !footer || prefersReducedMotion()) return;

  const offset = () => header.offsetHeight + 8;

  // one duration and one curve in both directions, so the return is the exact
  // reverse of the departure
  const hide = () =>
    gsap.to(header, { yPercent: -115, duration: DUR.slow, ease: EASE.inOut, overwrite: true });
  const show = () =>
    gsap.to(header, { yPercent: 0, duration: DUR.slow, ease: EASE.inOut, overwrite: true });

  // Whether the header is away. The footer's position is the whole state,
  // and it is kept here so a refresh only writes when the answer changed.
  let hidden = false;

  ScrollTrigger.create({
    trigger: footer,
    start: () => `top ${offset()}px`,
    onEnter: () => {
      hidden = true;
      hide();
    },
    onLeaveBack: () => {
      hidden = false;
      show();
    },
    // A trigger created already past its start - a reload that restores a
    // scroll position in the footer, a bfcache restore, a resize that moves
    // the footer - never fires onEnter, so the header sat over the closing
    // block until the visitor scrolled out and back in. Every refresh now
    // puts it where the footer is, at once: a refresh is a layout, not a
    // scroll, and the state it corrects can be a whole screen out of date.
    onRefresh: (self) => {
      if (self.isActive === hidden) return;
      hidden = self.isActive;
      gsap.set(header, { yPercent: self.isActive ? -115 : 0 });
    },
  });
}
