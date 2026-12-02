/**
 * Shared media helpers: telling video from image sources, keeping a video from
 * playing - and holding a decoder open - while it is off screen, and getting a
 * picture onto the page in one piece instead of arriving in the middle of an
 * animation.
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

/* ---------- pictures that arrive after their frame ---------- */

/**
 * One fetch and one decode per source.
 *
 * A hover plate used to be built from a fresh <img> every time the pointer
 * entered a row, and the wipe started before the file had arrived: the shot
 * was inconsistently there, sometimes on the first pass and sometimes a beat
 * later. Shared here so the same bytes are never fetched or decoded twice.
 */
const loaded = new Map();

function ready(img) {
  if (img.naturalWidth) return img;
  return new Promise((resolve, reject) => {
    img.addEventListener('load', () => resolve(img), { once: true });
    img.addEventListener('error', reject, { once: true });
  });
}

export function loadImage(src) {
  const key = String(src || '');
  if (!key) return Promise.resolve(null);

  const cached = loaded.get(key);
  if (cached) return cached;

  const img = new Image();
  img.decoding = 'async';
  img.src = key;

  // decode() moves the expensive step off the paint; a source that fails to
  // decode still resolves, so callers never hang on a broken file
  const settled = img.decode
    ? img.decode().catch(() => ready(img).catch(() => img))
    : ready(img).catch(() => img);

  const entry = Promise.resolve(settled).then(() => img, () => img);
  loaded.set(key, entry);
  return entry;
}

/**
 * Keeps a picture hidden until it can actually paint, then fades it in.
 *
 * A lazy gallery shot or a hover plate that appears when the request finishes
 * reads as a broken page, and the fade is what makes a slow source look
 * deliberate instead of late. Markup that is already decoded is marked before
 * the next paint, so nothing that was already on screen blinks.
 */
export function fadeIn(el) {
  if (!el || el.classList.contains('media-fade')) return el;
  el.classList.add('media-fade');

  const show = () => el.classList.add('is-loaded');

  if (el.tagName === 'VIDEO') {
    if (el.readyState >= 2) show();
    else {
      el.addEventListener('loadeddata', show, { once: true });
      el.addEventListener('error', show, { once: true });
    }
    return el;
  }

  if (el.tagName !== 'IMG') {
    show();
    return el;
  }

  if (el.complete && el.naturalWidth) {
    if (el.decode) el.decode().then(show, show);
    else show();
    return el;
  }

  el.addEventListener(
    'load',
    () => {
      if (el.decode) el.decode().then(show, show);
      else show();
    },
    { once: true },
  );
  // a missing file still gets its frame back, so the layout never keeps a hole
  el.addEventListener('error', show, { once: true });
  return el;
}

/**
 * Starts the request a screen or so before the picture is reached.
 *
 * Native lazy loading guesses how far ahead to look from the connection, and
 * guesses small on a slow one - which is exactly when a shot is still empty on
 * arrival. This looks the same distance ahead everywhere; a metered connection
 * is left alone.
 */
export function warmMedia(selector, rootMargin = '1200px 0px') {
  const imgs = [...document.querySelectorAll(selector)].filter(
    (img) => img.tagName === 'IMG' && !(img.complete && img.naturalWidth),
  );
  if (!imgs.length) return;

  const start = (img) => loadImage(img.currentSrc || img.src);

  if (typeof IntersectionObserver !== 'function') {
    imgs.forEach(start);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        start(entry.target);
      });
    },
    { rootMargin },
  );

  imgs.forEach((img) => io.observe(img));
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