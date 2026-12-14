/* Temporary: where the time goes during a homepage scroll. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/';
const PROFILE = '.perf/profile-scroll-trace';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9351',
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
      const list = await (await fetch('http://127.0.0.1:9351/json/list')).json();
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
let events = [];

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Tracing.dataCollected') {
    events.push(...message.params.value);
    return;
  }
  if (message.method === 'Tracing.complete') {
    if (pending.has(-1)) pending.get(-1)();
    return;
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
await send('Page.navigate', { url: PAGE });
await send('Page.bringToFront');
await sleep(8000);

const scrollScript = `
(async () => {
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 400));
  const started = performance.now();
  await new Promise((resolve) => {
    const step = () => {
      if (performance.now() - started > 4000) return resolve();
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 90, bubbles: true, cancelable: true }));
      setTimeout(step, 16);
    };
    step();
  });
  await new Promise((r) => setTimeout(r, 300));
  return true;
})()`;

// Run the trace twice: the first pass warms every texture and font.
for (const pass of [1, 2]) {
  events = [];
  await send('Tracing.start', {
    categories: 'devtools.timeline,blink,cc,gpu,disabled-by-default-devtools.timeline',
    transferMode: 'ReportEvents',
  });
  await sleep(200);
  await evaluate(scrollScript, true);
  await sleep(200);
  const done = new Promise((resolve) => {
    pending.set(-1, resolve);
    setTimeout(resolve, 5000);
  });
  await send('Tracing.end');
  await done;

  const totals = new Map();
  let windowStart = Infinity;
  let windowEnd = 0;
  events.forEach((event) => {
    if (event.ph !== 'X' || !event.dur) return;
    windowStart = Math.min(windowStart, event.ts);
    windowEnd = Math.max(windowEnd, event.ts + event.dur);
    totals.set(event.name, (totals.get(event.name) || 0) + event.dur / 1000);
  });

  const wall = (windowEnd - windowStart) / 1000;
  console.log(`--- pass ${pass}: traced wall ${Math.round(wall)}ms, ${events.length} events`);
  [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 18)
    .forEach(([name, ms]) => console.log(String(Math.round(ms)).padStart(6), name));

  if (pass === 2) writeFileSync('.perf/scroll-trace.json', JSON.stringify(events));
  await sleep(1000);
}

ws.close();
chrome.kill();
