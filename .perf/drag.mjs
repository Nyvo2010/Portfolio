/* Temporary: CPU profile of a 2s drag on the lab canvas. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/labs/';
const PROFILE = '.perf/profile-drag';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9342',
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
      const list = await (await fetch('http://127.0.0.1:9342/json/list')).json();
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
  return out.result.result.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Profiler.enable');
await send('Profiler.setSamplingInterval', { interval: 200 });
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

const dragScript = `
(() => {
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
      if (performance.now() - started > 2200) {
        point('pointerup', x, y);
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

await send('Profiler.start');
await evaluate(dragScript, true);
await sleep(200);
const stopped = await send('Profiler.stop');

const { nodes, samples, timeDeltas } = stopped.result.profile;
const byId = new Map(nodes.map((node) => [node.id, node]));

const self = new Map();
for (let i = 0; i < samples.length; i += 1) {
  const node = byId.get(samples[i]);
  if (!node) continue;
  const frame = node.callFrame;
  const name =
    (frame.functionName || '(anonymous)') +
    ' @ ' +
    (frame.url ? frame.url.split('/').slice(-2).join('/') : 'native');
  self.set(name, (self.get(name) || 0) + (timeDeltas[i] || 0) / 1000);
}

const total = [...self.values()].reduce((sum, value) => sum + value, 0);
console.log('drag profiled ms:', Math.round(total));
[...self.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 14)
  .forEach(([name, ms]) => {
    console.log(String(Math.round(ms)).padStart(6), (100 * (ms / total)).toFixed(1).padStart(5) + '%', name);
  });

ws.close();
chrome.kill();
