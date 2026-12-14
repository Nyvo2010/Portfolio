/* Temporary: JS profile of the lab boot, from navigation to the curtain lift. */
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PROBE_URL || 'http://localhost:4173/labs/';
const PROFILE = '.perf/profile-lab-boot';

rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=9353',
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
      const list = await (await fetch('http://127.0.0.1:9353/json/list')).json();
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
await send('Emulation.setCPUThrottlingRate', { rate: 4 });

await send('Profiler.start');
await send('Page.navigate', { url: PAGE });
await send('Page.bringToFront');
await sleep(9000);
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
    (frame.url ? frame.url.split('/').slice(-1)[0] : 'native') +
    ':' +
    frame.lineNumber;
  self.set(name, (self.get(name) || 0) + (timeDeltas[i] || 0) / 1000);
}

const total = [...self.values()].reduce((sum, value) => sum + value, 0);
console.log('lab boot scripted ms (4x throttle):', Math.round(total));
[...self.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 22)
  .forEach(([name, ms]) => {
    console.log(String(Math.round(ms)).padStart(6), (100 * (ms / total)).toFixed(1).padStart(5) + '%', name);
  });

ws.close();
chrome.kill();
