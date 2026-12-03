import { gsap } from 'gsap';
import { DUR, EASE, STAGGER } from '../lib/motion.js';
import { onMediaChange, prefersReducedMotion } from '../lib/env.js';

/** Full screen menu for touch and small screens. */
export function initMenu() {
  const root = document.querySelector('[data-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  if (!root || !toggle) return;

  const items = [...root.querySelectorAll('.menu__nav a')];
  const foot = root.querySelector('.menu__foot');
  let open = false;

  // Asked each time the menu opens rather than once at boot: a visitor who
  // turned reduced motion on without a reload was still given the full slide.
  const reduced = () => prefersReducedMotion();

  // Locking both boxes keeps iOS from scrolling the page behind the overlay.
  const lockPage = (locked) => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
    document.body.style.touchAction = locked ? 'none' : '';
  };

  // The overlay covers the page, but the page stays in the tab order underneath
  // it: tabbing out of the menu walked straight into links the visitor cannot
  // see. `inert` takes the covered page out of focus and pointer reach for the
  // duration; browsers without it ignore the property and behave as before.
  const page = [
    document.querySelector('main'),
    document.querySelector('.header'),
    document.querySelector('.footer'),
  ].filter(Boolean);

  const setPageInert = (inert) => {
    page.forEach((node) => {
      node.inert = inert;
    });
  };

  const timeline = gsap.timeline({
    paused: true,
    onReverseComplete: () => {
      // grabbed again mid-close: the menu is still on its way back in
      if (open) return;
      root.setAttribute('aria-hidden', 'true');
      lockPage(false);
    },
  });

  // fromTo throughout, so a half-played close can run forwards again without a
  // jump and both ends of the timeline are the same in either direction.
  timeline
    .to(root, { autoAlpha: 1, duration: DUR.base, ease: EASE.out })
    .fromTo(
      items,
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: DUR.slow, stagger: STAGGER.menu, ease: EASE.out },
      DUR.fast,
    )
    .fromTo(
      foot,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: DUR.base, ease: EASE.out },
      DUR.fast + STAGGER.menu * items.length,
    );

  const setState = (next) => {
    if (next === open) return;
    open = next;

    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    root.setAttribute('aria-hidden', String(!open));

    if (open) {
      lockPage(true);
      setPageInert(true);
      if (reduced()) timeline.progress(1).pause();
      else timeline.play();
      return;
    }

    setPageInert(false);

    if (reduced()) {
      timeline.progress(0).pause();
      root.setAttribute('aria-hidden', 'true');
      lockPage(false);
      toggle.focus({ preventScroll: true });
      return;
    }

    // the exit is the same gesture run backwards, never a faster second one
    timeline.reverse();
    // focus lives in the overlay while it is open, so it has to come back to
    // the control that owns it instead of being dropped on a hidden link
    toggle.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', () => setState(!open));

  root.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) setState(false);
  });

  onMediaChange('(min-width: 861px)', (event) => {
    if (!event.matches || !open) return;
    timeline.progress(0).pause();
    open = false;
    root.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menu');
    lockPage(false);
    setPageInert(false);
  });
}
