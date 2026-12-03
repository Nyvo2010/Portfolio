import { gsap } from 'gsap';
import { DUR, EASE, STAGGER, DIST } from '../lib/motion.js';
import { linkReveal, reduced, SHARE } from '../lib/reveal.js';

const WORD = 'about__w';

/**
 * The about copy carries hover targets (`.about__word` phrase spans), so it
 * cannot be rebuilt the way the display type is: splitting has to keep the
 * existing elements and only wrap their words. Every word becomes an
 * inline-block of the same size, which leaves the line breaks where the
 * browser put them, and the words of one rendered line rise together.
 */
function splitWords(lead) {
  const words = [];
  const texts = [];
  const walker = document.createTreeWalker(lead, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) texts.push(walker.currentNode);

  texts.forEach((node) => {
    const parts = node.nodeValue.split(/(\s+)/);
    if (!parts.some((part) => part.trim())) return;

    const fragment = document.createDocumentFragment();
    parts.forEach((part) => {
      if (!part) return;
      if (!part.trim()) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const span = document.createElement('span');
      span.className = WORD;
      span.textContent = part;
      fragment.append(span);
      words.push(span);
    });

    node.replaceWith(fragment);
  });

  return words;
}

function unsplitWords(lead) {
  lead.querySelectorAll(`.${WORD}`).forEach((span) => {
    span.replaceWith(document.createTextNode(span.textContent));
  });
  lead.normalize();
}

export function initAboutLines() {
  const lead = document.querySelector('#about .about__body .lead');
  if (!lead) return () => {};

  let trigger = null;
  let timeline = null;

  const build = () => {
    if (trigger) {
      trigger.kill();
      trigger = null;
    }
    // the timeline belongs to the words of the previous split: it outlived its
    // trigger and kept writing to nodes this pass replaces
    if (timeline) {
      timeline.kill();
      timeline = null;
    }

    unsplitWords(lead);

    // a phone already reads the copy as a simple fade, and reduced motion asks
    // for no movement at all: both keep the plain paragraph
    if (reduced() || window.matchMedia('(max-width: 860px)').matches) return;

    const words = splitWords(lead);
    if (!words.length) return;

    const lines = [];
    let top = null;
    words.forEach((word) => {
      const y = Math.round(word.getBoundingClientRect().top);
      if (top === null || Math.abs(y - top) > 2) {
        lines.push([]);
        top = y;
      }
      lines[lines.length - 1].push(word);
    });

    gsap.set(words, { yPercent: DIST.line, opacity: 0 });

    timeline = gsap.timeline({ paused: true });
    lines.forEach((line, index) => {
      timeline.to(
        line,
        { yPercent: 0, opacity: 1, duration: DUR.large, ease: EASE.out },
        index * STAGGER.line,
      );
    });

    // The scroll position decides here too, exactly as it does for the
    // display type, so a relayout, a reload that restored a position and a
    // fast wheel all show the copy in the same place. The share is the one
    // the headings beside it travel with, so the two cannot disagree about
    // whether they are in view.
    trigger = linkReveal(lead, timeline, SHARE.copy);
  };

  build();

  // The homepage layout pass calls this again on every resize and on a late
  // font, after the type has been laid out: the line groups are measured then.
  return build;
}
