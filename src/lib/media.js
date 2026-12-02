/**
 * Shared media helpers: telling video from image sources, and keeping a video
 * from playing - and holding a decoder open - while it is off screen.
 */

const VIDEO = /\.(webm|mp4|mov)(\?|#|$)/i;

export function isVideo(src = '') {
  return VIDEO.test(String(src));
}

/* ---------- play only what is on screen ---------- */

const SELECTOR = 'video[data-autoplay], video[autoplay]';
const watched = new WeakSet();
// video -> is it on screen. A Map rather than a WeakMap so the visibility
// handler below can walk it.
const tracked = new Map();
let observer = null;
let hiddenBound = false;

function play(video) {
  const attempt = video.play();
  if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
}

function bindVisibility() {
  if (hiddenBound) return;
  hiddenBound = true;

  // A background tab shows no frames; leaving the loops decoding for nobody is
  // pure battery. They resume where they left off when the tab comes back.
  document.addEventListener('visibilitychange', () => {
    for (const [video, visible] of tracked) {
      if (!video.isConnected) {
        tracked.delete(video);
        continue;
      }
      if (document.hidden) video.pause();
      else if (visible) play(video);
    }
  });
}

function watch(video) {
  if (!video || watched.has(video)) return;
  watched.add(video);
  bindVisibility();

  // Playback is taken over here, so a video below the fold never starts
  // decoding at load: it plays while it is on screen and pauses when it leaves.
  // A page of looping clips used to hold one decoder per clip from first paint.
  if (video.hasAttribute('autoplay')) {
    video.autoplay = false;
    video.removeAttribute('autoplay');
  }

  if (typeof IntersectionObserver !== 'function') {
    play(video);
    return;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          tracked.set(entry.target, entry.isIntersecting);
          if (document.hidden) return;
          if (entry.isIntersecting) play(entry.target);
          else entry.target.pause();
        });
      },
      // a little lead, so a clip is already running when it scrolls in
      { rootMargin: '200px 0px' },
    );
  }

  tracked.set(video, false);
  observer.observe(video);
}

/** Starts and stops every autoplaying video under `root` as it enters view. */
export function watchInViewVideos(root = document) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  root.querySelectorAll(SELECTOR).forEach(watch);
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