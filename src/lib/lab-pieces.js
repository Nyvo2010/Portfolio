import manifest from 'virtual:lab-manifest';
import { isVideo } from './media.js';

/**
 * The lab is a folder, not a list. The build exposes every image and video in
 * public/assets/lab, and each piece's slug, alt text, ratio and cut-out state
 * are derived from the file itself. Adding or deleting a file is the whole
 * workflow: there is no entry to add, duplicate or leave empty.
 */

const EXTENSION = /\.[^.]+$/;

const humanize = (slug) =>
  slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const slugOf = (src) => src.split('/').pop().replace(EXTENSION, '');

/** Natural size, plus a cheap alpha probe so a cut-out gets no plate. */
function readMeta(src) {
  return new Promise((resolve) => {
    if (isVideo(src)) {
      const probe = document.createElement('video');
      probe.preload = 'metadata';
      probe.muted = true;
      probe.playsInline = true;

      probe.onloadedmetadata = () => {
        resolve({
          w: probe.videoWidth || 1200,
          h: probe.videoHeight || 1200,
          transparent: false,
          video: true,
        });
      };

      probe.onerror = () =>
        resolve({ w: 1200, h: 1200, transparent: false, video: true });
      probe.src = src;
      return;
    }

    const probe = new Image();
    probe.decoding = 'async';

    probe.onload = () => {
      let transparent = false;

      try {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(probe, 0, 0, 16, 16);
        const data = ctx.getImageData(0, 0, 16, 16).data;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] < 250) {
            transparent = true;
            break;
          }
        }
      } catch {
        /* an unreadable canvas still gets its normal plate */
      }

      resolve({
        w: probe.naturalWidth || 1200,
        h: probe.naturalHeight || 1200,
        transparent,
        video: false,
      });
    };

    probe.onerror = () => resolve({ w: 1200, h: 1200, transparent: false, video: false });
    probe.src = src;
  });
}

const pieces = new Map();
let all = null;

/** A manifest entry is an object, or a bare path from an older manifest. */
const srcOf = (entry) => (typeof entry === 'string' ? entry : entry.src);

/**
 * One piece, measured once.
 *
 * The build already reads a WebP's size and alpha flag from its header (see
 * labManifest in vite.config.js), so nearly every piece is known here without
 * touching a pixel. Only what the header cannot answer is probed in the page:
 * a video, a lossless WebP, or a file the build could not read.
 */
function pieceFor(entry) {
  const src = srcOf(entry);
  if (pieces.has(src)) return pieces.get(src);

  const slug = slugOf(src);
  const base = { slug, src, alt: humanize(slug) };
  const known = entry && entry.w && entry.h ? entry : null;

  const piece = known
    ? Promise.resolve({
        ...base,
        w: known.w,
        h: known.h,
        transparent: Boolean(known.transparent),
        video: false,
      })
    : readMeta(src).then((meta) => ({ ...base, ...meta }));

  pieces.set(src, piece);
  return piece;
}

/** Every image in the lab folder, in filename order. */
export function getLabPieces() {
  if (!all) all = Promise.all(manifest.map(pieceFor));
  return all;
}

/** Only the named pieces, in the order given (the homepage teaser). */
export function getLabPiecesBySlug(slugs) {
  const bySlug = new Map(manifest.map((entry) => [slugOf(srcOf(entry)), entry]));
  const entries = slugs.map((slug) => bySlug.get(slug)).filter(Boolean);
  return Promise.all(entries.map(pieceFor));
}
