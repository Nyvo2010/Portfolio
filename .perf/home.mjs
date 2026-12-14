/* Temporary: scroll frame stats on the homepage, per feature toggle. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/';
const PROFILE = '.perf/profile-home';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9350',
    `--user-data-dir=${PROFILE}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--window-size=1600,1000',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function socketUrl() {
  for (let i = 0; i < 80; i += 1) {
    try {
      const list = await (await fetch('http://127.0.0.1:9350/json/list')).json();
      const page = list.find((target) => target.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error('no debugging port');
}

const ws = new WebSocket(await socketUrl());
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let nextId = 1;
const pending = new Map();
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Runtime.exceptionThrown') {
    console.log('EXCEPTION', message.params.exceptionDetails.text);
  }
  if (!message.id || !pending.has(message.id)) return;
  pending.get(message.id)(message);
  pending.delete(message.id);
};

const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });

const evaluate = async (expression, awaitPromise = false) => {
  const out = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
  if (out.result.exceptionDetails) throw new Error(JSON.stringify(out.result.exceptionDetails));
  return out.result.result.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1600,
  height: 1000,
  deviceScaleFactor: 2,
  mobile: false,
});
await send('Emulation.setFocusEmulationEnabled', { enabled: true });

await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `
    window.__lt = { total: 0, count: 0, max: 0 };
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__lt.total += entry.duration;
          window.__lt.count += 1;
          if (entry.duration > window.__lt.max) window.__lt.max = entry.duration;
        }
      }).observe({ entryTypes: ['longtask'] });
    } catch (error) {}
  `,
});

await send('Page.navigate', { url: PAGE });
await send('Page.bringToFront');
await sleep(8000);

console.log(
  'boot:',
  await evaluate(
    "JSON.stringify({ lt: window.__lt, canvases: document.querySelectorAll('.grain__c').length, rows: document.querySelectorAll('.row').length, plates: document.querySelectorAll('.lab-card').length, nodes: document.getElementsByTagName('*').length })",
  ),
);

const scroll = `
(async (css) => {
  const style = document.createElement('style');
  style.textContent = css || '';
  document.head.append(style);

  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 350));

  const frames = [];
  let running = true;
  const sample = (now) => {
    if (!running) return;
    frames.push(now);
    requestAnimationFrame(sample);
  };
  requestAnimationFrame(sample);

  const started = performance.now();
  window.__lt.total = 0;
  window.__lt.count = 0;
  window.__lt.max = 0;

  await new Promise((resolve) => {
    const step = () => {
      if (performance.now() - started > 3000) {
        resolve();
        return;
      }
      window.dispatchEvent(
        new WheelEvent('wheel', { deltaY: 90, bubbles: true, cancelable: true }),
      );
      setTimeout(step, 16);
    };
    step();
  });

  await new Promise((r) => setTimeout(r, 250));
  running = false;
  style.remove();

  const gaps = [];
  for (let i = 1; i < frames.length; i += 1) gaps.push(frames[i] - frames[i - 1]);
  gaps.sort((a, b) => a - b);
  const at = (p) => gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * p))] || 0;
  const mean = gaps.reduce((sum, value) => sum + value, 0) / (gaps.length || 1);

  return JSON.stringify({
    y: Math.round(window.scrollY),
    frames: gaps.length,
    meanMs: +mean.toFixed(1),
    p95Ms: +at(0.95).toFixed(1),
    over33: gaps.filter((gap) => gap > 33).length,
    over50: gaps.filter((gap) => gap > 50).length,
    longTasks: window.__lt.count,
    longMs: Math.round(window.__lt.total),
  });
})`;

const scenarios = [
  ['baseline', ''],
  ['no guides layer', '.guides { display: none !important; }'],
  ['no grain canvases', '.grain__c { display: none !important; }'],
  ['no blend modes', '.header, .cursor-hint, .rows__box, .menu, .rows--stack .rows__media { mix-blend-mode: normal !important; }'],
  ['baseline again', ''],
];

for (let round = 1; round <= 2; round += 1) {
  console.log('--- round', round);
  for (const [label, css] of scenarios) {
    console.log(label + ':', await evaluate(`${scroll}(${JSON.stringify(css)})`, true));
    await sleep(600);
  }
}

// What the motion system costs: native scroll, no smooth glide, no scrubbed reveals.
await send('Emulation.setEmulatedMedia', {
  features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
});
await send('Page.reload');
await sleep(7000);
for (let i = 0; i < 2; i += 1) {
  console.log('reduced motion:', await evaluate(`${scroll}('')`, true));
  await sleep(600);
}

ws.close();
chrome.kill();
