/**
 * Shared media helpers for detecting video vs image sources and rendering them.
 * Used by lab canvas, lab hint, project gallery, rows hover, and project hero.
 */

const VIDEO = /\.(webm|mp4|mov)(\?|#|$)/i;
const IMAGE = /\.(avif|gif|jpe?g|png|webp)(\?|#|$)/i;

export function isVideo(src = '') {
  return VIDEO.test(String(src));
}

export function isImage(src = '') {
  return IMAGE.test(String(src));
}

export function isMedia(src = '') {
  return isVideo(src) || isImage(src);
}

/**
 * Create a media element (img or video) from a source URL.
 * Returns an HTML element with common attributes set.
 * The caller must append it to the DOM.
 */
export function createMediaElement(src, options = {}) {
  const {
    alt = '',
    width,
    height,
    loading = 'lazy',
    decoding = 'async',
    autoplay = false,
    loop = false,
    muted = true,
    playsinline = true,
    preload = 'metadata',
    fetchpriority,
    draggable = false,
  } = options;

  if (isVideo(src)) {
    const video = document.createElement('video');
    video.src = src;
    video.muted = muted;
    video.loop = loop;
    if (playsinline) video.setAttribute('playsinline', '');
    video.preload = preload;
    video.draggable = draggable;
    if (width) video.width = width;
    if (height) video.height = height;

    if (autoplay) {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          /* autoplay blocked; user gesture required */
        });
      }
    }

    if (video.readyState >= 2) {
      // loadedmetadata or loadeddata already fired
      video.dispatchEvent(new Event('loadeddata'));
    } else {
      video.addEventListener('loadeddata', () => {
        video.dispatchEvent(new Event('loadeddata'));
      }, { once: true });
    }

    return video;
  }

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = loading;
  img.decoding = decoding;
  img.draggable = draggable;
  if (width) img.width = width;
  if (height) img.height = height;
  if (fetchpriority) img.fetchPriority = fetchpriority;
  return img;
}

/**
 * Render a media element to an HTML string (for SSR / template generation).
 */
export function renderMediaHTML(src, options = {}) {
  const {
    alt = '',
    width,
    height,
    loading = 'lazy',
    decoding = 'async',
    autoplay = true,
    loop = true,
    muted = true,
    playsinline = true,
    preload = 'metadata',
    fetchpriority,
  } = options;

  if (isVideo(src)) {
    const attrs = [
      `src="${escapeHtml(src)}"`,
      width ? `width="${width}"` : '',
      height ? `height="${height}"` : '',
      autoplay ? 'autoplay' : '',
      loop ? 'loop' : '',
      muted ? 'muted' : '',
      playsinline ? 'playsinline' : '',
      `preload="${preload}"`,
    ].filter(Boolean).join(' ');

    return `<video ${attrs}></video>`;
  }

  const attrs = [
    `src="${escapeHtml(src)}"`,
    `alt="${escapeHtml(alt)}"`,
    width ? `width="${width}"` : '',
    height ? `height="${height}"` : '',
    `loading="${loading}"`,
    `decoding="${decoding}"`,
    fetchpriority ? `fetchpriority="${fetchpriority}"` : '',
  ].filter(Boolean).join(' ');

  return `<img ${attrs} />`;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}