/* Temporary: lab boot cost + drag frame stats per feature toggle. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/labs/';
const PROFILE = '.perf/profile-labpage';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9340',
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
      const list = await (await fetch('http://127.0.0.1:9340/json/list')).json();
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
await send('Emulation.setCPUThrottlingRate', { rate: 4 });
await send('Emulation.setFocusEmulationEnabled', { enabled: true });

// boot long tasks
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
await sleep(9000);

console.log(
  'boot:',
  await evaluate(
    "JSON.stringify({ lt: window.__lt, items: document.querySelectorAll('.lab-item').length, videos: document.querySelectorAll('.lab-item video').length, images: document.querySelectorAll('.lab-item img').length, curtain: !!document.querySelector('[data-lab-loader]'), nodes: document.getElementsByTagName('*').length })",
  ),
);

const drag = `
(async (css) => {
  const style = document.createElement('style');
  style.textContent = 'html, html body { --sort: 0; }';
  style.textContent = css || '';
  document.head.append(style);

  const root = document.querySelector('[data-lab]');
  const frames = [];
  let running = true;

  const sample = (now) => {
    if (!running) return;
    frames.push(now);
    requestAnimationFrame(sample);
  };
  requestAnimationFrame(sample);

  const point = (type, x, y) =>
    root.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        button: type === 'pointerup' ? 0 : 0,
        buttons: type === 'pointerup' ? 0 : 1,
        clientX: x,
        clientY: y,
      }),
    );

  let x = 500;
  let y = 500;
  point('pointerdown', x, y);
  await new Promise((resolve) => {
    const started = performance.now();
    const step = () => {
      const now = performance.now();
      if (now - started > 2200) {
        point('pointerup', x, y);
        resolve();
        return;
      }
      x += 7;
      y += 2;
      point('pointermove', x, y);
      setTimeout(step, 16);
    };
    step();
  });

  running = false;
  style.remove();

  const gaps = [];
  for (let i = 1; i < frames.length; i += 1) gaps.push(frames[i] - frames[i - 1]);
  gaps.sort((a, b) => a - b);
  const at = (p) => gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * p))] || 0;
  const mean = gaps.reduce((sum, value) => sum + value, 0) / (gaps.length || 1);

  return JSON.stringify({
    frames: gaps.length,
    meanMs: +mean.toFixed(1),
    p50Ms: +at(0.5).toFixed(1),
    p95Ms: +at(0.95).toFixed(1),
    over33: gaps.filter((gap) => gap > 33).length,
    over50: gaps.filter((gap) => gap > 50).length,
  });
})`;

const scenarios = [
  ['baseline', ''],
  ['no blur', 'html .lab__motion { display: none !important; }'],
  [
    'no grain',
    'html .grain__c { display: none !important; } html .grain__c { pointer-events: none; }',
  ],
  [
    'no blur + no grain',
    'html .lab__motion { display: none !important; } html .grain__c { display: none !important; }',
  ],
];

for (const [label, css] of scenarios) {
  const out = await evaluate(`${drag}(${JSON.stringify(css)})`, true);
  console.log(label + ':', out);
  await sleep(1200);
}

ws.close();
chrome.kill();
