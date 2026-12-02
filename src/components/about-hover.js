import { gsap } from 'gsap';
import { DUR, EASE } from '../lib/motion.js';
import { isVideo, watchInViewVideos } from '../lib/media.js';

/**
 * Hovering certain words in the about copy reveals a related image floating in
 * the centre of the section, magnetically following the cursor like the project
 * rows' media. The rest of the copy dims so the word reads on its own.
 */
export function initAboutHover() {
  if (window.matchMedia('(hover: none)').matches) return;

  const section = document.querySelector('#about');
  const media = section && section.querySelector('.about__media');
  if (!section || !media) return;

  const words = [...section.querySelectorAll('.about__word')];
  if (!words.length) return;

  const lead = section.querySelector('.about__body .lead');

  gsap.set(media, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.94 });

  const magnetX = gsap.quickTo(media, 'x', { duration: DUR.slow, ease: EASE.out });
  const magnetY = gsap.quickTo(media, 'y', { duration: DUR.slow, ease: EASE.out });

  let current = null;

  const show = (word, src) => {
    media.innerHTML = isVideo(src)
      ? `<video src="${src}" data-autoplay loop muted playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="" loading="eager" decoding="async" />`;
    watchInViewVideos(media);
    current = word;
    words.forEach((item) => item.classList.toggle('is-active', item === word));
    if (lead) lead.classList.add('is-word-hover');
    gsap.to(media, { opacity: 1, scale: 1, duration: DUR.base, ease: EASE.out, overwrite: 'auto' });
  };

  const hide = () => {
    current = null;
    words.forEach((item) => item.classList.remove('is-active'));
    if (lead) lead.classList.remove('is-word-hover');
    gsap.to(media, { opacity: 0, scale: 0.94, duration: DUR.fast, ease: EASE.in, overwrite: 'auto' });
  };

  const magnet = (event) => {
    const rect = section.getBoundingClientRect();
    magnetX((event.clientX - (rect.left + rect.width / 2)) * 0.08);
    magnetY((event.clientY - (rect.top + rect.height / 2)) * 0.08);
  };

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

  window.addEventListener('blur', hide);
}