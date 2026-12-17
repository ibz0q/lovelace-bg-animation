// Prepares a fresh Home Assistant instance for the end-to-end tests:
//   1. waits for HA to come up
//   2. completes onboarding through the API (creates the test user)
//   3. registers the plugin as a Lovelace resource
//   4. creates a storage-mode dashboard with a bg-animation config
//   5. writes the auth tokens to tests/e2e/.auth/tokens.json for Playwright
//
// Requires Node 22+ (global fetch and WebSocket).

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DASHBOARD_PATH, PACKAGES, PLUGIN_URL } from './constants.mjs';

const HA_URL = (process.env.HA_URL || 'http://localhost:8123').replace(/\/$/, '');
const CLIENT_ID = `${HA_URL}/`;
const USERNAME = 'ci';
const PASSWORD = 'ci-password-not-secret';
const STARTUP_TIMEOUT_MS = Number(process.env.HA_STARTUP_TIMEOUT_MS || 300_000);
const here = path.dirname(fileURLToPath(import.meta.url));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForHomeAssistant() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;
  let lastError;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${HA_URL}/api/onboarding`);
      if (res.ok) return res.json();
      lastError = `HTTP ${res.status}`;
    } catch (err) {
      lastError = err.cause?.code || err.message;
    }
    await sleep(2000);
  }
  throw new Error(`Home Assistant did not start within ${STARTUP_TIMEOUT_MS}ms (last error: ${lastError})`);
}

async function postJson(url, body, token) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body ?? {}),
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, body: text ? safeJson(text) : null };
}

function safeJson(text) {
  try { return JSON.parse(text); } catch { return text; }
}

async function exchangeCode(code) {
  const res = await fetch(`${HA_URL}/auth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, client_id: CLIENT_ID }),
  });
  if (!res.ok) throw new Error(`Token exchange failed: HTTP ${res.status} ${await res.text()}`);
  return res.json();
}

async function onboard(steps) {
  const userStep = steps.find((s) => s.step === 'user');
  if (userStep?.done) {
    throw new Error('HA is already onboarded; start from an empty config directory.');
  }

  const user = await postJson(`${HA_URL}/api/onboarding/users`, {
    client_id: CLIENT_ID,
    name: 'CI',
    username: USERNAME,
    password: PASSWORD,
    language: 'en',
  });
  if (!user.ok) throw new Error(`Onboarding user step failed: HTTP ${user.status} ${JSON.stringify(user.body)}`);

  const tokens = await exchangeCode(user.body.auth_code);

  // Remaining steps are not required to reach the dashboard, but finish them so
  // the frontend never shows onboarding UI. Their shape varies between HA
  // versions, so failures are only logged.
  for (const [step, body] of [
    ['core_config', {}],
    ['analytics', {}],
    ['integration', { client_id: CLIENT_ID, redirect_uri: `${HA_URL}/?auth_callback=1` }],
  ]) {
    const res = await postJson(`${HA_URL}/api/onboarding/${step}`, body, tokens.access_token);
    console.log(`onboarding/${step}: HTTP ${res.status}`);
  }

  return tokens;
}

function connectWebSocket(accessToken) {
  const wsUrl = HA_URL.replace(/^http/, 'ws') + '/api/websocket';
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();

  const ready = new Promise((resolve, reject) => {
    ws.addEventListener('error', (e) => reject(new Error(`WebSocket error: ${e.message || 'unknown'}`)));
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === 'auth_required') {
        ws.send(JSON.stringify({ type: 'auth', access_token: accessToken }));
      } else if (msg.type === 'auth_ok') {
        resolve();
      } else if (msg.type === 'auth_invalid') {
        reject(new Error(`WebSocket auth failed: ${msg.message}`));
      } else if (msg.type === 'result' && pending.has(msg.id)) {
        const { resolve: res, reject: rej, payload } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.success ? res(msg.result) : rej(new Error(`${payload.type} failed: ${JSON.stringify(msg.error)}`));
      }
    });
  });

  const call = (payload) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject, payload });
      ws.send(JSON.stringify({ id, ...payload }));
    });

  return { ready, call, close: () => ws.close() };
}

async function configureDashboard(accessToken) {
  const ws = connectWebSocket(accessToken);
  await ws.ready;
  try {
    await ws.call({ type: 'lovelace/resources/create', res_type: 'module', url: PLUGIN_URL });
    console.log(`Registered Lovelace resource ${PLUGIN_URL}`);

    await ws.call({
      type: 'lovelace/dashboards/create',
      url_path: DASHBOARD_PATH,
      title: 'BG Animation Test',
      mode: 'storage',
      show_in_sidebar: true,
      require_admin: false,
    });
    console.log(`Created dashboard /${DASHBOARD_PATH}`);

    await ws.call({
      type: 'lovelace/config/save',
      url_path: DASHBOARD_PATH,
      config: {
        'bg-animation': {
          debug: true,
          cache: false,
          // Long enough that the playlist never advances on its own mid-test.
          duration: 600000,
          sort: 'id_asc',
          // Test this build's gallery, not the live site (remote is the default).
          gallery: { type: 'local' },
          interaction: { mouse: ['hover', 'scroll'], click: 'next' },
          background: {
            global: PACKAGES.map((id) => ({ id })),
          },
        },
        views: [
          {
            title: 'Main',
            path: 'main',
            cards: [
              { type: 'custom:lovelace-bg-animation' },
              { type: 'markdown', content: 'lovelace-bg-animation e2e' },
            ],
          },
        ],
      },
    });
    console.log('Saved dashboard config');
  } finally {
    ws.close();
  }
}

const steps = await waitForHomeAssistant();
console.log('Home Assistant is up');
const tokens = await onboard(steps);
console.log('Onboarding complete');
await configureDashboard(tokens.access_token);

const authDir = path.join(here, '.auth');
await mkdir(authDir, { recursive: true });
await writeFile(
  path.join(authDir, 'tokens.json'),
  JSON.stringify({ hassUrl: HA_URL, clientId: CLIENT_ID, ...tokens }, null, 2),
);
console.log('Wrote tests/e2e/.auth/tokens.json');
