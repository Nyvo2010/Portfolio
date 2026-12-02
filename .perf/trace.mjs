/* Temporary: trace paint/raster/composite cost of a drag, per feature toggle. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/labs/';
const PROFILE = '.perf/profile-trace';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9341',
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
      const list = await (await fetch('http://127.0.0.1:9341/json/list')).json();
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
let traceEvents = [];

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Tracing.dataCollected') {
    traceEvents.push(...message.params.value);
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
await sleep(9000);

const dragScript = (css) => `
(() => {
  const style = document.createElement('style');
  style.id = 'scenario';
  style.textContent = ${JSON.stringify(css)};
  document.head.append(style);

  const root = document.querySelector('[data-lab]');
  const point = (type, x, y) =>
    root.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        buttons: type === 'pointerup' ? 0 : 1,
        clientX: x,
        clientY: y,
      }),
    );

  let x = 400;
  let y = 400;
  point('pointerdown', x, y);

  return new Promise((resolve) => {
    const started = performance.now();
    const step = () => {
      if (performance.now() - started > 1800) {
        point('pointerup', x, y);
        style.remove();
        resolve(true);
        return;
      }
      x += 9;
      y += 3;
      point('pointermove', x, y);
      setTimeout(step, 16);
    };
    step();
  });
})()
`;

const summarize = (events) => {
  const totals = new Map();
  events.forEach((event) => {
    if (event.ph !== 'X' || !event.dur) return;
    totals.set(event.name, (totals.get(event.name) || 0) + event.dur / 1000);
  });
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, ms]) => `${name}=${Math.round(ms)}`);
};

const scenarios = [
  ['baseline', ''],
  ['no blur', 'html .lab__motion { display: none !important; }'],
];

for (const [label, css] of scenarios) {
  traceEvents = [];
  await send('Tracing.start', {
    categories: 'devtools.timeline,blink,cc,gpu,disabled-by-default-devtools.timeline',
    transferMode: 'ReportEvents',
  });
  await sleep(300);
  await evaluate(dragScript(css), true);
  await sleep(200);
  await send('Tracing.end');
  await new Promise((resolve) => {
    const check = setInterval(() => {
      if (traceEvents.length) {
        clearInterval(check);
        resolve();
      }
    }, 100);
    setTimeout(() => {
      clearInterval(check);
      resolve();
    }, 4000);
  });
  console.log(label + ':', summarize(traceEvents));
  await sleep(1500);
}

ws.close();
chrome.kill();
