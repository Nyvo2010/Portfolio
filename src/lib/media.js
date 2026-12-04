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
// absolute sources whose bytes and decode are already on hand, so a picture
// built from them can paint on its very first frame
const decoded = new Set();

/** One key per file: the same source is never fetched or decoded twice. */
const keyOf = (src) => {
  const value = String(src || '');
  if (!value) return '';
  try {
    return new URL(value, document.baseURI).href;
  } catch {
    return value;
  }
};

function ready(img) {
  if (img.naturalWidth) return img;
  return new Promise((resolve, reject) => {
    img.addEventListener('load', () => resolve(img), { once: true });
    img.addEventListener('error', reject, { once: true });
  });
}

export function loadImage(src) {
  const key = keyOf(src);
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

  const entry = Promise.resolve(settled).then(
    () => {
      // decoded and in the browser's cache: the next element that uses this
      // source can be shown straight away (see fadeIn)
      if (img.naturalWidth) decoded.add(key);
      return img;
    },
    () => img,
  );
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

  // A shot this page already fetched and decoded (every hover plate is warmed
  // at boot, see loadImage) can paint at once: the wipe shows the picture from
  // its first frame instead of opening on the dark plate.
  if (el.tagName === 'IMG' && decoded.has(keyOf(el.currentSrc || el.src))) {
    show();
    return el;
  }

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
 * One promise for a picture already in the page: it settles when the file can
 * actually paint, and on error as well, so nothing ever waits on a broken one.
 * This is what lets a block ship whole - the loader waits on it - instead of
 * appearing in pieces as the visitor scrolls into it.
 */
export function pictureReady(el) {
  if (!el) return Promise.resolve();

  if (el.tagName === 'VIDEO') {
    if (el.readyState >= 2) return Promise.resolve();
    return new Promise((resolve) => {
      el.addEventListener('loadeddata', resolve, { once: true });
      el.addEventListener('error', resolve, { once: true });
    });
  }

  if (el.complete && el.naturalWidth) {
    return el.decode ? el.decode().catch(() => {}) : Promise.resolve();
  }

  return new Promise((resolve) => {
    const done = () => {
      if (el.decode) el.decode().then(resolve, resolve);
      else resolve();
    };
    el.addEventListener('load', done, { once: true });
    el.addEventListener('error', resolve, { once: true });
  });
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
