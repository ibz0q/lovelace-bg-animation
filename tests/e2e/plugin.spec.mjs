// End-to-end checks of the plugin inside a real Home Assistant frontend.
// Run tests/e2e/setup-ha.mjs first; it creates the dashboard and tokens used here.

import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DASHBOARD_PATH, VIEW_PATH, PACKAGES, PLUGIN_URL } from './constants.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(readFileSync(path.join(here, '.auth', 'tokens.json'), 'utf8'));

const activeFrame = '#bg-animation-container .bg-animation-container[data-frame-active="true"]';
const activeIframe = `${activeFrame} iframe.lovelace-bg-animation`;

test.beforeEach(async ({ page }) => {
  // Log the browser straight in with the tokens from onboarding, the same way
  // the HA frontend persists a session after "keep me logged in".
  await page.addInitScript((t) => {
    window.localStorage.setItem(
      'hassTokens',
      JSON.stringify({
        hassUrl: t.hassUrl,
        clientId: t.clientId,
        access_token: t.access_token,
        refresh_token: t.refresh_token,
        token_type: t.token_type,
        expires_in: t.expires_in,
        expires: Date.now() + t.expires_in * 1000,
      }),
    );
  }, tokens);
});

async function openDashboard(page) {
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err));

  const pluginResponse = page.waitForResponse((r) => r.url().includes(PLUGIN_URL));
  const manifestResponse = page.waitForResponse((r) => r.url().includes('/gallery/gallery.manifest'));

  await page.goto(`/${DASHBOARD_PATH}/${VIEW_PATH}`);
  await expect(page).not.toHaveURL(/auth\/authorize|onboarding/);

  expect((await pluginResponse).status(), 'plugin script should be served from /local').toBe(200);
  expect((await manifestResponse).status(), 'gallery manifest should load').toBe(200);

  return pageErrors;
}

