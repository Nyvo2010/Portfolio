import { gsap } from 'gsap';
import {
  siFigma,
  siGithub,
  siJavascript,
  siOpencode,
  siPython,
  siReact,
  siTypescript,
} from 'simple-icons';
import { vsCodePath } from '../lib/icons.js';
import { DUR, EASE } from '../lib/motion.js';
import { env } from '../lib/env.js';
import { onLayout } from '../lib/layout.js';
import { projects, stack } from '../data.js';
import { projectHref } from 'virtual:project-pages';
import { fadeIn, isVideo, loadImage, watchInViewVideos } from '../lib/media.js';

const ICONS = {
  vscode: { path: vsCodePath },
  figma: siFigma,
  github: siGithub,
  javascript: siJavascript,
  opencode: siOpencode,
  python: siPython,
  react: siReact,
  typescript: siTypescript,
};

const CODE_GLYPH =
  'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6zM14.6 16.6 19.2 12l-4.6-4.6L16 6l6 6-6 6z';

function iconMark(key) {
  const icon = ICONS[key];
  const path = icon ? icon.path : CODE_GLYPH;
  return `<span class="plate__mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span>`;
}

function mediaFor(item, kind) {
  if (kind === 'stack') {
    return `<div class="plate plate--logo">${iconMark(item.icon)}</div>`;
  }

  const src = item.image;
  if (isVideo(src)) {
    return `<div class="plate plate--photo">
      <video
        src="${src}"
        data-autoplay
        loop
        muted
        playsinline
        preload="metadata"
        draggable="false"
      ></video>
    </div>`;
  }

  return `<div class="plate plate--photo">
    <img src="${src}" alt="${item.name} mockup" loading="eager" decoding="async" />
  </div>`;
}

function build(root, items, kind) {
  root.innerHTML = items
    .map((item, index) => {
      // a project with a content/projects/*.json page links to it
      const href = kind === 'projects' ? projectHref(item.name) : null;
      const tag = href ? 'a' : 'div';
      const link = href ? ` href="${href}"` : '';
      return `<${tag} class="row" data-index="${index}"${link} aria-label="${item.name}">
        <span class="row__name">${item.name}</span>
        <span class="row__desc">${item.desc}</span>
        ${kind === 'projects' ? `<span class="row__date">${item.date}</span>` : ''}
        ${href ? '<span class="row__cue" aria-hidden="true">(Tap again)</span>' : ''}
      </${tag}>`;
    })
    .join('');

  const hint = document.createElement('span');
  hint.className = 'rows__hint';
  hint.textContent = '(Hover)';
  hint.setAttribute('aria-hidden', 'true');

  const box = document.createElement('div');
  box.className = 'rows__box';

  const media = document.createElement('div');
  media.className = 'rows__media';

  root.append(hint, box, media);
  return { box, media };
}

