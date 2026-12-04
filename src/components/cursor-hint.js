import { gsap } from 'gsap';
import { DUR, EASE } from '../lib/motion.js';
import { isFinePointer } from '../lib/env.js';
import { onLayout } from '../lib/layout.js';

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

  // a short, symmetric fade: the label appears and leaves without snapping on
  const FADE = { duration: DUR.base, ease: EASE.inOut };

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
      xTo = gsap.quickTo(hint, 'x', { duration: DUR.base, ease: EASE.out });
      yTo = gsap.quickTo(hint, 'y', { duration: DUR.base, ease: EASE.out });
      return;
    }

    xTo(x);
    yTo(y);
  };

  const hide = () => {
    if (!shown) return;
    shown = false;
    gsap.to(hint, { opacity: 0, ...FADE, overwrite: 'auto' });
  };

  const show = (event) => {
    if (shown) return;
    shown = true;
    place(event, true);
    gsap.to(hint, { opacity: 1, ...FADE, overwrite: 'auto' });
  };

  /**
   * A row or plate that is still arriving is not something to click yet: the
   * label used to appear over a list that had not risen into place, pointing
   * at an item the visitor could not see.
   *
   * Only the offset decides that. It used to read opacity too, but the list
   * dims its other rows on hover (rows.css), so the row under the cursor was
   * anywhere between 0.32 and 1 for the length of that CSS transition - and the
   * label is only checked on pointer movement, so a cursor that stopped on a
   * row never got a second look. The label appeared on some hovers and not on
   * others. The lift is the entrance that takes longer anyway, and it is the
   * part the label cares about.
   */
  //
  // Asked once per node per scroll, not once per pointermove: reading that
  // offset back is a style recalc, and the label would pay one for every step
  // the cursor took over a row. Only the scroll moves a reveal, and a scroll
  // clears this and hides the label with it.
  let epoch = 0;
  let checkedAt = 0;
  const verdict = new WeakMap();

  const settled = (target, reveal) => {
    for (let node = target; node instanceof Element; node = node.parentElement) {
      if (!node.matches(reveal)) continue;

      const hit = verdict.get(node);
      let ok;
      if (hit && hit.epoch === epoch) {
        ok = hit.ok;
        // A block that had not arrived yet is read again, ten times a second at
        // most: the reveal is scrubbed by the scroll and can finish under a
        // pointer that never moves, and a cached `false` used to keep the label
        // away for the rest of the epoch.
        if (!ok && performance.now() - checkedAt >= 100) {
          ok = Math.abs(Number(gsap.getProperty(node, 'y')) || 0) <= 0.5;
          verdict.set(node, { epoch, ok });
          checkedAt = performance.now();
        }
      } else {
        ok = Math.abs(Number(gsap.getProperty(node, 'y')) || 0) <= 0.5;
        verdict.set(node, { epoch, ok });
        checkedAt = performance.now();
      }
      if (!ok) return false;
    }
    return true;
  };

  const watch = (root, selector, reveal) => {
    if (!root) return;

    root.addEventListener(
      'pointermove',
      (event) => {
        const target = event.target instanceof Element ? event.target.closest(selector) : null;
        // The label belongs to the item that is actually marked: the inverting
        // bar (or, in the lab, the raised plate) has to be on it. A row the
        // pointer is merely passing over while the page moves beneath it is not
        // something to invite a click on.
        if (!target || !target.classList.contains('is-active') || !settled(target, reveal)) {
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

  // each watch names the node its reveal actually moves: the row itself, or
  // the cluster the plates arrive with
  watch(document.querySelector('[data-rows="projects"]'), 'a.row', '.row');
  watch(document.querySelector('[data-lab-cluster]'), '.lab-card', '[data-rise]');

  // any of these means the pointer is no longer doing the thing it hints at
  document.addEventListener('pointerdown', hide, { passive: true });
  window.addEventListener(
    'scroll',
    () => {
      // the page moved under the cursor: every verdict is out of date
      epoch += 1;
      hide();
    },
    { passive: true },
  );
  window.addEventListener('blur', hide);

  // a relayout re-splits the type and rebuilds the reveals: their offsets
  // are new, so the verdicts measured against the old ones have to go
  onLayout(() => {
    epoch += 1;
  });
}
