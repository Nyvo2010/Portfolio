const ORIGINAL = 'data-text';

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Puts a block back to plain, naturally wrapping text, and drops the grain
 * canvases that were painted per line.
 */
export function unsplit(el) {
  if (!el) return;
  const text = el.getAttribute(ORIGINAL);
  if (text !== null) el.textContent = text;
  el.querySelectorAll('.grain__c').forEach((canvas) => canvas.remove());
  el.classList.remove('is-split', 'is-grain', 'is-grain--block');
}

/**
 * Splits a group of blocks in one measurement pass.
 *
 * Reading a word's position forces the browser to lay the page out, so the
 * single-block version pays a full page layout per heading: closing one block
 * invalidates the layout again before the next one is measured. Writing every
 * word first, reading every word, then closing every block measures the whole
 * page once instead, and the output is byte-for-byte the same.
 */
export function splitGroup(elements) {
  const jobs = [];

  elements.forEach((el) => {
    if (!el) return;

    if (!el.hasAttribute(ORIGINAL)) {
      el.setAttribute(ORIGINAL, el.textContent.replace(/\s+/g, ' ').trim());
    }

    const words = el.getAttribute(ORIGINAL).split(' ');
    el.classList.remove('is-split');
    el.innerHTML = words.map((word) => `<span class="w">${escape(word)}</span>`).join(' ');

    jobs.push({ el, spans: [...el.querySelectorAll('.w')], groups: [] });
  });

  // every word is already in place: all of these reads share one layout
  jobs.forEach((job) => {
    let top = null;

    job.spans.forEach((span) => {
      const y = Math.round(span.offsetTop);
      if (top === null || Math.abs(y - top) > 1) {
        job.groups.push([]);
        top = y;
      }
      job.groups[job.groups.length - 1].push(span.textContent);
    });
  });

  return jobs.map((job) => {
    job.el.innerHTML = job.groups
      .map((line) => `<span class="ln"><span class="ln__i">${escape(line.join(' '))}</span></span>`)
      .join('');
    job.el.classList.add('is-split');
    job.el.classList.remove('is-grain', 'is-grain--block');

    return job.groups.length;
  });
}
