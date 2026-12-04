import { gsap } from 'gsap';
import { DUR, EASE } from '../lib/motion.js';
import { fadeIn, isVideo, loadImage, watchInViewVideos } from '../lib/media.js';
import { env } from '../lib/env.js';

/**
 * Hovering certain words in the about copy reveals a related image floating in
 * the centre of the section, magnetically following the cursor like the project
 * rows' media. The rest of the copy dims so the word reads on its own.
 *
 * A thumb has no hover, so on touch the same words answer a tap: one tap shows
 * the image, the same word again (or a tap anywhere else) puts it away.
 */
export function initAboutHover() {
  const section = document.querySelector('#about');
  const media = section && section.querySelector('.about__media');
  if (!section || !media) return;

  const words = [...section.querySelectorAll('.about__word')];
  if (!words.length) return;

  const lead = section.querySelector('.about__body .lead');
  const cue = section.querySelector('.about__click');
  const coarse = window.matchMedia('(hover: none)').matches;
  const reduced = env().reduced;

  // the cue names the gesture the copy actually answers to
  if (coarse && cue) cue.textContent = '(Tap)';

  // three small pictures, shared with the reveal below, requested at boot: the
  // idle queue fired after the curtain was already up, so the first hover on a
  // word opened an empty frame and filled it a beat later
  const sources = words.map((word) => word.dataset.image).filter(Boolean);
  const shots = env().slowNetwork
    ? Promise.resolve()
    : Promise.all(sources.map((src) => loadImage(src)));

  gsap.set(media, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.94 });

  const magnetX = gsap.quickTo(media, 'x', { duration: DUR.slow, ease: EASE.out });
  const magnetY = gsap.quickTo(media, 'y', { duration: DUR.slow, ease: EASE.out });

  let current = null;
  // the section's box for the magnet, dropped whenever the page moves under it
  let box = null;

  const show = (word, src) => {
    if (current === word) return;
    // the page may have scrolled since the last word: measure on arrival
    box = null;
    media.innerHTML = isVideo(src)
      ? `<video src="${src}" data-autoplay loop muted playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="" loading="eager" decoding="async" />`;
    watchInViewVideos(media);
    // the frame is already fading in from the magnet tween; the picture inside
    // it waits for its own bytes instead of riding in blank
    media.querySelectorAll('img, video').forEach(fadeIn);
    current = word;
    words.forEach((item) => item.classList.toggle('is-active', item === word));
    if (lead) lead.classList.add('is-word-hover');
    gsap.to(media, { opacity: 1, scale: 1, duration: DUR.base, ease: EASE.out, overwrite: 'auto' });
  };

  const hide = () => {
    if (!current) return;
    current = null;
    box = null;
    words.forEach((item) => item.classList.remove('is-active'));
    if (lead) lead.classList.remove('is-word-hover');
    gsap.to(media, { opacity: 0, scale: 0.94, duration: DUR.fast, ease: EASE.in, overwrite: 'auto' });
  };

  const magnet = (event) => {
    // the image following the cursor is movement, not a state change
    if (reduced) return;
    // The section's box is read on arrival, not on every step of the cursor:
    // the frame is already fading in by the time this runs, and a rect read
    // here laid the whole section out again for each pointermove.
    if (!box) box = section.getBoundingClientRect();
    magnetX((event.clientX - (box.left + box.width / 2)) * 0.08);
    magnetY((event.clientY - (box.top + box.height / 2)) * 0.08);
  };

  if (coarse) {
    words.forEach((word) => {
      word.addEventListener('click', () => {
        if (current === word) hide();
        else show(word, word.dataset.image);
      });
    });

    // a tap on anything that is not a word (or on the copy between words)
    // dismisses the image instead of leaving it behind
    document.addEventListener(
      'pointerdown',
      (event) => {
        if (!current) return;
        const target = event.target instanceof Element ? event.target.closest('.about__word') : null;
        if (!target) hide();
      },
      { passive: true },
    );

    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('blur', hide);
    return shots;
  }

  words.forEach((word) => {
    word.addEventListener('pointerenter', () => {
      show(word, word.dataset.image);
    });
    word.addEventListener('pointermove', (event) => {
      if (current === word) magnet(event);
    });
    // the image belongs to the word, not the paragraph: leaving it hides the
    // image even while the rest of the copy is still under the cursor
    word.addEventListener('pointerleave', (event) => {
      const next = event.relatedTarget;
      if (next instanceof Element && next.closest('.about__word')) return;
      hide();
    });
  });

  // The page moved under the cursor, so the word that was hovered is no longer
  // the one there - and the frame's magnet was measured against the old
  // layout. Put both away and let the next hover ask again.
  window.addEventListener(
    'scroll',
    () => {
      box = null;
      hide();
    },
    { passive: true },
  );

  window.addEventListener('blur', hide);
  return shots;
}
