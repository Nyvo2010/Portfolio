import { gsap } from 'gsap';
import { DUR, EASE } from '../lib/motion.js';
import { isFinePointer } from '../lib/env.js';

/**
 * A small label that trails the cursor and inverts whatever is behind it, for
 * the two places on the homepage where a click opens something: a project row
 * that has a page, and a plate in the lab cluster.
 *
 * One element for the whole page, shown and hidden by delegation, so neither
 * list has to know about it and the rows can be rebuilt freely.
 */
export function initCursorHint() {
  // a thumb has no cursor to follow, and the rows already answer a tap
  if (!isFinePointer()) return;

  const hint = document.createElement('span');
  hint.className = 'cursor-hint';
  hint.textContent = '(Click to see more)';
  hint.setAttribute('aria-hidden', 'true');
  document.body.append(hint);

  const OFFSET_X = 18;
  const OFFSET_Y = 16;

  let shown = false;
  let xTo = null;
  let yTo = null;

  gsap.set(hint, { opacity: 0 });

  // the label jumps to the pointer when it appears, then trails it smoothly
  const place = (event, snap) => {
    const x = event.clientX + OFFSET_X;
    const y = event.clientY + OFFSET_Y;

    if (snap || !xTo) {
      gsap.set(hint, { x, y });
      xTo = gsap.quickTo(hint, 'x', { duration: 0.2, ease: EASE.out });
      yTo = gsap.quickTo(hint, 'y', { duration: 0.2, ease: EASE.out });
      return;
    }

    xTo(x);
    yTo(y);
  };

  const hide = () => {
    if (!shown) return;
    shown = false;
    gsap.to(hint, { opacity: 0, duration: DUR.fast, ease: EASE.in, overwrite: 'auto' });
  };

  const show = (event) => {
    if (shown) return;
    shown = true;
    place(event, true);
    gsap.to(hint, { opacity: 1, duration: DUR.base, ease: EASE.out, overwrite: 'auto' });
  };

  const watch = (root, selector) => {
    if (!root) return;

    root.addEventListener(
      'pointermove',
      (event) => {
        const target = event.target instanceof Element ? event.target.closest(selector) : null;
        if (!target) {
          hide();
          return;
        }
        show(event);
        place(event, false);
      },
      { passive: true },
    );

    root.addEventListener('pointerleave', hide);
  };

  watch(document.querySelector('[data-rows="projects"]'), 'a.row');
  watch(document.querySelector('[data-lab-cluster]'), '.lab-card');

  // any of these means the pointer is no longer doing the thing it hints at
  document.addEventListener('pointerdown', hide, { passive: true });
  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('blur', hide);
}