test('plugin loads and renders an animated background', async ({ page }) => {
  const pageErrors = await openDashboard(page);

  // Background container is injected into hui-root and the transparency styles applied.
  await expect(page.locator('#bg-animation-container')).toBeAttached();
  await expect(page.locator('#bg-animation-styles-root')).toBeAttached();

  // A package iframe is active and faded in.
  const iframe = page.locator(activeIframe);
  await expect(iframe).toHaveCount(1);
  await expect(iframe).toHaveCSS('opacity', '1');

  const packageId = await page.locator(activeFrame).getAttribute('data-package-id');
  expect(PACKAGES).toContain(packageId);

  // The template was processed and the animation actually rendered something.
  const srcdoc = await iframe.getAttribute('srcdoc');
  expect(srcdoc?.length).toBeGreaterThan(0);
  expect(srcdoc, 'template placeholders should be substituted').not.toMatch(/\{\{\s*(env|environment|common|param|parameter|parameters|meta|metadata|compile):/);
  await expect
    .poll(() => iframe.contentFrame().locator('body *').count(), { message: 'iframe body should contain rendered elements' })
    .toBeGreaterThan(0);

  // The panel background is made transparent so the animation shows through.
  const panelBg = await page.evaluate(() => {
    const main = document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main')?.shadowRoot;
    const resolver = main?.querySelector('ha-drawer > partial-panel-resolver');
    return resolver?.style.getPropertyValue('--ha-panel-background');
  });
  expect(panelBg).toBe('transparent');

  await page.screenshot({ path: test.info().outputPath('dashboard.png'), fullPage: true });
  await test.info().attach('dashboard', { path: test.info().outputPath('dashboard.png'), contentType: 'image/png' });

  const pluginErrors = pageErrors.filter((e) => /bg-animation/.test(`${e.stack}`));
  expect(pluginErrors.map((e) => e.stack), 'plugin should not throw').toEqual([]);
});

test('control card is registered and switches the background', async ({ page }) => {
  await openDashboard(page);

  expect(await page.evaluate(() => !!customElements.get('lovelace-bg-animation'))).toBe(true);
  expect(
    await page.evaluate(() => (window.customCards || []).some((c) => c.type === 'lovelace-bg-animation')),
  ).toBe(true);
  await expect(page.locator('lovelace-bg-animation')).toBeAttached();

  await expect(page.locator(activeIframe)).toHaveCSS('opacity', '1');
  const first = await page.locator(activeFrame).getAttribute('data-package-id');

  await page.evaluate(() => window.bgMediaGovernor('forward'));

  await expect
    .poll(() => page.locator(activeFrame).getAttribute('data-package-id'), { timeout: 20_000 })
    .not.toBe(first);
  const second = await page.locator(activeFrame).getAttribute('data-package-id');
  expect(PACKAGES).toContain(second);

  // After the transition only one iframe should remain.
  await expect(page.locator('#bg-animation-container iframe.lovelace-bg-animation')).toHaveCount(1, { timeout: 10_000 });
  await expect(page.locator(activeIframe)).toHaveCSS('opacity', '1');
});

test('clicking empty dashboard space switches the background, clicking a card does not', async ({ page }) => {
  await openDashboard(page);
  await expect(page.locator(activeIframe)).toHaveCSS('opacity', '1');
  const first = await page.locator(activeFrame).getAttribute('data-package-id');

  // A card: no switch.
  await page.locator('lovelace-bg-animation').click();
  await page.waitForTimeout(3000);
  expect(await page.locator(activeFrame).getAttribute('data-package-id')).toBe(first);

  // Empty space near the bottom right of the view: switches to the next background.
  const { width, height } = page.viewportSize();
  await page.mouse.click(width - 40, height - 40);
  await expect
    .poll(() => page.locator(activeFrame).getAttribute('data-package-id'), { timeout: 20_000 })
    .not.toBe(first);
  await expect(page.locator('#bg-animation-container iframe.lovelace-bg-animation')).toHaveCount(1, { timeout: 10_000 });
});

test('long sessions do not pile up frames, documents or listeners', async ({ page }) => {
  test.setTimeout(120_000);
  await openDashboard(page);
  await expect(page.locator(activeIframe)).toHaveCSS('opacity', '1');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const metrics = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const { metrics: m } = await cdp.send('Performance.getMetrics');
    return Object.fromEntries(m.map((x) => [x.name, x.value]));
  };
  const tickerListeners = async () => {
    const { result } = await cdp.send('Runtime.evaluate', { expression: 'document' });
    const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
    return listeners.filter((l) => l.type === 'mediaTickerUpdate').length;
  };
  const before = await metrics();
  const listenersBefore = await tickerListeners();

  // 8 switches fired at once run one after another and end with a single iframe.
  const startDraw = Number(await page.locator(activeFrame).getAttribute('data-draw-id'));
  await page.evaluate(() => { for (let i = 0; i < 8; i++) window.bgMediaGovernor('forward'); });
  await expect
    .poll(async () => Number(await page.locator(activeFrame).getAttribute('data-draw-id')), { timeout: 90_000 })
    .toBe(startDraw + 8);
  await expect(page.locator('#bg-animation-container iframe.lovelace-bg-animation')).toHaveCount(1, { timeout: 10_000 });

  // Home Assistant rebuilds cards on view changes; removed cards must drop their listener.
  await page.evaluate(() => {
    for (let i = 0; i < 20; i++) {
      const card = document.createElement('lovelace-bg-animation');
      card.setConfig({ type: 'custom:lovelace-bg-animation' });
      document.body.appendChild(card);
      card.hass = {};
      card.remove();
    }
  });
  expect(await tickerListeners()).toBe(listenersBefore);

  const after = await metrics();
  expect(after.Frames, 'removed background frames should be freed').toBeLessThanOrEqual(before.Frames + 1);
  expect(after.Documents, 'removed background documents should be freed').toBeLessThanOrEqual(before.Documents + 2);
});

test('relays hover and scroll input into the background', async ({ page }) => {
  await openDashboard(page);
  const iframe = page.locator(activeIframe);
  await expect(iframe).toHaveCSS('opacity', '1');

  const frame = await iframe.elementHandle().then((h) => h.contentFrame());
  await frame.evaluate(() => {
    window.__relayed = {};
    for (const type of ['mousemove', 'pointermove', 'wheel', 'click']) {
      addEventListener(type, () => { window.__relayed[type] = (window.__relayed[type] || 0) + 1; }, { passive: true });
    }
  });

  // Real input lands on the dashboard above the background; the plugin replays it inside.
  await page.mouse.move(200, 200);
  await page.mouse.move(600, 400, { steps: 8 });
  await page.mouse.wheel(0, 200);
  await page.mouse.click(640, 400);

  await expect.poll(() => frame.evaluate(() => window.__relayed.mousemove || 0)).toBeGreaterThan(0);
  const relayed = await frame.evaluate(() => window.__relayed);
  expect(relayed.wheel, 'wheel should be relayed').toBeGreaterThan(0);
  expect(relayed.click, 'click is not in the configured list').toBeUndefined();
});