function interact(root, items, kind, box, media) {
  const rows = [...root.querySelectorAll('.row')];
  const coarse = window.matchMedia('(hover: none)').matches;
  // everything has a plate but only projects with a mockup have a photo in it
  const hasMedia = (index) => kind === 'stack' || Boolean(items[index]?.image);
  let current = -1;
  let open = false;
  // whether the inverting box is showing for `current`
  let lit = false;

  /**
   * The bar, and the dim it causes, belong to a row that has landed and is
   * actually under the pointer. `is-lit` on the list is what rows.css keys the
   * dim off, so hovering the list while no row is marked leaves every row at
   * full strength.
   */
  const setLit = (on) => {
    lit = on;
    root.classList.toggle('is-lit', on);
  };

  gsap.set(media, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.94 });
  // the bar is one pixel tall and scales to the row: scaling is a compositor
  // job, while animating height relaid out the list on every frame of a hover
  gsap.set(box, { y: 0, height: 1, transformOrigin: '0 0' });

  const magnetX = gsap.quickTo(media, 'x', { duration: DUR.slow, ease: EASE.out });
  const magnetY = gsap.quickTo(media, 'y', { duration: DUR.slow, ease: EASE.out });
  // quickTo retargets the same tween, so the highlight glides through a fast
  // pass down the list instead of restarting its ease on every row
  const boxY = gsap.quickTo(box, 'y', { duration: DUR.base, ease: EASE.out });
  const boxScale = gsap.quickTo(box, 'scaleY', { duration: DUR.base, ease: EASE.out });

  // the bar stands a little taller than the row it marks and stays centred on
  // the line, so it reads as a highlight around the text, not a text box
  const BOX_GROW = 1.18;

  // Row boxes are measured once per hover, not once per pointer event. The
  // highlight writes classes and styles, so reading every row's rect again on
  // the next move forced a fresh layout for each step of the cursor. The cache
  // is dropped as soon as the page moves under the list.
  let geometry = null;

  const measure = () => {
    const listRect = root.getBoundingClientRect();
    geometry = {
      // the list's own box, cached with the rows: reading it again on every
      // pointermove forced a layout for each step the cursor took
      left: listRect.left,
      width: listRect.width,
      height: listRect.height,
      centre: listRect.top + listRect.height / 2,
      top: listRect.top,
      // Layout positions, not rects: a row measured while it is still lifting
      // from its reveal carries that translate in getBoundingClientRect, and
      // the cache is kept until the page moves - so one hover that landed
      // mid-cascade left the highlight offset from the list for good.
      boxes: rows.map((row) => ({
        top: listRect.top + row.offsetTop,
        height: row.offsetHeight,
      })),
    };
    return geometry;
  };

  const boxes = () => geometry || measure();

  const boxRect = (index) => {
    const { top, boxes: rowBoxes } = boxes();
    const rowRect = rowBoxes[index];
    if (!rowRect) return null;
    const height = rowRect.height * BOX_GROW;
    return { y: rowRect.top - top - (height - rowRect.height) / 2, height };
  };

  // the gaps between rows still belong to the list: inside the list the bar
  // snaps to whichever row is closest, so crossing the space between two items
  // slides the highlight along instead of blinking it out
  const nearest = (clientY) => {
    let best = -1;
    let bestDistance = Infinity;
    boxes().boxes.forEach((rect, index) => {
      const distance = Math.abs(clientY - (rect.top + rect.height / 2));
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  };

  const hide = () => {
    setLit(false);
    if (!open) return;
    open = false;
    current = -1;
    // back to the list-wide duration: the undim is the whole list settling
    root.classList.remove('is-switching');
    rows.forEach((row) => row.classList.remove('is-active'));
    // the highlight lingers on its way out: a fast fade read as a flicker
    gsap.to(box, { opacity: 0, duration: DUR.slow, ease: EASE.in, overwrite: 'auto' });
    gsap.to(media, { opacity: 0, duration: DUR.fast, ease: EASE.in, overwrite: 'auto' });
  };

  // stack marks swap in one step, the way this list behaved originally: the old
  // vector is replaced outright, so two logos are never on screen at once, then
  // the new one fades in from a touch larger
  const swapLogo = (index) => {
    media.innerHTML = mediaFor(items[index], 'stack');
    const plate = media.firstElementChild;
    if (!plate) return;
    gsap.fromTo(
      plate,
      { scale: 1.04, opacity: 0 },
      { scale: 1, opacity: 1, duration: DUR.base, ease: EASE.out },
    );
  };

  // the incoming shot wipes up over the one on screen, which holds still as the
  // backdrop until the reveal finishes: a new row reads as a sheet arriving,
  // not a dissolve. At most two plates exist, so fast passes cannot pile up.
  const swapMedia = (index) => {
    const showing = media.lastElementChild;
    [...media.children].forEach((plate) => {
      if (plate !== showing) plate.remove();
    });

    if (!hasMedia(index)) {
      if (!showing) return;
      gsap.to(showing, {
        opacity: 0,
        duration: DUR.fast,
        ease: EASE.in,
        onComplete: () => showing.remove(),
      });
      return;
    }

    if (kind === 'stack') {
      swapLogo(index);
      return;
    }

    const holder = document.createElement('div');
    holder.innerHTML = mediaFor(items[index], kind);
    const plate = holder.firstElementChild;
    if (!plate) return;

    if (showing) {
      // a wipe that was still running is snapped to fully showing, so it can
      // cover the previous frame while the new one travels over it
      gsap.killTweensOf(showing);
      gsap.set(showing, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    }

    const inner = plate.querySelector('img, video') || plate;

    // the wipe reveals the shot, so the shot has to be able to paint as the
    // edge crosses it: until it decodes, the plate is the dark frame and the
    // picture fades in over it. A preloaded source is marked before the next
    // paint and keeps the wipe exactly as it was.
    fadeIn(inner);

    media.append(plate);
    watchInViewVideos(media);
    gsap.fromTo(
      plate,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: DUR.large,
        ease: EASE.out,
        onComplete: () => {
          if (showing) showing.remove();
        },
      },
    );
    // the shot settles inside the wipe, so the reveal has depth rather than
    // just a moving edge
    gsap.fromTo(inner, { scale: 1.1 }, { scale: 1, duration: DUR.large, ease: EASE.out });
  };

  // Read from the boxes measured for this hover, never from a fresh rect: the
  // highlight writes classes and styles just before this runs, so a rect read
  // here laid the list out again on every pointermove.
  const magnet = (event) => {
    const list = boxes();
    magnetX((event.clientX - (list.left + list.width / 2)) * 0.07);
    magnetY((event.clientY - list.centre) * 0.07);
  };

  // A row that is still rising from the list's reveal is not on screen yet.
  // Lighting it then put the inverting box on empty space, ahead of the row it
  // was supposed to mark. GSAP owns the lift, so ask it for the live offset.
  //
  // Once per row, not once per pointermove: reading that offset back is a style
  // recalc, and a hover would pay one for every step the cursor took. Only the
  // scroll moves a row's lift, and a scroll drops this cache.
  let epoch = 0;
  let checkedAt = 0;
  const lift = new WeakMap();

  const settled = (row) => {
    const hit = lift.get(row);
    if (hit && hit.epoch === epoch) {
      if (hit.ok) return true;
      // The cascade is scrubbed by the scroll and can land under a pointer that
      // never moves, so a row that has not arrived yet is read again - ten
      // times a second at most, never once per pointermove.
      if (performance.now() - checkedAt < 100) return false;
    }
    const ok = Math.abs(Number(gsap.getProperty(row, 'y')) || 0) < 0.5;
    lift.set(row, { epoch, ok });
    checkedAt = performance.now();
    return ok;
  };

  const select = (index, event) => {
    const row = rows[index];
    if (!row) {
      hide();
      return;
    }

    // A row still rising from the list's reveal is not on screen yet, so the
    // inverting box waits for it. The shot does not: a visitor who scrolls down
    // and hovers at once is asking for the picture, and holding it back until
    // the cascade ends read as a list with no media at all.
    const ready = settled(row);
    const changed = index !== current;

    if (changed) {
      // the list was already lit, so this is one row handing the highlight to
      // another: both run on the quick duration instead of the slow list settle
      if (open) root.classList.add('is-switching');

      current = index;
      setLit(ready);
      rows.forEach((item, i) => item.classList.toggle('is-active', ready && i === index));
      const rect = ready ? boxRect(index) : null;

      if (rect) {
        boxY(rect.y);
        boxScale(rect.height);
      }
      swapMedia(index);
    }

    // one fade per entry, not one per pointermove: re-tweening the same values
    // while the cursor travels inside a row only fights the running tween
    if (changed || !open) {
      open = true;
      gsap.to(box, {
        opacity: ready ? 1 : 0,
        duration: DUR.base,
        ease: EASE.out,
        overwrite: 'auto',
      });
      gsap.to(media, {
        opacity: hasMedia(index) ? 1 : 0,
        scale: 1,
        duration: DUR.base,
        ease: EASE.out,
        overwrite: 'auto',
      });
    } else if (ready && !lit) {
      // the row has landed under a pointer that has not moved since
      setLit(true);
      rows.forEach((item, i) => item.classList.toggle('is-active', i === index));
      const rect = boxRect(index);
      if (rect) {
        boxY(rect.y);
        boxScale(rect.height);
      }
      gsap.to(box, { opacity: 1, duration: DUR.base, ease: EASE.out, overwrite: 'auto' });
    }

    if (event) magnet(event);
  };

  if (!coarse) {
    root.addEventListener('pointermove', (event) => {
      const row = event.target.closest('.row');
      select(row ? rows.indexOf(row) : nearest(event.clientY), event);
    }, { passive: true });
    root.addEventListener('pointerleave', hide);
    window.addEventListener(
      'scroll',
      () => {
        // The list has moved under the cursor: its boxes, and every row's lift,
        // are stale. Nothing stays lit or highlighting either - a cursor that
        // merely rests somewhere while the page passes under it is not hovering
        // anything, and the next pointermove picks the row up again.
        geometry = null;
        epoch += 1;
        hide();
      },
      { passive: true },
    );
    window.addEventListener('blur', hide);
  } else {
    // A thumb has no hover, so a tap does the selecting a cursor would. A row
    // that opens a page waits for the second tap: the first one lights the row
    // and the date slot carries the "(Tap again)" cue, so the list reads as one
    // gesture instead of some items opening on a tap and others not.
    let armed = -1;

    const disarm = () => {
      armed = -1;
      hide();
    };

    root.addEventListener('click', (event) => {
      const row = event.target.closest('.row');
      if (!row) return;
      const index = rows.indexOf(row);
      if (index < 0) return;

      if (armed === index) {
        // a row without a page only opens and closes
        if (row.tagName !== 'A') disarm();
        return;
      }

      // the first tap belongs to the list, not to the link
      if (row.tagName === 'A') event.preventDefault();
      armed = index;
      select(index);
    });

    // No scroll handler here: a tap can scroll the page by a pixel and that
    // used to disarm the row between the first and the second tap, so the
    // second one selected again instead of opening. The highlight is drawn in
    // the list's own coordinates, so scrolling does not move it off its row.
  }

  onLayout(() => {
    geometry = null;
    epoch += 1;
    if (!open || current < 0) return;
    const rect = boxRect(current);
    if (rect) gsap.set(box, { y: rect.y, scaleY: rect.height });
  });
}

export function mountLists() {
  document.querySelectorAll('[data-rows]').forEach((root) => {
    const kind = root.dataset.rows === 'stack' ? 'stack' : 'projects';
    const items = kind === 'stack' ? stack : projects;
    const { box, media } = build(root, items, kind);
    interact(root, items, kind, box, media);
  });

  // Every hover shot is requested at boot, beside the rest of the page, not on
  // the idle queue. The list is two screens down and a fast scroll reaches it
  // within seconds, and a shot that is still in flight is a dark frame under
  // the wipe - the whole reason the plate looked empty. Metered connections
  // keep loading on demand.
  if (env().slowNetwork) return Promise.resolve();

  return Promise.all(
    projects
      .filter((item) => item.image && !isVideo(item.image))
      .map((item) => loadImage(item.image)),
  );
}
