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

  let synced = false;

  ScrollTrigger.create({
    trigger: footer,
    start: () => `top ${offset()}px`,
    onEnter: hide,
    onLeaveBack: show,
    // A trigger created already past its start - a reload that restores a
    // scroll position in the footer, a bfcache restore - never fires onEnter,
    // so the header sat over the closing block until the visitor scrolled out
    // and back in. The first refresh sets the state it was created in.
    onRefresh: (self) => {
      if (synced) return;
      synced = true;
      if (self.isActive) gsap.set(header, { yPercent: -115 });
    },
  });
}
